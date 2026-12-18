"use client";
import { ArrowRight } from "lucide-react";
import { usePublic } from "@/lib/usePublic";
import { SectionHead, SkeletonCards } from "@/components/Site";
import { ServiceIcon } from "@/components/Cards";
import { waLink } from "@/lib/whatsapp";
export default function Services(){
  const {data,loading}=usePublic(); const wa=data?.settings?.whatsapp_number||"917708092666";
  return <div>
    <section className="bg-[#071633] text-white"><div className="max-w-7xl mx-auto px-4 py-16"><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 px-3 py-1.5 rounded-full">Services</span><h1 className="text-4xl md:text-5xl font-black tracking-tight mt-5">Services built for dental growth</h1><p className="text-slate-300 mt-3 max-w-2xl leading-relaxed">From your first website to ongoing maintenance — everything is designed around one goal: more happy patients discovering and booking your clinic.</p></div></section>
    <section className="max-w-7xl mx-auto px-4 py-14">
      {loading ? <SkeletonCards n={6}/> : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{(data?.services||[]).map((sv:any,i:number)=>(<article key={sv.id} className="bg-white rounded-[26px] border border-slate-200 p-7 flex flex-col hover:shadow-xl hover:-translate-y-1 transition"><span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 text-white grid place-items-center shadow-lg shadow-sky-500/25"><ServiceIcon name={sv.icon} className="w-7 h-7"/></span><span className="text-[11px] font-black tracking-widest text-slate-300 mt-5">SERVICE {String(i+1).padStart(2,"0")}</span><h2 className="text-lg font-extrabold text-[#0b1e3d] mt-1">{sv.title}</h2><p className="text-sm text-slate-500 leading-relaxed mt-2 flex-1">{sv.description}</p><a href={waLink(wa,`Hello, I am interested in your "${sv.title}" service for my dental clinic. Please share details.`)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-extrabold text-sm text-sky-700 hover:gap-3 transition-all">Enquire About This Service <ArrowRight size={16}/></a></article>))}</div>}
    </section>
  </div>;
}
