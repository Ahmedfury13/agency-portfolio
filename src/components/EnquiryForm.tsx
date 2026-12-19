"use client";
import { useState } from "react";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { waLink, enquiryMessage } from "@/lib/whatsapp";

const REQS = ["New Website","Website Redesign","Website with WhatsApp Booking","Complete Website Package"];
export default function EnquiryForm({ wa, compact=false }: { wa?: string; compact?: boolean }) {
  const [f, setF] = useState({ doctorName:"", clinicName:"", phone:"", email:"", location:"", requirement:"New Website", additionalMessage:"" });
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [ok, setOk] = useState(false);
  const set = (k: string) => (e: any) => setF(p=>({ ...p, [k]: e.target.value }));
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk(false);
    if (!f.doctorName.trim() || !f.clinicName.trim() || !f.phone.trim() || !f.location.trim()) { setErr("Please fill Doctor Name, Clinic Name, Mobile Number and Clinic Location."); return; }
    setBusy(true);
    try {
      const r = await fetch("/api/enquiries", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(f) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Submission failed");
      setOk(true);
      if (wa) window.open(waLink(wa, enquiryMessage(f)), "_blank");
      setF({ doctorName:"", clinicName:"", phone:"", email:"", location:"", requirement:"New Website", additionalMessage:"" });
    } catch (e:any) { setErr(e.message || "Could not save your enquiry. Please try again."); }
    finally { setBusy(false); }
  }
  const inp = "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 transition";
  const lbl = "block text-xs font-extrabold tracking-wide text-[#0b1e3d] mb-1.5 uppercase";
  return <form onSubmit={submit} className="bg-white rounded-[28px] border border-slate-200 shadow-xl shadow-slate-900/5 p-6 md:p-8 text-left">
    <div className="grid sm:grid-cols-2 gap-4">
      <div><label className={lbl}>Doctor / Clinic Owner Name *</label><input required className={inp} placeholder="Dr. Priya Sharma" value={f.doctorName} onChange={set("doctorName")}/></div>
      <div><label className={lbl}>Clinic Name *</label><input required className={inp} placeholder="Bright Smiles Dental" value={f.clinicName} onChange={set("clinicName")}/></div>
      <div><label className={lbl}>Mobile Number *</label><input required className={inp} placeholder="+91 98XXX XXXXX" inputMode="tel" value={f.phone} onChange={set("phone")}/></div>
      <div><label className={lbl}>Email Address <span className="text-slate-400 normal-case font-semibold">(optional)</span></label><input className={inp} placeholder="doctor@clinic.com" type="email" value={f.email} onChange={set("email")}/></div>
      <div><label className={lbl}>Clinic Location *</label><input required className={inp} placeholder="City, Area" value={f.location} onChange={set("location")}/></div>
      <div><label className={lbl}>Website Requirement *</label><select className={inp} value={f.requirement} onChange={set("requirement")}>{REQS.map(r=><option key={r}>{r}</option>)}</select></div>
    </div>
    <div className="mt-4"><label className={lbl}>Additional Requirements</label><textarea className={`${inp} min-h-[92px] resize-y`} placeholder="Tell us about your clinic, treatments you want to highlight, number of doctors, branches…" value={f.additionalMessage} onChange={set("additionalMessage")}/></div>
    {err && <p className="flex gap-2 items-start bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-xl px-4 py-3 mt-4"><AlertCircle size={17} className="shrink-0 mt-0.5"/>{err}</p>}
    {ok && <p className="flex gap-2 items-start bg-green-50 border border-green-200 text-green-800 text-sm font-semibold rounded-xl px-4 py-3 mt-4"><CheckCircle2 size={17} className="shrink-0 mt-0.5"/>Thank you! Your enquiry has been saved and WhatsApp is opening with your details pre-filled. Just press Send there — we usually reply within a few hours.</p>}
    <button disabled={busy || !wa} className="w-full mt-5 bg-[#22c55e] hover:bg-[#16a34a] disabled:opacity-60 text-white font-extrabold py-4 rounded-2xl shadow-lg shadow-green-500/25 transition flex items-center justify-center gap-2">{busy ? <><Loader2 className="animate-spin" size={19}/> Saving your enquiry…</> : <><Send size={18}/> {wa ? "Enquire on WhatsApp" : "Loading contact settings…"}</>}</button>
    <p className="text-[11px] text-slate-400 text-center mt-3 leading-relaxed">Your details are saved securely so we can follow up, and WhatsApp opens with a ready-to-send message. No spam, ever.</p>
  </form>;
}
