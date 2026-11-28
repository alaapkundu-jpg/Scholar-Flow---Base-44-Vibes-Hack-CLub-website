import { Check, Pencil, Play, Timer } from "lucide-react";
import SubjectPill from "@/components/SubjectPill";
import DueChip from "@/components/DueChip";
import { priorityStyle } from "@/lib/subjects";
import { cn } from "@/lib/utils";

export default function AssignmentCard({ assignment, onToggle, onStart, onEdit }) {
  const done = assignment.status === "done";
  const priority = priorityStyle(assignment.priority);

  return (
    <div
      className={cn(
        "group flex gap-3 rounded-2xl border border-border bg-card p-3.5 transition hover:border-primary/40 sm:p-4",
        done && "opacity-55"
      )}
    >
      <button
        onClick={() => onToggle?.(assignment)}
        aria-label={done ? "Mark as not done" : "Mark as done"}
        className={cn(
          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition",
          done
            ? "border-success bg-success text-background"
            : "border-border text-transparent hover:border-primary hover:bg-primary/10"
        )}
      >
        <Check className="h-4 w-4" strokeWidth={3} />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <SubjectPill subject={assignment.subject} />
          <DueChip date={assignment.due_date} />
          {!done && (
            <span
              className={cn(
                "rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ring-1",
                priority.className
              )}
            >
              {priority.label}
            </span>
          )}
        </div>
        <h3
          className={cn(
            "mt-2 text-[15px] font-semibold leading-snug text-foreground",
            done && "line-through"
          )}
        >
          {assignment.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Timer className="h-3.5 w-3.5" />
            {assignment.estimated_minutes || 30} min
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-center gap-1.5 self-center sm:flex-row">
        {onEdit && (
          <button
            onClick={() => onEdit(assignment)}
            aria-label="Edit homework"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
        )}
        {!done && (
          <button
            onClick={() => onStart?.(assignment)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/30 transition hover:bg-primary hover:text-primary-foreground sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3"
          >
            <Play className="h-4 w-4" strokeWidth={2.5} />
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.06em] sm:inline">
              Sprint
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
