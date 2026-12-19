"use client";
import { useEffect, useState } from "react";
export type Pub = { settings: Record<string,string>; demos: any[]; services: any[]; testimonials: any[] };
export function usePublic() {
  const [data, setData] = useState<Pub | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const load = async (refresh = false) => {
      if (refresh && active) {
        setData(null);
        setLoading(true);
      }
      try {
        const response = await fetch("/api/public", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not load website settings");
        const result: Pub | { error: string } = await response.json();
        if ("error" in result) throw new Error(result.error);
        if (active) setData(result);
      } catch (error) {
        console.error("Could not load public website data", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    const refresh = () => { void load(true); };
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
    };
  }, []);
  return { data, loading };
}
