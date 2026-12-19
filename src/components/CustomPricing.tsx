"use client";
import { motion } from "framer-motion";
import { Check, MessageCircle, Calculator, FileText, Layers, Palette, Users, ArrowRight } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const QUOTE_MSG = "Hello, I would like to request a custom quote for my dental clinic website. Please share a personalised quotation based on my requirements.";

export default function CustomPricing({ settings, wa, showEnquiryLink = true }: { settings: Record<string,string>; wa?: string; showEnquiryLink?: boolean }) {
  const heading = settings?.pricing_heading || "Custom Pricing Based on Your Requirements";
  const message = settings?.pricing_message || "Every dental clinic has different needs. Our website development pricing is tailored to your specific requirements, features and project scope. Contact us to discuss your ideas and receive a personalized quotation.";
  const ctaLabel = settings?.pricing_cta_label || "Request a Custom Quote";
  const note = settings?.pricing_note || "";
  const points = (settings?.pricing_points || "Number of pages & treatment pages\nDesign complexity & custom visuals\nWhatsApp booking & enquiry features\nGoogle Maps, local SEO & analytics\nDoctor profiles, branches & gallery size\nContent support & maintenance plan").split("\n").map(p=>p.trim()).filter(Boolean);

  return <div className="relative overflow-hidden bg-gradient-to-br from-[#071633] via-[#0b1e3d] to-[#0e3a63] rounded-[32px] text-white">
    <div className="absolute -top-24 -right-20 w-80 h-80 bg-sky-500/25 rounded-full blur-3xl"/>
    <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-cyan-400/15 rounded-full blur-3xl"/>
    <div className="relative grid lg:grid-cols-[1.05fr_1fr] gap-10 p-7 md:p-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 border border-white/15 px-3.5 py-2 rounded-full"><Calculator size={14}/> Pricing &amp; Project Cost</span>
        <h2 className="text-3xl md:text-[42px] font-black tracking-tight leading-[1.06] mt-5">{heading}</h2>
        <p className="text-slate-200 leading-relaxed mt-4 text-[15px] md:text-base">{message}</p>
        {note && <p className="text-slate-300/80 text-sm leading-relaxed mt-4 border-l-2 border-sky-400/60 pl-4">{note}</p>}
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          {wa && <a href={waLink(wa, QUOTE_MSG)} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold px-7 py-4 rounded-2xl shadow-2xl shadow-green-900/30 transition"><MessageCircle size={19}/> {ctaLabel}</a>}
          {showEnquiryLink && <a href="/#enquire" className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold px-7 py-4 rounded-2xl transition">Share Your Requirements <ArrowRight size={17}/></a>}
        </div>
        <p className="text-xs text-slate-400 mt-4">No fixed prices, no predefined packages — every quotation is prepared for your clinic's exact scope.</p>
      </div>
      <div className="bg-white/[0.07] border border-white/15 rounded-[26px] p-6 md:p-7 backdrop-blur">
        <h3 className="font-extrabold text-lg flex items-center gap-2"><FileText size={19} className="text-sky-300"/> What shapes your quotation</h3>
        <p className="text-sm text-slate-300 mt-1.5">Tell us about your clinic and we will include only what you actually need.</p>
        <ul className="mt-5 space-y-3">{points.map((p, i)=>{ const Icon = [Layers, Palette, MessageCircle, Users, FileText, Check][i % 6]; return <motion.li key={p} initial={{opacity:0,x:-14}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.4,delay:i*0.06}} className="flex items-start gap-3 text-[15px]"><span className="w-9 h-9 shrink-0 rounded-xl bg-sky-500/20 text-sky-300 grid place-items-center"><Icon size={17}/></span><span className="font-semibold pt-1.5 text-slate-100">{p}</span></motion.li>; })}</ul>
        <div className="mt-6 bg-[#22c55e]/15 border border-green-400/30 rounded-2xl px-4 py-3.5 text-sm font-bold text-green-100 flex items-start gap-2"><Check size={17} className="shrink-0 mt-0.5 text-green-300"/> Personalized quotation, prepared after understanding your exact requirements.</div>
      </div>
    </div>
  </div>;
}
