import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** "center" for forms and confirmations, "side" for detail panels. */
  variant?: "center" | "side";
  size?: "sm" | "md" | "lg" | "xl";
  /** Block closing while work is in flight. */
  dismissible?: boolean;
}

let openDialogs = 0;
let rootWasInert = false;

function focusableIn(panel: HTMLElement | null) {
  return Array.from(panel?.querySelectorAll<HTMLElement>(
    'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
  ) ?? []).filter((el) => el.getClientRects().length > 0);
}

export function Dialog({
  open, onClose, title, description, children, footer, variant = "center", size = "md", dismissible = true,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const root = document.getElementById("root");
    if (openDialogs++ === 0 && root) { rootWasInert = root.inert; root.inert = true; }
    const onKey = (e: KeyboardEvent) => {
      // Only the frontmost dialog handles navigation when dialogs are stacked.
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs[dialogs.length - 1] !== panelRef.current) return;
      if (e.key === "Escape" && dismissible) onClose();
      if (e.key !== "Tab") return;
      const items = focusableIn(panelRef.current);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first) { e.preventDefault(); panelRef.current?.focus(); }
      else if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    // Focus the first field, else the panel itself, so keyboard users land inside.
    const items = focusableIn(panelRef.current);
    const first = items.find((el) => el.matches("input, select, textarea")) ?? items[0];
    (first ?? panelRef.current)?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      if (--openDialogs === 0 && root) root.inert = rootWasInert;
      returnFocus.current?.focus?.();
    };
    // onClose identity changes every render; only (re)bind when opening
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, dismissible]);

  if (!open) return null;

  const width = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-5xl" }[size];

  return createPortal(
    <div className={cn("fixed inset-0 z-[60] flex", variant === "center" ? "items-center justify-center p-4" : "justify-end")}>
      <div className="absolute inset-0 bg-text/30 animate-fade-in" onClick={() => dismissible && onClose()} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={cn(
          "relative flex max-h-full w-full flex-col bg-surface shadow-soft-lg outline-none",
          variant === "center" ? cn("rounded-lg animate-scale-in", width) : "h-full max-w-xl border-l border-border animate-fade-in",
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-3.5">
          <div className="min-w-0">
            <h2 className="text-[15px] font-semibold">{title}</h2>
            {description && <div className="mt-0.5 text-[13px] text-text-secondary">{description}</div>}
          </div>
          <button data-dialog-close className="btn-icon -mr-2 shrink-0" aria-label="Close" onClick={onClose} disabled={!dismissible}>
            <X size={17} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 border-t border-border bg-surface-2/50 px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
