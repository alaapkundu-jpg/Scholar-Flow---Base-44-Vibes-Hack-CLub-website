import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SUBJECT_LIST, PRIORITIES } from "@/lib/subjects";
import { isoOffset, daysUntil } from "@/lib/dates";
import { cn } from "@/lib/utils";

const QUICK_DATES = [
  { label: "Today", offset: 0 },
  { label: "Tomorrow", offset: 1 },
  { label: "In 3 days", offset: 3 },
  { label: "Next week", offset: 7 },
];

const EFFORTS = [15, 30, 45, 60, 90];

export default function AssignmentForm({ initial, onSubmit, submitLabel = "Add homework" }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [subject, setSubject] = useState(initial?.subject || SUBJECT_LIST[0]);
  const [dueDate, setDueDate] = useState(initial?.due_date || isoOffset(1));
  const [priority, setPriority] = useState(initial?.priority || "medium");
  const [minutes, setMinutes] = useState(initial?.estimated_minutes || 30);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    onSubmit?.({
      title: title.trim(),
      subject,
      due_date: dueDate,
      priority,
      estimated_minutes: Number(minutes),
      status: initial?.status || "todo",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          What is it?
        </label>
        <Input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Finish MYP science lab report"
          className="mt-1.5 h-12 bg-background text-base"
        />
      </div>

      <div>
        <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Subject
        </label>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {SUBJECT_LIST.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSubject(item)}
              className={cn(
                "rounded-full border border-border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition hover:text-foreground",
                subject === item && "border-primary/60 bg-primary/15 text-primary"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Deadline
        </label>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {QUICK_DATES.map((quick) => {
            const value = isoOffset(quick.offset);
            return (
              <button
                key={quick.label}
                type="button"
                onClick={() => setDueDate(value)}
                className={cn(
                  "rounded-full border border-border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition hover:text-foreground",
                  dueDate === value && "border-primary/60 bg-primary/15 text-primary"
                )}
              >
                {quick.label}
              </button>
            );
          })}
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{ colorScheme: "dark" }}
            className="h-[38px] rounded-full border border-border bg-background px-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground"
          />
        </div>
        <p className="mt-1.5 text-[11px] text-muted-foreground">
          {daysUntil(dueDate) === 0
            ? "Due today — countdown chip will glow amber."
            : "Pick a quick pill or an exact date."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Priority
          </label>
          <div className="mt-1.5 flex gap-1.5">
            {PRIORITIES.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setPriority(item.value)}
                className={cn(
                  "flex-1 rounded-full border border-border px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition hover:text-foreground",
                  priority === item.value && "border-primary/60 bg-primary/15 text-primary"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Effort
          </label>
          <div className="mt-1.5 flex gap-1.5">
            {EFFORTS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setMinutes(value)}
                className={cn(
                  "flex-1 rounded-full border border-border px-1 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition hover:text-foreground",
                  Number(minutes) === value && "border-primary/60 bg-primary/15 text-primary"
                )}
              >
                {value}m
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button type="submit" className="h-12 w-full text-[12px] font-bold uppercase tracking-[0.08em]">
        {submitLabel}
      </Button>
    </form>
  );
}
