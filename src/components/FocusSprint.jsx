import { useEffect, useState } from "react";
import { Check, Pause, Play, RotateCcw, X } from "lucide-react";
import SubjectPill from "@/components/SubjectPill";
import { cn } from "@/lib/utils";

const TOTAL = 25 * 60;
const SIZE = 240;
const STROKE = 10;

export default function FocusSprint({ assignment, onClose, onComplete }) {
  const [left, setLeft] = useState(TOTAL);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    setLeft(TOTAL);
    setRunning(true);
  }, [assignment?.id]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((value) => (value > 0 ? value - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [running]);

  if (!assignment) return null;

  const radius = (SIZE - STROKE) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (TOTAL - left) / TOTAL;
  const minutes = String(Math.floor(left / 60)).padStart(2, "0");
  const seconds = String(left % 60).padStart(2, "0");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-xl">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-primary/30 bg-card p-6 glow-violet sm:p-8">
        <div className="absolute inset-0 mesh-bg opacity-70" />
        <button
          onClick={onClose}
          aria-label="Close sprint"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Focus sprint
          </p>
          <div className="mt-3 flex justify-center">
            <SubjectPill subject={assignment.subject} />
          </div>
          <h2 className="mx-auto mt-2 line-clamp-2 max-w-xs text-base font-semibold leading-snug">
            {assignment.title}
          </h2>

          <div className="relative mx-auto mt-6" style={{ width: SIZE, height: SIZE }}>
            <svg width={SIZE} height={SIZE} className="-rotate-90">
              <circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={radius}
                fill="none"
                stroke="hsl(var(--border))"
                strokeWidth={STROKE}
              />
              <circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={radius}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth={STROKE}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - progress * circumference}
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-5xl font-extrabold tabular-nums tracking-tight">
                {minutes}:{seconds}
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {running ? "in the zone" : "paused"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              onClick={() => setRunning((value) => !value)}
              className={cn(
                "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-primary-foreground transition hover:brightness-110"
              )}
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "Pause" : "Resume"}
            </button>
            <button
              onClick={() => setLeft(TOTAL)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:text-foreground"
              aria-label="Reset timer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              onClick={() => onComplete?.(assignment)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-success/40 bg-success/10 px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6EE7B7] transition hover:bg-success/20"
            >
              <Check className="h-4 w-4" strokeWidth={3} />
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
