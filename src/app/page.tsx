"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, Smartphone, Zap, HeartHandshake, Search, PenTool, Code2, Rocket, Star, ChevronDown, MessageCircle } from "lucide-react";
import { usePublic } from "@/lib/usePublic";
import { SectionHead, SkeletonCards } from "@/components/Site";
import { DemoCard, TestimonialCard, ServiceIcon } from "@/components/Cards";
import CustomPricing from "@/components/CustomPricing";
import EnquiryForm from "@/components/EnquiryForm";
import { waLink } from "@/lib/whatsapp";
import { useState } from "react";

const fade = { initial:{opacity:0,y:24}, whileInView:{opacity:1,y:0}, viewport:{once:true,margin:"-60px"}, transition:{duration:0.55} };
const PROCESS = [[Search,"01 · Discover","We learn about your clinic, treatments, doctors and the patients you want to attract."],[PenTool,"02 · Design","You review a premium design crafted around your clinic's personality and colours."],[Code2,"03 · Build","We develop a fast, mobile-first website with WhatsApp booking and Google Maps."],[Rocket,"04 · Launch & Grow","We launch, set up SEO basics and support you as enquiries start coming in."]];
const FAQS = [["How long does it take to build my clinic website?","Most websites are ready in 7–14 days once we have your clinic details, photos and logo. Premium multi-branch sites may take 2–3 weeks."],["Do I need to provide content and photos?","We guide you with a simple checklist. We can polish your existing content, and advise on clinic photos that build patient trust."],["How does WhatsApp booking work?","Patients tap a button and WhatsApp opens with their enquiry pre-filled. Your front desk receives it instantly — no complicated software needed."],["Can I update the website myself later?","Yes. We hand over everything with a short training, and our maintenance plans cover updates if you'd rather we handle them."],["Will my website work on mobile phones?","Absolutely — every design is mobile-first, tested on real phones, tablets and desktops so it looks perfect everywhere."],["What if I already have a website?","Choose our redesign service. We rebuild your site into a modern, fast, patient-converting experience while keeping your domain and content."]];

export default function Home() {
  const { data, loading } = usePublic();
  const s = data?.settings || {}; const wa = s.whatsapp_number || "917708092666";
  const [faq, setFaq] = useState(0);
  return <div>
    {/* HERO */}
    <section className="relative overflow-hidden bg-[#071633]">
      <div className="absolute inset-0 opacity-[0.16]"><img src="https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="" className="w-full h-full object-cover"/></div>
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] bg-sky-500/25 rounded-full blur-3xl"/><div className="absolute bottom-0 left-1/4 w-72 h-72 bg-cyan-400/15 rounded-full blur-3xl"/>
      <div className="relative max-w-7xl mx-auto px-4 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-sky-200 text-xs font-bold px-3.5 py-2 rounded-full"><span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/> Accepting new dental clinic projects</span>
          <h1 className="text-white text-[38px] leading-[1.05] sm:text-5xl lg:text-[56px] font-black tracking-tight mt-6">{s.hero_heading || "Your Dental Practice Deserves a Better Online Presence."}</h1>
          <p className="text-slate-300 text-base lg:text-lg leading-relaxed mt-5 max-w-xl">{s.hero_description}</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link href="/portfolio" className="inline-flex justify-center items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white font-extrabold px-7 py-4 rounded-2xl shadow-xl shadow-sky-500/30 transition">Explore Our Work <ArrowRight size={18}/></Link>
            <a href={waLink(wa,"Hello Dental Web Studio, I would like a free consultation for my dental clinic website.")} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-white text-[#0b1e3d] font-extrabold px-7 py-4 rounded-2xl hover:bg-slate-100 transition"><MessageCircle size={18} className="text-green-600"/> Get a Free Consultation</a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-slate-300">{["Mobile-first design","WhatsApp booking built-in","Delivered in 7–14 days"].map(x=><span key={x} className="flex items-center gap-1.5"><Check size={16} className="text-green-400"/>{x}</span>)}</div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.8,delay:0.15}} className="relative hidden md:block">
          <div className="floaty bg-white rounded-[26px] shadow-2xl overflow-hidden border border-white/40 rotate-1">
            <div className="flex items-center gap-1.5 bg-slate-100 px-4 py-2.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400"/><span className="w-2.5 h-2.5 rounded-full bg-amber-400"/><span className="w-2.5 h-2.5 rounded-full bg-green-400"/><span className="ml-2 text-[11px] text-slate-400 font-semibold bg-white px-3 py-1 rounded-full">pearldentalstudio.in</span></div>
            <img src="https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Dental clinic website preview" className="w-full h-52 object-cover"/>
            <div className="p-5"><div className="font-extrabold text-[#0b1e3d]">Pearl Dental Studio</div><p className="text-xs text-slate-400 mt-0.5">Implants · Cosmetic Dentistry · Bengaluru</p><div className="flex gap-2 mt-4"><span className="flex-1 text-center bg-[#0b1e3d] text-white text-xs font-bold py-2.5 rounded-xl">Book Appointment</span><span className="flex-1 text-center bg-green-500 text-white text-xs font-bold py-2.5 rounded-xl">WhatsApp Us</span></div></div>
          </div>
          <div className="absolute -bottom-8 -left-6 w-32 bg-white rounded-[18px] shadow-2xl border border-slate-100 p-2 -rotate-3"><img src="https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="" className="rounded-xl h-24 w-full object-cover"/><div className="h-2 bg-slate-200 rounded mt-2"/><div className="h-2 bg-slate-100 rounded mt-1 w-2/3"/><div className="bg-green-500 text-white text-[9px] font-bold text-center py-1.5 rounded-lg mt-2">Book on WhatsApp</div></div>
          <div className="absolute -top-5 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2.5"><span className="flex text-amber-400">{Array.from({length:5}).map((_,i)=><Star key={i} size={13} fill="currentColor"/>)}</span><span className="text-xs font-extrabold text-[#0b1e3d]">Loved by clinics<br/><span className="text-slate-400 font-semibold">Premium · Fast · Trusted</span></span></div>
        </motion.div>
      </div>
    </section>

    {/* TRUST */}
    <section className="max-w-7xl mx-auto px-4 -mt-2 py-14">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[[ShieldCheck,"Built only for dentists","Every layout is designed around how dental patients search, compare and book."],[Smartphone,"Mobile-first, always","Flawless on phones, tablets and desktops — tested at every screen size."],[Zap,"Fast & SEO-ready","Lightning load times with local SEO structure so nearby patients find you."],[HeartHandshake,"Direct WhatsApp support","Talk to us like a friend on WhatsApp. No tickets, no waiting on hold."]].map(([Icon,t,d]:any,i:number)=>(<motion.div key={t} {...fade} transition={{duration:0.5,delay:i*0.07}} className="bg-white rounded-3xl border border-slate-200 p-6"><span className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 grid place-items-center"><Icon size={22}/></span><h3 className="font-extrabold text-[#0b1e3d] mt-4">{t}</h3><p className="text-sm text-slate-500 leading-relaxed mt-1.5">{d}</p></motion.div>))}
      </div>
    </section>

    {/* SERVICES */}
    <section className="bg-white border-y border-slate-200/70"><div className="max-w-7xl mx-auto px-4 py-16">
      <SectionHead eyebrow="What we do" title="Everything your clinic needs to grow online" sub="One specialist studio for your complete online presence — design, booking, maps and ongoing care."/>
      {loading ? <SkeletonCards n={6}/> : <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{(data?.services||[]).slice(0,8).map((sv:any,i:number)=>(<motion.div key={sv.id} {...fade} transition={{duration:0.5,delay:(i%4)*0.06}} className="group bg-[#f8fafc] hover:bg-[#0b1e3d] rounded-3xl border border-slate-200 p-6 transition-colors duration-300"><span className="w-12 h-12 rounded-2xl bg-white text-sky-600 grid place-items-center shadow-sm group-hover:bg-sky-500 group-hover:text-white transition"><ServiceIcon name={sv.icon}/></span><h3 className="font-extrabold text-[#0b1e3d] group-hover:text-white mt-4 transition">{sv.title}</h3><p className="text-sm text-slate-500 group-hover:text-slate-300 leading-relaxed mt-1.5 transition">{sv.description}</p></motion.div>))}</div>}
      <div className="text-center mt-9"><Link href="/services" className="inline-flex items-center gap-2 font-extrabold text-sky-700 hover:gap-3 transition-all">View all services <ArrowRight size={17}/></Link></div>
    </div></section>

    {/* DEMOS */}
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHead eyebrow="Featured work" title="Explore our dental website demos" sub="Three distinct design directions — premium, friendly and contemporary. Open a live demo, then imagine it with your clinic's name."/>
      {loading ? <SkeletonCards/> : <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{(data?.demos||[]).map((d:any,i:number)=><DemoCard key={d.id} demo={d} wa={wa} index={i}/>)}</div>}
      <div className="text-center mt-9"><Link href="/portfolio" className="inline-flex items-center gap-2 bg-[#0b1e3d] text-white font-bold px-6 py-3.5 rounded-2xl hover:bg-sky-700 transition">View Full Portfolio <ArrowRight size={17}/></Link></div>
    </section>

    {/* WHY + PROCESS */}
    <section className="bg-[#071633] text-white"><div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12">
      <div><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 px-3 py-1.5 rounded-full">Why choose us</span><h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4 leading-tight">A website is not a brochure.<br/>It's your 24×7 front desk.</h2><p className="text-slate-300 leading-relaxed mt-4">Patients judge your clinic before they ever call. We build websites that answer their questions, showcase your expertise and make booking effortless — on WhatsApp, in one tap.</p><ul className="space-y-3 mt-6 text-[15px]">{["Designed exclusively for dental clinics — never generic templates","Enquiries land directly on your WhatsApp, instantly","Transparent custom quotations, no hidden charges","We handle design, build, launch & support end-to-end"].map(x=><li key={x} className="flex gap-2.5"><Check className="text-green-400 shrink-0 mt-0.5" size={19}/>{x}</li>)}</ul></div>
      <div className="space-y-3">{PROCESS.map(([Icon,t,d]:any,i:number)=>(<motion.div key={t} {...fade} transition={{duration:0.5,delay:i*0.07}} className="flex gap-4 bg-white/[0.06] border border-white/10 rounded-3xl p-5"><span className="w-12 h-12 shrink-0 rounded-2xl bg-sky-500/20 text-sky-300 grid place-items-center"><Icon size={21}/></span><div><h3 className="font-extrabold">{t}</h3><p className="text-sm text-slate-300 leading-relaxed mt-1">{d}</p></div></motion.div>))}</div>
    </div></section>

    {/* CUSTOM PRICING */}
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHead eyebrow="Pricing" title="Custom Pricing Based on Your Requirements" sub="No fixed prices and no predefined packages — your quotation is built around your clinic's exact needs."/>
      <CustomPricing settings={s} wa={wa}/>
    </section>

    {/* TESTIMONIALS */}
    {!!data?.testimonials?.length && <section className="bg-white border-y border-slate-200/70"><div className="max-w-7xl mx-auto px-4 py-16"><SectionHead eyebrow="Kind words" title="Doctors who trusted us with their online presence"/><div className="grid md:grid-cols-3 gap-6">{data.testimonials.map((t:any)=><TestimonialCard key={t.id} t={t}/>)}</div></div></section>}

    {/* ENQUIRY */}
    <section id="enquire" className="max-w-7xl mx-auto px-4 py-16"><div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 items-start">
      <div className="lg:sticky lg:top-28"><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-600 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full">Start your project</span><h2 className="text-3xl md:text-[40px] font-extrabold tracking-tight text-[#0b1e3d] leading-[1.08] mt-4">Let's Build Your Clinic's Online Presence.</h2><p className="text-slate-500 leading-relaxed mt-3">Interested in getting a professional website for your dental clinic? Tell us a little about your practice. We'll get in touch with you.</p><div className="space-y-3 mt-7">{["Free consultation — no obligation","Reply within a few working hours","Your details open directly in WhatsApp"].map(x=><p key={x} className="flex gap-2 text-[15px] font-semibold text-slate-600"><Check className="text-green-500 shrink-0" size={19}/>{x}</p>)}</div></div>
      <EnquiryForm wa={wa}/>
    </div></section>

    {/* FAQ */}
    <section className="bg-white border-y border-slate-200/70"><div className="max-w-3xl mx-auto px-4 py-16"><SectionHead eyebrow="FAQ" title="Questions, answered"/>
      <div className="space-y-3">{FAQS.map(([q,a],i)=>(<div key={q} className="border border-slate-200 rounded-2xl overflow-hidden"><button onClick={()=>setFaq(faq===i?-1:i)} className="w-full flex justify-between items-center gap-3 text-left font-bold text-[#0b1e3d] px-5 py-4 bg-[#f8fafc]">{q}<ChevronDown size={18} className={`shrink-0 transition ${faq===i?"rotate-180":""}`}/></button>{faq===i && <p className="px-5 py-4 text-sm text-slate-500 leading-relaxed">{a}</p>}</div>))}</div>
    </div></section>

    {/* FINAL CTA */}
    <section className="max-w-7xl mx-auto px-4 py-16"><div className="relative overflow-hidden bg-gradient-to-br from-[#0b1e3d] to-sky-800 rounded-[32px] px-6 py-14 md:p-14 text-center text-white"><div className="absolute -top-20 right-0 w-72 h-72 bg-sky-400/25 rounded-full blur-3xl"/><h2 className="relative text-3xl md:text-4xl font-black tracking-tight">Ready to welcome more patients?</h2><p className="relative text-slate-200 mt-3 max-w-xl mx-auto">Message us on WhatsApp for a free consultation. We'll understand your clinic and suggest the right scope — honestly.</p><a href={waLink(wa,"Hello, I am interested in getting a website for my dental clinic. Please share your website development packages and details.")} target="_blank" rel="noreferrer" className="relative inline-flex mt-8 bg-[#22c55e] hover:bg-[#16a34a] font-extrabold px-8 py-4 rounded-2xl shadow-2xl shadow-green-900/30 transition items-center gap-2"><MessageCircle size={19}/> Start on WhatsApp — It's Free</a></div></section>
  </div>;
}
