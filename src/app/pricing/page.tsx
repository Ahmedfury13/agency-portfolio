"use client";
import { ShieldCheck, MessageCircle, FileText } from "lucide-react";
import { usePublic } from "@/lib/usePublic";
import { SectionHead } from "@/components/Site";
import CustomPricing from "@/components/CustomPricing";
import EnquiryForm from "@/components/EnquiryForm";

export default function Pricing(){
  const {data}=usePublic(); const s=data?.settings||{}; const wa=s.whatsapp_number||"917708092666";
  return <div>
    <section className="bg-[#071633] text-white"><div className="max-w-7xl mx-auto px-4 py-16"><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 px-3 py-1.5 rounded-full">Pricing &amp; Project Cost</span><h1 className="text-4xl md:text-5xl font-black tracking-tight mt-5">Custom Pricing Based on Your Requirements</h1><p className="text-slate-300 mt-3 max-w-2xl leading-relaxed">We do not follow fixed website development pricing. Every quotation is prepared for your clinic — based on your requirements, features, design complexity and project scope.</p></div></section>
    <section className="max-w-7xl mx-auto px-4 py-14">
      <CustomPricing settings={s} wa={wa}/>
      <div className="grid sm:grid-cols-3 gap-4 mt-8">{[[MessageCircle,"Discuss on WhatsApp","Tell us what you need. We ask the right questions and suggest the ideal scope — nothing more than you need."],[FileText,"Get a written quotation","You receive a clear, itemised quotation for your clinic's requirements, with everything explained in plain language."],[ShieldCheck,"No hidden charges","No fixed prices, no surprise add-ons. You approve the scope and quotation before any work begins."]].map(([Icon,t,d]:any)=>(<div key={t} className="bg-white rounded-3xl border border-slate-200 p-6"><span className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center"><Icon size={22}/></span><h3 className="font-extrabold text-[#0b1e3d] mt-4">{t}</h3><p className="text-sm text-slate-500 leading-relaxed mt-1.5">{d}</p></div>))}</div>
    </section>
    <section className="max-w-7xl mx-auto px-4 pb-16 grid lg:grid-cols-[1fr_1.15fr] gap-10 items-start"><div><SectionHead center={false} eyebrow="Tell us about your clinic" title="Share your requirements for a personalized quotation" sub="Interested in getting a professional website for your dental clinic? Tell us a little about your practice. We'll get in touch with you."/></div><EnquiryForm wa={wa}/></section>
  </div>;
}
