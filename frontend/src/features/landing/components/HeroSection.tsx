import { Link } from "react-router-dom";
import { cn } from "../../../lib/cn";
import { TypeGlyph } from "../../data-transform/StepFields";

/** Sample data for the product preview: an orders file merged with customers. */
const columns = [
  { name: "order_id", type: "integer", wide: true },
  { name: "customer_id", type: "string" },
  { name: "amount", type: "decimal", wide: true },
  { name: "region", type: "string", wide: true },
  { name: "segment", type: "string", added: true },
  { name: "city", type: "string", added: true },
];
const rows = [
  ["1041", "c3", "128.50", "North", "Retail", "Singapore"],
  ["1042", "c1", "64.00", "East", "Wholesale", "Johor Bahru"],
  ["1043", "c3", "212.75", "North", "Retail", "Singapore"],
  ["1044", "c5", "91.20", "West", "Retail", "Batam"],
  ["1045", "c2", "57.90", "South", "Wholesale", "Singapore"],
  ["1046", "c4", "149.00", "East", "Retail", "Johor Bahru"],
];
const steps = [
  { name: "Source", detail: "orders.csv" },
  { name: "Merge", detail: "customers on customer_id", active: true },
  { name: "Filter", detail: "amount over 50" },
];

function HeroPreview() {
  return (
    <div aria-hidden="true" className="mt-14 overflow-hidden rounded-lg border border-border bg-surface shadow-soft-lg">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5 text-[13px]">
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-text-tertiary">Pipeline Studio</span>
          <span className="text-text-tertiary">/</span>
          <span className="truncate font-medium">orders</span>
        </div>
        <span className="tabular shrink-0 text-text-tertiary">412 rows · 6 columns</span>
      </div>

      <div className="flex">
        <ol className="hidden w-60 shrink-0 space-y-0.5 border-r border-border p-2 md:block">
          <li className="px-2 pb-1.5 pt-1 text-xs font-medium text-text-secondary">Applied steps</li>
          {steps.map((s, i) => (
            <li
              key={s.name}
              className={cn(
                "flex items-baseline gap-2.5 rounded-md px-2 py-1.5 text-[13px]",
                s.active && "bg-primary-muted",
              )}
            >
              <span className="tabular w-3 shrink-0 text-xs text-text-tertiary">{i + 1}</span>
              <span className="min-w-0">
                <span className={cn("font-medium", s.active && "text-primary")}>{s.name}</span>
                <span className="block truncate text-xs text-text-secondary">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="min-w-0 flex-1 overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-border">
                {columns.map((c) => (
                  <th
                    key={c.name}
                    className={cn(
                      "whitespace-nowrap px-3 py-2 font-medium",
                      c.wide && "hidden sm:table-cell",
                      c.added && "bg-signal-muted shadow-[inset_0_2px_0_hsl(var(--signal))]",
                    )}
                  >
                    <span className="flex items-center gap-1">
                      <TypeGlyph type={c.type} />
                      {c.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) => (
                    <td
                      key={i}
                      className={cn(
                        "whitespace-nowrap px-3 py-2",
                        columns[i].wide && "hidden sm:table-cell",
                        columns[i].type !== "string" && "tabular",
                        columns[i].added && "bg-signal-muted/50",
                      )}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-border px-3 py-2 text-xs text-text-secondary">
            <span className="text-signal">segment</span> and <span className="text-signal">city</span> were added by
            the Merge step
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="px-6 pb-20 pt-16 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-[1.1]">
            Shape your data.
            <br />
            <span className="text-text-secondary">Ask it questions.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Bring in files and databases, join and clean them one step at a time, then query the result with SQL. Every
            import is kept as a version you can go back to.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/signup" className="btn btn-primary h-9 px-4">Create account</Link>
            <a href="#features" className="btn btn-secondary h-9 px-4">See what's inside</a>
          </div>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}
