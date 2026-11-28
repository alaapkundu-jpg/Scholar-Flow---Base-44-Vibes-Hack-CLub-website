import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import AssignmentCard from "@/components/dashboard/AssignmentCard";
import CompletionWheel from "@/components/dashboard/CompletionWheel";

export default function PendingList({ assignments, onToggle, onStart }) {
  const pending = assignments
    .filter((a) => a.status !== "done")
    .sort((a, b) => String(a.due_date || "9999").localeCompare(String(b.due_date || "9999")));
  const doneCount = assignments.length - pending.length;
  const completion = assignments.length ? (doneCount / assignments.length) * 100 : 0;

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-sm sm:p-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Pending assignments
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold leading-none">
            {pending.length} left to win
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <CompletionWheel value={completion} />
          <Link
            to="/work"
            className="hidden items-center gap-1 rounded-full border border-border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition hover:border-primary/50 hover:text-foreground sm:inline-flex"
          >
            All work
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <div className="mt-4 space-y-2.5">
        {pending.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center">
            <p className="font-display text-lg font-extrabold">Nothing pending.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Log your next assignment and it lands right here.
            </p>
          </div>
        ) : (
          pending.map((assignment) => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              onToggle={onToggle}
              onStart={onStart}
            />
          ))
        )}
      </div>
    </section>
  );
}
