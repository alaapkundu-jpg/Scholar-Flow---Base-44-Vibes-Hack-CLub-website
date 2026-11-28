import { subjectStyle } from "@/lib/subjects";
import { cn } from "@/lib/utils";

export default function SubjectPill({ subject, className }) {
  const style = subjectStyle(subject);
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ring-1",
        style.chip,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", style.dot)} />
      <span className="truncate">{subject || "General"}</span>
    </span>
  );
}
