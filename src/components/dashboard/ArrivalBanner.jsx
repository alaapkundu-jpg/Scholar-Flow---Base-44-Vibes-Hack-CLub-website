import { Play } from "lucide-react";
import SubjectPill from "@/components/SubjectPill";
import { daysUntil, formatMinutes, todayLabel } from "@/lib/dates";
import { cn } from "@/lib/utils";

export default function ArrivalBanner({ name, pendingCount, dueToday, minutes, next, onStart }) {
  const days = next ? daysUntil(next.due_date) : null;
  const countdown =
    days === null ? "—" : days < 0 ? `${Math.abs(days)}D LATE` : days === 0 ? "TODAY" : `${days} DAYS`;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="relative flex flex-col gap-6 p-5 sm:p-7 lg:flex-row lg:items-end lg:justify-between lg:p-9">
        <div className="min-w-0 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {todayLabel()}
          </p>
          <h1 className="mt-2 break-words font-display font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,6vw,4.5rem)] text-glow">
            Ready to
            <br />
            crush it, <span className="text-primary">{name}</span>
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            <StatPill value={pendingCount} label="pending" />
            <StatPill value={dueToday} label="due today" tone="warning" />
            <StatPill value={formatMinutes(minutes)} label="planned" tone="muted" />
          </div>
        </div>

        <div className="w-full max-w-sm rounded-2xl border border-primary/30 bg-background/60 p-4 backdrop-blur-xl glow-violet">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Next up
          </p>
          {next ? (
            <>
              <div className="mt-2">
                <SubjectPill subject={next.subject} />
              </div>
              <h2 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug">
                {next.title}
              </h2>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-2xl font-extrabold leading-none text-primary">
                    {countdown}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    to deadline
                  </p>
                </div>
                <button
                  onClick={() => onStart?.(next)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-primary-foreground transition hover:brightness-110"
                >
                  <Play className="h-3.5 w-3.5" strokeWidth={3} />
                  Sprint
                </button>
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Nothing on the board. Add work to start your streak.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function StatPill({ value, label, tone = "default" }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1.5 backdrop-blur-sm",
        tone === "warning" && "border-warning/40 text-[#FCD34D]",
        tone === "muted" && "text-muted-foreground"
      )}
    >
      <span className="font-display text-sm font-extrabold leading-none">{value}</span>
      <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">{label}</span>
    </span>
  );
}
