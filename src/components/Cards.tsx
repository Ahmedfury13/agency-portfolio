"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Globe, Smartphone, MessageCircle, MapPin, Stethoscope, Image as ImageIcon, ShieldCheck, Sparkles, Star } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const ICONS: Record<string, any> = { Globe, Smartphone, MessageCircle, MapPin, Stethoscope, Image: ImageIcon, ShieldCheck, Sparkles };
export function ServiceIcon({ name, className="w-6 h-6" }: { name: string; className?: string }) { const I = ICONS[name] || Globe; return <I className={className}/>; }

const THEMES = [
  { wrap:"hover:border-sky-300", badge:"bg-sky-600", chip:"bg-sky-50 text-sky-700 border-sky-100", bar:"from-sky-500 to-cyan-400", btn:"bg-[#0b1e3d] hover:bg-sky-700" },
  { wrap:"hover:border-emerald-300", badge:"bg-emerald-500", chip:"bg-emerald-50 text-emerald-700 border-emerald-100", bar:"from-emerald-400 to-teal-300", btn:"bg-emerald-600 hover:bg-emerald-700" },
  { wrap:"hover:border-amber-300", badge:"bg-[#171717]", chip:"bg-amber-50 text-amber-700 border-amber-100", bar:"from-amber-400 to-yellow-300", btn:"bg-neutral-900 hover:bg-neutral-700" },
];
export function DemoCard({ demo, wa, index=0 }: { demo: any; wa?: string; index?: number }) {
  const t = THEMES[index % 3];
  const similar = waLink(wa, `Hello, I liked the "${demo.title}" demo on Dental Web Studio. I would like a similar website for my dental clinic. Please share details.`);
  return <article className={`group bg-white rounded-[28px] border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 ${t.wrap}`}>
    <div className="relative overflow-hidden">
      <div className={`h-1.5 bg-gradient-to-r ${t.bar}`}/>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={demo.previewImage} alt={demo.title} className="w-full h-52 object-cover group-hover:scale-105 transition duration-700"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#071633]/70 via-transparent to-transparent"/>
      {demo.isFeatured && <span className={`absolute top-4 left-4 ${t.badge} text-white text-[11px] font-black px-3 py-1.5 rounded-full shadow`}>★ FEATURED DEMO</span>}
      <span className="absolute bottom-4 left-4 text-white"><span className="text-[11px] font-bold tracking-widest uppercase opacity-80">Demo 0{demo.displayOrder || index+1}</span><span className="block font-extrabold text-lg leading-tight">{demo.designCategory}</span></span>
      {/* phone mockup */}
      <div className="absolute bottom-3 right-4 w-[62px] rounded-[10px] border-[3px] border-white/90 bg-white shadow-xl overflow-hidden hidden sm:block rotate-2 group-hover:rotate-0 transition"><img src={demo.previewImage} alt="" className="w-full h-[92px] object-cover"/><div className="p-1"><div className="h-1.5 bg-slate-200 rounded"/><div className="h-1.5 bg-slate-100 rounded mt-1 w-2/3"/><div className="h-3 bg-green-500 rounded-md mt-1.5"/></div></div>
    </div>
    <div className="p-6">
      <div className="flex flex-wrap gap-2 mb-3">{String(demo.palette||"").split("•").map((p:string)=><span key={p} className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${t.chip}`}>{p.trim()}</span>)}</div>
      <h3 className="text-xl font-extrabold text-[#0b1e3d]">{demo.title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed mt-2 min-h-[63px]">{demo.description}</p>
      <div className="flex flex-col sm:flex-row gap-2.5 mt-5">
        {demo.liveUrl ? <a href={demo.liveUrl} target="_blank" rel="noreferrer" className={`flex-1 inline-flex justify-center items-center gap-1.5 text-white text-sm font-bold px-4 py-3 rounded-xl transition ${t.btn}`}>View Live Demo <ArrowUpRight size={16}/></a> : <span className="flex-1 text-center text-sm font-bold px-4 py-3 rounded-xl bg-slate-100 text-slate-500">Preview Only</span>}
        {wa && <a href={similar} target="_blank" rel="noreferrer" className="flex-1 inline-flex justify-center items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-4 py-3 rounded-xl transition">Request Similar <ArrowRight size={16}/></a>}
      </div>
    </div>
  </article>;
}
export function TestimonialCard({ t }: { t: any }) {
  return <figure className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
    <div className="flex gap-0.5 text-amber-400">{Array.from({length: t.rating||5}).map((_,i)=><Star key={i} size={16} fill="currentColor"/>)}</div>
    <blockquote className="text-[15px] text-slate-600 leading-relaxed mt-3">“{t.testimonial}”</blockquote>
    <figcaption className="flex items-center gap-3 mt-5">{t.profileImage ? <img src={t.profileImage} alt="" className="w-11 h-11 rounded-full object-cover"/> : <span className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 text-white grid place-items-center font-extrabold">{(t.clientName||"D").replace("Dr. ","").charAt(0)}</span>}<span><span className="block font-bold text-[#0b1e3d] text-sm">{t.clientName}</span><span className="block text-xs text-slate-400">{t.clinicName}</span></span></figcaption>
  </figure>;
}
export { Link };
