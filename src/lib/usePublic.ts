"use client";
import { useEffect, useState } from "react";
export type Pub = { settings: Record<string,string>; demos: any[]; services: any[]; testimonials: any[] };
export function usePublic() {
  const [data, setData] = useState<Pub | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetch("/api/public").then(r=>r.json()).then(d=>{ if(!d.error) setData(d); }).catch(()=>{}).finally(()=>setLoading(false)); }, []);
  return { data, loading };
}
