"use client";
import { usePublic } from "@/lib/usePublic";
import { SectionHead, SkeletonCards } from "@/components/Site";
import { DemoCard } from "@/components/Cards";
export default function Portfolio(){
  const {data,loading}=usePublic(); const wa=data?.settings?.whatsapp_number||"917708092666";
  return <div>
    <section className="bg-[#071633] text-white"><div className="max-w-7xl mx-auto px-4 py-16"><span className="text-[11px] font-black tracking-[0.2em] uppercase text-sky-300 bg-white/10 px-3 py-1.5 rounded-full">Portfolio / Demos</span><h1 className="text-4xl md:text-5xl font-black tracking-tight mt-5">Three clinics. Three personalities.<br className="hidden md:block"/> One standard: premium.</h1><p className="text-slate-300 mt-3 max-w-2xl leading-relaxed">Open each live demo on desktop and mobile, explore it like a patient would — then tell us which direction feels like your clinic.</p></div></section>
    <section className="max-w-7xl mx-auto px-4 py-14">
      {loading ? <SkeletonCards/> : (data?.demos?.length ? <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{data.demos.map((d:any,i:number)=><DemoCard key={d.id} demo={d} wa={wa} index={i}/>)}</div> : <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center text-slate-500 font-semibold">Demos are being updated — please check back shortly or WhatsApp us for previews.</div>)}
      <div className="mt-12 bg-gradient-to-br from-[#0b1e3d] to-sky-800 rounded-[28px] p-8 md:p-10 text-white flex flex-col md:flex-row md:items-center gap-6 justify-between"><div><h2 className="text-2xl font-extrabold">Like one of these? We'll make it unmistakably yours.</h2><p className="text-slate-300 text-sm mt-1.5">Your name, your doctors, your treatments, your colours — launched in 7–14 days.</p></div><a href="/#enquire" className="shrink-0 bg-green-500 hover:bg-green-600 font-extrabold px-6 py-3.5 rounded-2xl text-center">Request a Similar Website</a></div>
    </section>
  </div>;
}
