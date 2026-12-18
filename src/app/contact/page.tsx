"use client";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { usePublic } from "@/lib/usePublic";
import { SectionHead } from "@/components/Site";
import EnquiryForm from "@/components/EnquiryForm";
import { waLink } from "@/lib/whatsapp";
export default function Contact(){
  const {data}=usePublic(); const s=data?.settings||{}; const wa=s.whatsapp_number||"917708092666";
  return <div>
    <section className="bg-[#071633] text-white"><div className="max-w-7xl mx-auto px-4 py-16"><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 px-3 py-1.5 rounded-full">Contact</span><h1 className="text-4xl md:text-5xl font-black tracking-tight mt-5">Let's talk about your clinic's website</h1><p className="text-slate-300 mt-3 max-w-2xl leading-relaxed">The fastest way to reach us is WhatsApp. Prefer email or a call? That works too.</p></div></section>
    <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-[1fr_1.15fr] gap-8 items-start">
      <div className="space-y-4">
        <a href={waLink(wa)} target="_blank" rel="noreferrer" className="block bg-[#22c55e] text-white rounded-3xl p-6 hover:bg-[#16a34a] transition"><div className="font-extrabold text-lg">Chat on WhatsApp</div><p className="text-green-50 text-sm mt-1">Fastest response — usually within a few working hours.</p><div className="font-bold mt-3 text-sm bg-white/20 inline-block px-3 py-1.5 rounded-full">+91 77080 98266</div></a>
        {[[Phone,"Call us",s.phone,`tel:${s.phone}`],[Mail,"Email us",s.email,`mailto:${s.email}`],[MapPin,"Location",s.address,s.google_maps_url],[Clock,"Working hours",s.working_hours,""]].map(([Icon,t,v,href]:any)=>(href ? <a key={t} href={href} target={href.startsWith("http")?"_blank":undefined} rel="noreferrer" className="flex gap-4 bg-white border border-slate-200 rounded-3xl p-5 hover:border-sky-300 transition"><span className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center shrink-0"><Icon size={20}/></span><span><span className="block text-xs font-black tracking-wider text-slate-400 uppercase">{t}</span><span className="block font-bold text-[#0b1e3d] mt-0.5">{v}</span></span></a> : <div key={t} className="flex gap-4 bg-white border border-slate-200 rounded-3xl p-5"><span className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center shrink-0"><Icon size={20}/></span><span><span className="block text-xs font-black tracking-wider text-slate-400 uppercase">{t}</span><span className="block font-bold text-[#0b1e3d] mt-0.5">{v}</span></span></div>))}
        {s.google_maps_url && <a href={s.google_maps_url} target="_blank" rel="noreferrer" className="block bg-[#0b1e3d] text-white text-center font-bold py-3.5 rounded-2xl">Open in Google Maps</a>}
      </div>
      <div><h2 className="text-2xl font-extrabold text-[#0b1e3d] mb-1">Send an enquiry</h2><p className="text-sm text-slate-500 mb-5">Fill this in and WhatsApp opens with your message ready to send.</p><EnquiryForm wa={wa}/></div>
    </section>
  </div>;
}
