"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
export default function AdminLogin(){
  const router = useRouter();
  const [email,setEmail]=useState("feroz13ahmed03@gmail.com"); const [password,setPassword]=useState(""); const [err,setErr]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent){ e.preventDefault(); setBusy(true); setErr("");
    try{
      const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
      const contentType=r.headers.get("content-type")||"";
      let d: {error?:string}|null=null;
      if(contentType.includes("application/json")){
        d=await r.json();
      }else{
        await r.text();
      }
      if(!r.ok) throw new Error(d?.error||"Database is not configured or the server returned an invalid response.");
      router.push("/admin"); router.refresh();
    }catch(e){
      setErr(e instanceof Error?e.message:"Login failed");
    }finally{ setBusy(false); } }
  return <div className="min-h-screen bg-[#071633] grid place-items-center px-4 py-10">
    <div className="w-full max-w-md">
      <div className="text-center text-white mb-7"><div className="w-14 h-14 mx-auto rounded-3xl bg-gradient-to-br from-sky-500 to-blue-700 grid place-items-center text-2xl font-black shadow-2xl">✦</div><h1 className="text-2xl font-black mt-4">Dental Web Studio</h1><p className="text-slate-400 text-sm mt-1">Secure Admin Dashboard</p></div>
      <form onSubmit={submit} className="bg-white rounded-[28px] p-7 shadow-2xl">
        <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0b1e3d] mb-1.5">Admin Email</label>
        <div className="relative"><Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10" placeholder="admin@dentalwebstudio.in"/></div>
        <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0b1e3d] mb-1.5 mt-5">Password</label>
        <div className="relative"><Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/><input type="password" required value={password} onChange={e=>setPassword(e.target.value)} className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10" placeholder="••••••••"/></div>
        {err && <p className="bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-xl px-4 py-3 mt-4">{err}</p>}
        <button disabled={busy} className="w-full mt-6 bg-[#0b1e3d] hover:bg-sky-700 disabled:opacity-60 text-white font-extrabold py-3.5 rounded-2xl flex justify-center items-center gap-2">{busy?<><Loader2 className="animate-spin" size={18}/> Signing in…</>:"Sign In Securely"}</button>
        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 mt-4"><ShieldCheck size={13}/> Protected by server-side authentication & role checks.</p>
      </form>
    </div>
  </div>;
}
