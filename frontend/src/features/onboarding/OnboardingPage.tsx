import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { cn } from "../../lib/cn";
import { AuthCardLayout } from "../../components/shared/AuthCardLayout";
import { useAuthContext } from "../../lib/context/AuthContext";
import { useWorkspaceContext } from "../../lib/context/WorkspaceContext";

const setupSteps = ["Account", "Workspace", "Data"];
const CURRENT = 1;

/** Where the user is in sign-up: account done, workspace now, data next. */
function SetupProgress() {
  return (
    <ol aria-label="Setup progress" className="mb-5 flex items-center gap-2 text-xs">
      {setupSteps.map((label, i) => (
        <li key={label} className="flex items-center gap-2 whitespace-nowrap" aria-current={i === CURRENT ? "step" : undefined}>
          {i > 0 && <span className={cn("h-px w-3 sm:w-5", i <= CURRENT ? "bg-primary" : "bg-border")} aria-hidden="true" />}
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-full text-[11px] font-semibold",
              i < CURRENT && "bg-primary text-primary-fg",
              i === CURRENT && "bg-primary-muted text-primary ring-1 ring-primary",
              i > CURRENT && "bg-surface-2 text-text-tertiary",
            )}
          >
            {i < CURRENT ? <Check size={12} strokeWidth={3} aria-label="done" /> : i + 1}
          </span>
          <span className={i === CURRENT ? "font-medium text-text" : "text-text-secondary"}>{label}</span>
        </li>
      ))}
    </ol>
  );
}

export function OnboardingPage() {
  const { createWorkspace } = useWorkspaceContext();
  const { logout, user } = useAuthContext();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await createWorkspace(name.trim(), description.trim() || undefined);
      navigate("/app/data-import", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't create the workspace. Please try again.");
      setIsSubmitting(false);
    }
  }

  function handleSignOut() {
    logout();
    navigate("/signin", { replace: true });
  }

  return (
    <AuthCardLayout
      title="Create your workspace"
      subtitle="A workspace holds your data sources, pipelines and queries."
      footer={
        <>
          {user ? <>Signed in as {user.email}. </> : null}
          <button type="button" onClick={handleSignOut} className="font-medium text-primary hover:underline">
            Sign out
          </button>
        </>
      }
    >
      <SetupProgress />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="workspace-name" className="field-label">
            Workspace name <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="workspace-name"
            type="text"
            className="input"
            placeholder="Marketing analytics"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
            maxLength={64}
          />
          <p className="field-hint">Usually a team or project. You can create more later.</p>
        </div>

        <div>
          <label htmlFor="workspace-description" className="field-label">
            Description <span className="font-normal text-text-tertiary">(optional)</span>
          </label>
          <textarea
            id="workspace-description"
            className="input h-auto resize-none py-2"
            rows={3}
            placeholder="What does this workspace cover?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={256}
          />
        </div>

        {error && (
          <p role="alert" className="rounded-md border border-danger/20 bg-danger-muted px-3 py-2 text-[13px] text-danger">
            {error}
          </p>
        )}

        <button type="submit" disabled={isSubmitting || !name.trim()} className="btn btn-primary w-full">
          {isSubmitting ? "Creating…" : "Create workspace"}
        </button>
      </form>
    </AuthCardLayout>
  );
}
