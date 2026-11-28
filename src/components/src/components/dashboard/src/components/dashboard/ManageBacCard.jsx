import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ManageBacCard({ url }) {
  const connected = Boolean(url);

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-sm sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
          <GraduationCap className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            ManageBac live sync
          </p>
          <h2 className="mt-1 font-display text-lg font-extrabold leading-tight">
            {connected ? "School feed linked" : "Link your school feed"}
          </h2>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ring-1",
            connected
              ? "bg-success/12 text-[#6EE7B7] ring-success/30"
              : "bg-warning/10 text-[#FCD34D] ring-warning/30"
          )}
        >
          <Wifi className="h-3 w-3" />
          {connected ? "Live" : "Off"}
        </span>
      </div>

      <p className="mt-3 truncate rounded-lg border border-border bg-background/50 px-3 py-2 font-mono text-[11px] text-muted-foreground">
        {url || "no school url added yet"}
      </p>

      <Link
        to="/managebac"
        className="mt-3 flex items-center justify-between rounded-xl bg-primary px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-primary-foreground transition hover:brightness-110"
      >
        {connected ? "Open embed view" : "Connect ManageBac"}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
