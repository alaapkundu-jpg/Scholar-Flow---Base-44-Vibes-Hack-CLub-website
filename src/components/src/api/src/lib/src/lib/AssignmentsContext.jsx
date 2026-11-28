import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

const AssignmentsContext = createContext(null);

export function AssignmentsProvider({ children }) {
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const page = await base44.entities.Assignment.list({ sort: "due_date", limit: 300 });
    setAssignments(page?.items ?? []);
  }, []);

  useEffect(() => {
    if (isLoadingAuth) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    refresh().finally(() => setLoading(false));
  }, [isAuthenticated, isLoadingAuth, refresh]);

  const createAssignment = useCallback(async (values) => {
    const record = await base44.entities.Assignment.create(values);
    setAssignments((prev) => [...prev, record]);
    return record;
  }, []);

  const updateAssignment = useCallback(async (id, values) => {
    const record = await base44.entities.Assignment.update(id, values);
    setAssignments((prev) => prev.map((item) => (item.id === id ? { ...item, ...record } : item)));
    return record;
  }, []);

  const deleteAssignment = useCallback(async (id) => {
    await base44.entities.Assignment.delete(id);
    setAssignments((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleAssignment = useCallback(
    (assignment) =>
      updateAssignment(assignment.id, {
        status: assignment.status === "done" ? "todo" : "done",
      }),
    [updateAssignment]
  );

  const value = useMemo(
    () => ({
      assignments,
      loading,
      refresh,
      createAssignment,
      updateAssignment,
      deleteAssignment,
      toggleAssignment,
    }),
    [assignments, loading, refresh, createAssignment, updateAssignment, deleteAssignment, toggleAssignment]
  );

  return <AssignmentsContext.Provider value={value}>{children}</AssignmentsContext.Provider>;
}

export function useAssignments() {
  const context = useContext(AssignmentsContext);
  if (!context) throw new Error("useAssignments must be used inside AssignmentsProvider");
  return context;
}
