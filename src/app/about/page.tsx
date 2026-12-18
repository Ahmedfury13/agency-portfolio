"use client";
import Link from "next/link";
import { Target, Eye, HeartHandshake, Smartphone, MessageCircle, ArrowRight, Check } from "lucide-react";
import { usePublic } from "@/lib/usePublic";
import { SectionHead } from "@/components/Site";
import { waLink } from "@/lib/whatsapp";
export default function About(){
  const {data}=usePublic(); const s=data?.settings||{}; const wa=s.whatsapp_number||"917708092666";
  return <div>
    <section className="bg-[#071633] text-white"><div className="max-w-7xl mx-auto px-4 py-16 lg:py-20 max-w-3xl"><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 px-3 py-1.5 rounded-full">About us</span><h1 className="text-4xl md:text-5xl font-black tracking-tight mt-5 leading-tight">We build websites only for dental clinics. And we do it exceptionally well.</h1><p className="text-slate-300 leading-relaxed mt-4">{s.agency_name||"Dental Web Studio"} is a specialist digital studio helping dentists present their practice online with premium design, effortless WhatsApp booking and honest, transparent pricing.</p></div></section>
    <section className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-3xl border border-slate-200 p-8"><span className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center"><Target size={22}/></span><h2 className="text-2xl font-extrabold text-[#0b1e3d] mt-4">Our Mission</h2><p className="text-slate-500 leading-relaxed mt-2">{s.about_mission}</p></div>
      <div className="bg-white rounded-3xl border border-slate-200 p-8"><span className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center"><Eye size={22}/></span><h2 className="text-2xl font-extrabold text-[#0b1e3d] mt-4">Our Vision</h2><p className="text-slate-500 leading-relaxed mt-2">{s.about_vision}</p></div>
    </section>
    <section className="bg-white border-y border-slate-200/70"><div className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-center">
      <div><SectionHead center={false} eyebrow="Why dental only" title="Why we focus on dental clinics"/><p className="text-slate-500 leading-relaxed -mt-4">{s.about_why_dental}</p><ul className="space-y-3 mt-6">{["We speak your language — implants, RCT, aligners, smile design","Layouts built around patient trust, not generic business templates","Treatment pages structured the way patients actually search"].map(x=><li key={x} className="flex gap-2 font-semibold text-slate-600 text-[15px]"><Check className="text-green-500 shrink-0" size={19}/>{x}</li>)}</ul></div>
      <img src="https://images.pexels.com/photos/5355841/pexels-photo-5355841.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Dentist treating a patient" className="rounded-[28px] w-full h-[340px] object-cover shadow-xl"/>
    </div></section>
    <section className="max-w-7xl mx-auto px-4 py-14"><SectionHead eyebrow="Our approach" title="Professional design, mobile-friendly development, human support"/>
      <div className="grid md:grid-cols-3 gap-5">{[[Smartphone,"Mobile-friendly development","Every page is designed phone-first and tested across real devices and screen sizes."],[HeartHandshake,"Premium, trustworthy design","Calm colours, elegant typography and generous spacing that reflect the quality of your care."],[MessageCircle,"Direct WhatsApp support","No ticket systems. Message us on WhatsApp and talk directly to the people building your site."]].map(([Icon,t,d]:any)=>(<div key={t} className="bg-white rounded-3xl border border-slate-200 p-7"><span className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center"><Icon size={22}/></span><h3 className="font-extrabold text-[#0b1e3d] mt-4">{t}</h3><p className="text-sm text-slate-500 leading-relaxed mt-1.5">{d}</p></div>))}</div>
      <div className="text-center mt-10 flex flex-col sm:flex-row gap-3 justify-center"><Link href="/portfolio" className="inline-flex justify-center items-center gap-2 bg-[#0b1e3d] text-white font-bold px-6 py-3.5 rounded-2xl">See Our Work <ArrowRight size={17}/></Link><a href={waLink(wa)} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-green-500 text-white font-bold px-6 py-3.5 rounded-2xl">Chat on WhatsApp</a></div>
    </section>
  </div>;
}
