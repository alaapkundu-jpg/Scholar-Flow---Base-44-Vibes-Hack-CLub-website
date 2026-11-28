import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

export function useStudyBlocks() {
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoadingAuth) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    base44.entities.StudyBlock.list({ sort: "start_time", limit: 200 })
      .then((page) => setBlocks(page?.items ?? []))
      .finally(() => setLoading(false));
  }, [isAuthenticated, isLoadingAuth]);

  return { blocks, setBlocks, loading };
}
