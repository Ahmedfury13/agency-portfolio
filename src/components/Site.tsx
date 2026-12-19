"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail, MapPin, Clock, ArrowRight, ShieldCheck } from "lucide-react";
import { usePublic } from "@/lib/usePublic";
import { waLink } from "@/lib/whatsapp";

const NAV = [{href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/portfolio",label:"Portfolio"},{href:"/pricing",label:"Pricing"},{href:"/contact",label:"Contact"}];

export function Logo({ settings, dark=false, loading=false }: { settings?: Record<string,string>; dark?: boolean; loading?: boolean }) {
  return <Link href="/" className="flex items-center gap-2.5 shrink-0">
    <img src="/profile-photo.png" alt="Profile photo" className="w-10 h-10 rounded-2xl object-cover shadow-lg shadow-sky-500/30"/>
    <div className="leading-none"><div className={`font-extrabold tracking-tight ${dark?"text-white":"text-[#0b1e3d]"}`}>{loading ? <span className="inline-block h-4 w-36 animate-pulse rounded bg-slate-200 align-middle"/> : settings?.agency_name || "Dental Web Studio"}</div><div className="text-[10px] tracking-[0.18em] uppercase text-sky-600 font-bold mt-1">Dental Websites Only</div></div>
  </Link>;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const { data, loading } = usePublic();
  const s = data?.settings;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(()=>{ setOpen(false); },[pathname]);
  useEffect(()=>{
    const fn=(e:KeyboardEvent)=>{ if(e.key==="Escape") setOpen(false); };
    window.addEventListener("keydown",fn); return ()=>window.removeEventListener("keydown",fn);
  },[]);
  if (pathname.startsWith("/admin") || pathname.startsWith("/demo")) return <>{children}</>;
  const wa = s?.whatsapp_number;
  return <div className="min-h-screen flex flex-col bg-[#f8fafc]">
    <div className="bg-[#071633] text-white text-xs"><div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap gap-x-5 gap-y-1 items-center justify-between"><span className="hidden sm:flex items-center gap-1.5"><ShieldCheck size={13} className="text-sky-400"/> Trusted by dental clinics across India</span><span className="flex gap-4">{s?.phone ? <a className="flex items-center gap-1 hover:text-sky-300" href={`tel:${s.phone}`}><Phone size={12}/>{s.phone}</a> : loading ? <span className="h-3 w-28 animate-pulse rounded bg-white/20"/> : null}{s?.email && <a className="hidden md:flex items-center gap-1 hover:text-sky-300" href={`mailto:${s.email}`}><Mail size={12}/>{s.email}</a>}</span></div></div>
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 h-[72px] flex items-center justify-between gap-4">
        <Logo settings={s} loading={loading}/>
        <nav className="hidden lg:flex items-center gap-1">{NAV.map(n=><Link key={n.href} href={n.href} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${pathname===n.href?"bg-[#0b1e3d] text-white":"text-slate-600 hover:bg-slate-100 hover:text-[#0b1e3d]"}`}>{n.label}</Link>)}</nav>
        <div className="flex items-center gap-2">
          {wa && <a href={waLink(wa,"Hello Dental Web Studio, I would like a free consultation for my dental clinic website.")} target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white text-sm font-bold px-4 py-2.5 rounded-full shadow-lg shadow-green-500/25 transition">WhatsApp Us</a>}
          <Link href="/contact" className="hidden lg:inline-flex items-center gap-1.5 bg-[#0b1e3d] text-white text-sm font-bold px-4 py-2.5 rounded-full hover:bg-sky-700 transition">Free Consultation <ArrowRight size={15}/></Link>
          <button aria-label="Open menu" onClick={()=>setOpen(true)} className="lg:hidden w-11 h-11 grid place-items-center rounded-xl border border-slate-200 bg-white"><Menu size={22}/></button>
        </div>
      </div>
    </header>
    {open && <div className="fixed inset-0 z-[80] lg:hidden"><div className="absolute inset-0 bg-[#071633]/60 backdrop-blur-sm" onClick={()=>setOpen(false)}/><div className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-white shadow-2xl p-6 flex flex-col"><div className="flex items-center justify-between"><Logo settings={s} loading={loading}/><button aria-label="Close menu" onClick={()=>setOpen(false)} className="w-10 h-10 grid place-items-center rounded-xl bg-slate-100"><X size={20}/></button></div><nav className="mt-8 flex flex-col gap-1">{NAV.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)} className={`px-4 py-3.5 rounded-2xl font-bold ${pathname===n.href?"bg-[#0b1e3d] text-white":"bg-slate-50 text-slate-700"}`}>{n.label}</Link>)}</nav>{wa && <a href={waLink(wa)} target="_blank" rel="noreferrer" className="mt-auto bg-[#22c55e] text-white text-center font-bold py-3.5 rounded-2xl">Chat on WhatsApp</a>}<p className="text-xs text-slate-400 text-center mt-3">{s?.working_hours}</p></div></div>}
    <main className="flex-1">{children}</main>
    <footer className="bg-[#071633] text-slate-300 mt-0">
      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div><Logo settings={s} dark loading={loading}/><p className="text-sm leading-relaxed mt-4 text-slate-400">{s?.footer_description}</p></div>
        <div><h4 className="text-white font-bold mb-4">Explore</h4><ul className="space-y-2.5 text-sm">{NAV.map(n=><li key={n.href}><Link className="hover:text-sky-400" href={n.href}>{n.label}</Link></li>)}<li><Link className="hover:text-sky-400" href="/portfolio">Live Demos</Link></li></ul></div>
        <div><h4 className="text-white font-bold mb-4">Services</h4><ul className="space-y-2.5 text-sm text-slate-400"><li>Clinic Website Development</li><li>WhatsApp Booking Integration</li><li>Google Maps & Local SEO</li><li>Doctor Profiles & Gallery</li><li>Redesign & Maintenance</li></ul></div>
        <div><h4 className="text-white font-bold mb-4">Contact</h4><ul className="space-y-3 text-sm">{s?.phone && <li className="flex gap-2"><Phone size={16} className="text-sky-400 shrink-0"/>{s.phone}</li>}{s?.email && <li className="flex gap-2"><Mail size={16} className="text-sky-400 shrink-0"/>{s.email}</li>}{s?.address && <li className="flex gap-2"><MapPin size={16} className="text-sky-400 shrink-0"/>{s.address}</li>}{s?.working_hours && <li className="flex gap-2"><Clock size={16} className="text-sky-400 shrink-0"/>{s.working_hours}</li>}</ul><div className="flex gap-2 mt-5">{[["Instagram",s?.instagram_url],["LinkedIn",s?.linkedin_url],["Facebook",s?.facebook_url]].map(([l,u])=>u && <a key={l} href={u} target="_blank" rel="noreferrer" className="text-xs font-bold bg-white/10 hover:bg-sky-600 px-3 py-2 rounded-full">{l}</a>)}</div></div>
      </div>
      <div className="border-t border-white/10"><div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-slate-500"><span>© {new Date().getFullYear()} {s?.agency_name}. {s?.tagline}</span><span>Premium websites for dental clinics · Made with care in India</span></div></div>
    </footer>
    {wa && <a href={waLink(wa,"Hello, I am interested in getting a website for my dental clinic. Please share details.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-[70] group">
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25"/>
      <span className="relative w-14 h-14 rounded-full bg-[#22c55e] shadow-2xl shadow-green-600/40 grid place-items-center text-white group-hover:scale-110 transition"><svg viewBox="0 0 24 24" className="w-7 h-7 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg></span>
      <span className="hidden md:block absolute right-[70px] top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0b1e3d] text-white text-xs font-bold px-3 py-2 rounded-full opacity-0 group-hover:opacity-100 transition">Chat with us</span>
    </a>}
  </div>;
}
export function SectionHead({ eyebrow, title, sub, center=true }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return <div className={`${center?"text-center mx-auto":""} max-w-2xl mb-10`}><span className="inline-block text-[11px] font-black tracking-[0.2em] uppercase text-sky-600 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full">{eyebrow}</span><h2 className="text-3xl md:text-[40px] font-extrabold tracking-tight text-[#0b1e3d] leading-[1.08] mt-4">{title}</h2>{sub && <p className="text-slate-500 leading-relaxed mt-3">{sub}</p>}</div>;
}
export function SkeletonCards({ n=3 }: { n?: number }) { return <div className="grid md:grid-cols-3 gap-6">{Array.from({length:n}).map((_,i)=><div key={i} className="bg-white rounded-3xl border border-slate-200 p-5 animate-pulse"><div className="h-44 bg-slate-200 rounded-2xl"/><div className="h-5 bg-slate-200 rounded mt-5 w-2/3"/><div className="h-4 bg-slate-100 rounded mt-3"/><div className="h-4 bg-slate-100 rounded mt-2 w-4/5"/></div>)}</div>; }
