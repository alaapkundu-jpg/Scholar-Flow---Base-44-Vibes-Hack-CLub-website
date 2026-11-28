import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Clock, Sparkles } from "lucide-react";
import { subjectStyle } from "@/lib/subjects";
import { timeLabel } from "@/lib/dates";
import { cn } from "@/lib/utils";

export default function TodayPlan({ blocks }) {
  const [openId, setOpenId] = useState(blocks[0]?.id || null);

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-sm sm:p-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Today's timetable
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold leading-none">Focus blocks</h2>
        </div>
        <Link
          to="/timetable"
          className="rounded-full border border-border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
        >
          Plan
        </Link>
      </header>

      <div className="mt-3 space-y-2">
        {blocks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-6 text-center">
            <p className="text-sm text-muted-foreground">No study blocks today. Enjoy the gap.</p>
          </div>
        ) : (
          blocks.map((block) => {
            const style = subjectStyle(block.subject);
            const open = openId === block.id;
            return (
              <div
                key={block.id}
                className={cn(
                  "rounded-xl border border-border bg-background/40 transition",
                  open && "border-primary/40 glow-soft"
                )}
              >
                <button
                  onClick={() => setOpenId(open ? null : block.id)}
                  className="flex w-full items-center gap-3 px-3 py-3 text-left"
                >
                  <span className={cn("h-8 w-1 shrink-0 rounded-full", style.dot)} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                      {timeLabel(block.start_time)} – {timeLabel(block.end_time)}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold">
                      {block.focus || block.subject}
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted-foreground transition",
                      open && "rotate-180 text-primary"
                    )}
                  />
                </button>
                {open && (
                  <div className="border-t border-border/70 px-3 py-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {block.subject} · {block.duration_minutes || 45} min
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-sm leading-relaxed text-foreground/90">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {block.tip || "Start with the hardest question first, then review your notes."}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
