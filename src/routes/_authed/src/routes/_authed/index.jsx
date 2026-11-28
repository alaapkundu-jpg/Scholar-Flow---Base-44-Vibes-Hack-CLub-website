import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useAssignments } from "@/lib/AssignmentsContext";
import { useStudyBlocks } from "@/hooks/useStudyBlocks";
import ArrivalBanner from "@/components/dashboard/ArrivalBanner";
import PendingList from "@/components/dashboard/PendingList";
import TodayPlan from "@/components/dashboard/TodayPlan";
import ManageBacCard from "@/components/dashboard/ManageBacCard";
import QuickAddBar from "@/components/dashboard/QuickAddBar";
import FocusSprint from "@/components/FocusSprint";
import { daysUntil } from "@/lib/dates";

export const Route = createFileRoute("/_authed/")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Orbit · Today" }] }),
});

function Dashboard() {
  const { user } = useAuth();
  const { assignments, createAssignment, updateAssignment, toggleAssignment } = useAssignments();
  const { blocks } = useStudyBlocks();
  const [sprint, setSprint] = useState(null);
  const [managebacUrl, setManagebacUrl] = useState("");

  useEffect(() => {
    base44.entities.StudentProfile.list({ limit: 1 }).then((page) =>
      setManagebacUrl(page?.items?.[0]?.managebac_url || "")
    );
  }, []);

  const firstName = (user?.full_name || "student").split(" ")[0];

  const pending = useMemo(
    () =>
      assignments
        .filter((item) => item.status !== "done")
        .sort((a, b) => String(a.due_date || "9999").localeCompare(String(b.due_date || "9999"))),
    [assignments]
  );

  const todayDow = new Date().getDay();
  const todayBlocks = useMemo(
    () =>
      blocks
        .filter((block) => Number(block.day_of_week) === todayDow)
        .sort((a, b) => String(a.start_time || "").localeCompare(String(b.start_time || ""))),
    [blocks, todayDow]
  );

  const dueToday = pending.filter((item) => daysUntil(item.due_date) === 0).length;
  const plannedMinutes = todayBlocks.reduce((sum, block) => sum + (block.duration_minutes || 0), 0);

  const complete = async (assignment) => {
    await updateAssignment(assignment.id, { status: "done" });
    setSprint(null);
    toast.success("Nice — one down.");
  };

  return (
    <div className="space-y-4">
      <ArrivalBanner
        name={firstName.toUpperCase()}
        pendingCount={pending.length}
        dueToday={dueToday}
        minutes={plannedMinutes}
        next={pending[0]}
        onStart={setSprint}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <PendingList assignments={assignments} onToggle={toggleAssignment} onStart={setSprint} />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <TodayPlan blocks={todayBlocks} />
          <ManageBacCard url={managebacUrl} />
        </div>
      </div>

      <QuickAddBar
        onCreate={async (values) => {
          await createAssignment(values);
          toast.success("Homework logged.");
        }}
      />

      <FocusSprint assignment={sprint} onClose={() => setSprint(null)} onComplete={complete} />
    </div>
  );
}
