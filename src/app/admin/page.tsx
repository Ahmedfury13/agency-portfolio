"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Briefcase, Layers, IndianRupee, Inbox, Star, Settings, LogOut, Plus, Pencil, Trash2, Search, Phone, X, Loader2, CheckCircle2, Upload, Eye, Menu } from "lucide-react";

const TABS = [
  { id:"dashboard", label:"Dashboard", icon:LayoutDashboard },
  { id:"portfolio", label:"Manage Portfolio", icon:Briefcase },
  { id:"services", label:"Manage Services", icon:Layers },
  { id:"pricing", label:"Manage Pricing", icon:IndianRupee },
  { id:"enquiries", label:"Manage Enquiries", icon:Inbox },
  { id:"testimonials", label:"Manage Testimonials", icon:Star },
  { id:"settings", label:"Website Settings", icon:Settings },
];
const STATUSES = ["New","Contacted","Follow-up","Converted","Closed"];
const inp = "w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10";
const lbl = "block text-[11px] font-extrabold uppercase tracking-wide text-slate-500 mb-1.5";

function Toast({ msg }: { msg: string }) { return msg ? <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] bg-[#0b1e3d] text-white text-sm font-bold px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2"><CheckCircle2 size={17} className="text-green-400"/>{msg}</div> : null; }

export default function AdminPage(){
  const router = useRouter();
  const [user,setUser]=useState<any>(null); const [checking,setChecking]=useState(true);
  const [tab,setTab]=useState("dashboard"); const [sideOpen,setSideOpen]=useState(false);
  const [toast,setToast]=useState("");
  const showToast=(m:string)=>{ setToast(m); setTimeout(()=>setToast(""),3200); };

  useEffect(()=>{ fetch("/api/auth/me").then(r=>r.json()).then(d=>{ if(!d.user){ router.replace("/admin/login"); } else setUser(d.user); }).catch(()=>router.replace("/admin/login")).finally(()=>setChecking(false)); },[router]);
  async function logout(){ await fetch("/api/auth/logout",{method:"POST"}); router.replace("/admin/login"); }

  if (checking) return <div className="min-h-screen grid place-items-center bg-slate-50"><Loader2 className="animate-spin text-sky-600" size={32}/></div>;
  if (!user) return null;
  return <div className="min-h-screen bg-[#f1f5f9] flex">
    {/* Sidebar */}
    <div className={`fixed lg:static z-50 inset-y-0 left-0 w-72 bg-[#071633] text-white flex flex-col transition-transform ${sideOpen?"translate-x-0":"-translate-x-full lg:translate-x-0"}`}>
      <div className="p-5 flex items-center justify-between"><div className="flex items-center gap-2.5"><div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 grid place-items-center font-black">✦</div><div className="leading-none"><div className="font-extrabold">Dental Web Studio</div><div className="text-[10px] tracking-[0.18em] uppercase text-sky-400 font-bold mt-1">Admin Panel</div></div></div><button className="lg:hidden" onClick={()=>setSideOpen(false)}><X/></button></div>
      <nav className="px-3 space-y-1 flex-1">{TABS.map(t=>{const Icon=t.icon; return <button key={t.id} onClick={()=>{setTab(t.id); setSideOpen(false);}} className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition ${tab===t.id?"bg-sky-600 text-white shadow-lg shadow-sky-900/40":"text-slate-300 hover:bg-white/10"}`}><Icon size={18}/>{t.label}</button>;})}</nav>
      <div className="p-4 border-t border-white/10"><p className="text-xs text-slate-400 px-2 mb-2 truncate">{user.email} · <span className="text-sky-400 font-bold">{user.role}</span></p><button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-red-300 hover:bg-red-500/10"><LogOut size={18}/> Logout</button><a href="/" target="_blank" className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-slate-300 hover:bg-white/10"><Eye size={18}/> View Public Website</a></div>
    </div>
    {sideOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={()=>setSideOpen(false)}/>}
    <main className="flex-1 min-w-0">
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200 px-4 md:px-7 h-16 flex items-center gap-3"><button className="lg:hidden w-10 h-10 grid place-items-center rounded-xl border border-slate-200" onClick={()=>setSideOpen(true)}><Menu size={20}/></button><h1 className="font-extrabold text-[#0b1e3d] text-lg">{TABS.find(t=>t.id===tab)?.label}</h1><span className="ml-auto hidden sm:inline text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-full">● Live — changes reflect instantly</span></div>
      <div className="p-4 md:p-7 max-w-[1200px] mx-auto">
        {tab==="dashboard" && <Dashboard go={setTab} toast={showToast}/>}
        {tab==="portfolio" && <Crud resource="portfolio" toast={showToast} title="Portfolio Demos" fields={[
          {k:"title",label:"Demo Title"},{k:"slug",label:"Slug (pearl / smilecraft / aurora)"},{k:"description",label:"Description",type:"textarea"},{k:"previewImage",label:"Preview Image URL",type:"image"},{k:"liveUrl",label:"Live Demo URL (blank = preview only)"},{k:"designCategory",label:"Design Category"},{k:"palette",label:"Palette (e.g. White • Navy • Turquoise)"},{k:"displayOrder",label:"Display Order",type:"number"},{k:"isFeatured",label:"Featured",type:"checkbox"},{k:"isActive",label:"Active (visible publicly)",type:"checkbox"},
        ]} defaults={{title:"",slug:"",description:"",previewImage:"",liveUrl:"",designCategory:"Premium",palette:"",displayOrder:1,isFeatured:false,isActive:true}}/>}
        {tab==="services" && <Crud resource="services" toast={showToast} title="Services" fields={[
          {k:"title",label:"Service Title"},{k:"description",label:"Description",type:"textarea"},{k:"icon",label:"Icon",type:"select",options:["Globe","Smartphone","MessageCircle","MapPin","Stethoscope","Image","ShieldCheck","Sparkles"]},{k:"displayOrder",label:"Display Order",type:"number"},{k:"isActive",label:"Active",type:"checkbox"},
        ]} defaults={{title:"",description:"",icon:"Globe",displayOrder:1,isActive:true}}/>}
        {tab==="pricing" && <PricingPanel toast={showToast}/>}
        {tab==="enquiries" && <Enquiries toast={showToast}/>}
        {tab==="testimonials" && <Crud resource="testimonials" toast={showToast} title="Testimonials" fields={[
          {k:"clientName",label:"Client / Doctor Name"},{k:"clinicName",label:"Clinic Name"},{k:"testimonial",label:"Testimonial",type:"textarea"},{k:"profileImage",label:"Profile Photo URL",type:"image"},{k:"rating",label:"Rating (1–5)",type:"number"},{k:"isActive",label:"Active",type:"checkbox"},
        ]} defaults={{clientName:"",clinicName:"",testimonial:"",profileImage:"",rating:5,isActive:true}}/>}
        {tab==="settings" && <SettingsPanel toast={showToast}/>}
      </div>
    </main>
    <Toast msg={toast}/>
  </div>;
}

function Dashboard({ go, toast }: { go:(t:string)=>void; toast:(m:string)=>void }){
  const [d,setD]=useState<any>(null);
  useEffect(()=>{ fetch("/api/admin/stats").then(r=>r.json()).then(setD); },[]);
  if(!d) return <Loader2 className="animate-spin text-sky-600"/>;
  const cards=[[ "Total Website Demos", d.stats.demos, "bg-sky-500"],["Total Enquiries", d.stats.enquiries, "bg-[#0b1e3d]"],["New Enquiries", d.stats.newEnquiries, "bg-amber-500"],["Contacted", d.stats.contacted, "bg-violet-500"],["Converted / Completed", d.stats.completed, "bg-green-500"]];
  return <div>
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">{cards.map(([l,v,c]:any)=>(<div key={l} className="bg-white rounded-3xl border border-slate-200 p-5"><div className={`w-2.5 h-2.5 rounded-full ${c} mb-3`}/><div className="text-3xl font-black text-[#0b1e3d]">{v}</div><div className="text-xs font-bold text-slate-400 mt-1">{l}</div></div>))}</div>
    <div className="grid lg:grid-cols-2 gap-5 mt-5">
      <div className="bg-white rounded-3xl border border-slate-200 p-6"><h3 className="font-extrabold text-[#0b1e3d] mb-4">Recent Enquiries</h3>{d.recent.length? d.recent.map((e:any)=>(<button key={e.id} onClick={()=>go("enquiries")} className="w-full flex justify-between gap-3 py-3 border-b border-slate-100 last:border-0 text-left"><span><span className="block font-bold text-sm text-[#0b1e3d]">{e.doctorName} · {e.clinicName}</span><span className="text-xs text-slate-400">{e.requirement} · {new Date(e.createdAt).toLocaleDateString()}</span></span><StatusPill s={e.status}/></button>)) : <p className="text-sm text-slate-400">No enquiries yet. Share your website to start receiving them!</p>}</div>
      <div className="bg-white rounded-3xl border border-slate-200 p-6"><h3 className="font-extrabold text-[#0b1e3d] mb-4">Latest Portfolio Updates</h3>{d.latestDemos.map((x:any)=>(<div key={x.id} className="flex items-center gap-3 py-2.5 border-b border-slate-100 last:border-0">{x.previewImage && <img src={x.previewImage} alt="" className="w-14 h-10 rounded-lg object-cover"/>}<span className="flex-1"><span className="block font-bold text-sm text-[#0b1e3d]">{x.title}</span><span className="text-xs text-slate-400">{x.designCategory} · {x.isActive?"Live":"Hidden"}</span></span></div>))}
        <h3 className="font-extrabold text-[#0b1e3d] mt-6 mb-3">Quick Actions</h3><div className="grid grid-cols-2 gap-2">{[["＋ New Demo","portfolio"],["✎ Custom Pricing","pricing"],["📥 View Enquiries","enquiries"],["⚙ Website Settings","settings"]].map(([l,t])=>(<button key={t} onClick={()=>go(t)} className="bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-xl text-sm font-bold py-3">{l}</button>))}</div>
      </div>
    </div>
  </div>;
}
function StatusPill({s}:{s:string}){ const map:Record<string,string>={New:"bg-amber-100 text-amber-700",Contacted:"bg-violet-100 text-violet-700","Follow-up":"bg-sky-100 text-sky-700",Converted:"bg-green-100 text-green-700",Closed:"bg-slate-200 text-slate-600"}; return <span className={`shrink-0 text-[11px] font-extrabold px-2.5 py-1 rounded-full h-fit ${map[s]||map.New}`}>{s}</span>; }

type Field={k:string;label:string;type?:string;options?:string[]};
function Crud({ resource, fields, defaults, title, toast }: { resource:string; fields:Field[]; defaults:any; title:string; toast:(m:string)=>void }){
  const [items,setItems]=useState<any[]>([]); const [loading,setLoading]=useState(true); const [editing,setEditing]=useState<any>(undefined); const [form,setForm]=useState<any>(defaults); const [uploading,setUploading]=useState("");
  const load=useCallback(()=>{ setLoading(true); fetch(`/api/admin/${resource}`).then(r=>r.json()).then(d=>setItems(d.items||[])).finally(()=>setLoading(false)); },[resource]);
  useEffect(()=>{ load(); },[load]);
  function openNew(){ setEditing(null); setForm({...defaults}); }
  function openEdit(it:any){ setEditing(it); const f={...it}; if(Array.isArray(f.features)) f.features=f.features.join("\n"); setForm(f); }
  async function save(){ const body={...form}; if(body.displayOrder!==undefined) body.displayOrder=Number(body.displayOrder)||0; if(body.rating!==undefined) body.rating=Number(body.rating)||5;
    const r= await fetch(`/api/admin/${resource}`,{method: editing?"PATCH":"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(editing?{...body,id:editing.id}:body)}); const d=await r.json(); if(!r.ok){ toast(d.error||"Save failed"); return; } toast(editing?"Updated successfully ✓":"Created successfully ✓"); setEditing(undefined); load(); }
  async function del(id:number, name:string){ if(!confirm(`Delete "${name}"? This cannot be undone.`)) return; await fetch(`/api/admin/${resource}?id=${id}`,{method:"DELETE"}); toast("Deleted ✓"); load(); }
  async function upload(file:File, k:string){
    setUploading(k);
    const fd=new FormData();
    fd.append("file",file);
    fd.append("resource",resource);
    try{
      const r=await fetch("/api/upload",{method:"POST",body:fd});
      const d=await r.json();
      if(!r.ok) toast(d.error||"Upload failed — check image storage configuration.");
      else setForm((p:any)=>({...p,[k]:d.url}));
    }catch{
      toast("Upload failed — check your connection and image storage configuration.");
    }finally{
      setUploading("");
    }
  }
  const nameOf=(it:any)=> it.title||it.packageName||it.clientName||"item";
  return <div>
    <div className="flex flex-wrap gap-3 items-center justify-between mb-5"><p className="text-sm text-slate-500 font-semibold">{items.length} {title.toLowerCase()} · edits go live on the public website instantly.</p><button onClick={openNew} className="inline-flex items-center gap-2 bg-[#0b1e3d] text-white text-sm font-bold px-4 py-2.5 rounded-xl"><Plus size={16}/> Add New</button></div>
    {loading ? <Loader2 className="animate-spin text-sky-600"/> : <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm min-w-[640px]"><thead><tr className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-400"><th className="px-5 py-3.5">Item</th><th className="px-5 py-3.5">Details</th><th className="px-5 py-3.5">Order</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Actions</th></tr></thead><tbody>{items.map(it=>(<tr key={it.id} className="border-t border-slate-100 hover:bg-slate-50/60"><td className="px-5 py-3.5"><div className="flex items-center gap-3">{(it.previewImage||it.profileImage) && <img src={it.previewImage||it.profileImage} alt="" className="w-12 h-9 rounded-lg object-cover bg-slate-100"/>}<span className="font-bold text-[#0b1e3d]">{nameOf(it)}</span></div></td><td className="px-5 py-3.5 text-slate-500 max-w-[260px]"><span className="line-clamp-2">{it.description||it.testimonial||it.packageName||""}</span>{it.price && <span className="font-extrabold text-[#0b1e3d]">{it.price}</span>}</td><td className="px-5 py-3.5 font-bold text-slate-500">{it.displayOrder ?? "—"}</td><td className="px-5 py-3.5"><span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${it.isActive?"bg-green-100 text-green-700":"bg-slate-200 text-slate-500"}`}>{it.isActive?"Active":"Hidden"}</span>{it.isFeatured && <span className="ml-1 text-[11px] font-extrabold px-2 py-1 rounded-full bg-amber-100 text-amber-700">Featured</span>}{it.isPopular && <span className="ml-1 text-[11px] font-extrabold px-2 py-1 rounded-full bg-sky-100 text-sky-700">Popular</span>}</td><td className="px-5 py-3.5"><div className="flex justify-end gap-1.5"><button onClick={()=>openEdit(it)} className="w-9 h-9 grid place-items-center rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100" title="Edit"><Pencil size={15}/></button><button onClick={()=>del(it.id,nameOf(it))} className="w-9 h-9 grid place-items-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100" title="Delete"><Trash2 size={15}/></button></div></td></tr>))}{!items.length && <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400 font-semibold">Nothing here yet — click "Add New".</td></tr>}</tbody></table></div></div>}
    {/* Editor */}
    <Editor open={editing!==undefined} title={`${editing?"Edit":"Add"} — ${title}`} onClose={()=>setEditing(undefined)} onSave={save}>
      {fields.map(f=>(
        <div key={f.k} className={f.type==="textarea"||f.type==="features"?"sm:col-span-2":""}>
          <label className={lbl}>{f.label}</label>
          {f.type==="checkbox" ? <label className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 cursor-pointer"><input type="checkbox" checked={!!form[f.k]} onChange={e=>setForm((p:any)=>({...p,[f.k]:e.target.checked}))} className="w-4 h-4 accent-sky-600"/><span className="text-sm font-semibold">{form[f.k]?"Yes":"No"}</span></label>
          : f.type==="select" ? <select className={inp} value={form[f.k]||""} onChange={e=>setForm((p:any)=>({...p,[f.k]:e.target.value}))}>{f.options?.map(o=><option key={o}>{o}</option>)}</select>
          : f.type==="textarea"||f.type==="features" ? <textarea className={`${inp} min-h-[96px]`} value={form[f.k]||""} onChange={e=>setForm((p:any)=>({...p,[f.k]:e.target.value}))}/>
          : f.type==="image" ? <div><div className="flex gap-2"><input className={inp} value={form[f.k]||""} onChange={e=>setForm((p:any)=>({...p,[f.k]:e.target.value}))} placeholder="https://… or upload →"/><label className="shrink-0 inline-flex items-center gap-1.5 bg-sky-600 text-white text-xs font-bold px-3 rounded-xl cursor-pointer hover:bg-sky-700">{uploading===f.k?<Loader2 className="animate-spin" size={14}/>:<Upload size={14}/>} Upload<input type="file" accept="image/*" className="hidden" onChange={e=>{const file=e.target.files?.[0]; if(file) upload(file,f.k);}}/></label></div>{form[f.k] && <img src={form[f.k]} alt="Preview" className="mt-2.5 w-full max-w-xs h-36 object-cover rounded-2xl border border-slate-200"/>}</div>
          : <input type={f.type==="number"?"number":"text"} className={inp} value={form[f.k]??""} onChange={e=>setForm((p:any)=>({...p,[f.k]:e.target.value}))}/>}
        </div>))}
    </Editor>
  </div>;
}
function Editor({ open, title, onClose, onSave, children }: any){
  if(!open) return null;
  return <div className="fixed inset-0 z-[70] grid place-items-center px-3 py-6"><div className="absolute inset-0 bg-[#071633]/60 backdrop-blur-sm" onClick={onClose}/><div className="relative bg-white w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[26px] shadow-2xl p-6 md:p-7"><div className="flex items-center justify-between mb-5"><h3 className="font-extrabold text-[#0b1e3d] text-lg">{title}</h3><button onClick={onClose} className="w-9 h-9 grid place-items-center rounded-lg bg-slate-100"><X size={18}/></button></div><div className="grid sm:grid-cols-2 gap-4">{children}</div><div className="flex gap-2.5 mt-6"><button onClick={onSave} className="flex-1 bg-[#0b1e3d] text-white font-extrabold py-3 rounded-xl hover:bg-sky-700">Save Changes</button><button onClick={onClose} className="px-5 bg-slate-100 font-bold rounded-xl">Cancel</button></div></div></div>;
}

function Enquiries({ toast }: { toast:(m:string)=>void }){
  const [items,setItems]=useState<any[]>([]); const [q,setQ]=useState(""); const [status,setStatus]=useState("All"); const [date,setDate]=useState("all"); const [view,setView]=useState<any>(null); const [notes,setNotes]=useState("");
  const load=useCallback(()=>{ fetch("/api/enquiries").then(r=>r.json()).then(d=>setItems(d.enquiries||[])); },[]);
  useEffect(()=>{ load(); },[load]);
  const filtered=items.filter(e=>{ const matchQ=!q||`${e.doctorName} ${e.clinicName} ${e.phone} ${e.location}`.toLowerCase().includes(q.toLowerCase()); const matchS=status==="All"||e.status===status; const matchD=date==="all"|| (date==="today" ? new Date(e.createdAt).toDateString()===new Date().toDateString() : date==="week" ? Date.now()-new Date(e.createdAt).getTime()<7*864e5 : true); return matchQ&&matchS&&matchD; });
  async function patch(id:number, body:any){ const r=await fetch(`/api/enquiries/${id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}); if(r.ok){ toast("Enquiry updated ✓"); load(); } }
  async function del(id:number){ if(!confirm("Delete this enquiry permanently?")) return; await fetch(`/api/enquiries/${id}`,{method:"DELETE"}); toast("Enquiry deleted ✓"); setView(null); load(); }
  return <div>
    <div className="flex flex-col md:flex-row gap-3 mb-5"><div className="relative flex-1"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/><input className={`${inp} pl-10`} placeholder="Search name, clinic, phone, location…" value={q} onChange={e=>setQ(e.target.value)}/></div><select className={`${inp} md:w-48`} value={status} onChange={e=>setStatus(e.target.value)}><option>All</option>{STATUSES.map(s=><option key={s}>{s}</option>)}</select><select className={`${inp} md:w-44`} value={date} onChange={e=>setDate(e.target.value)}><option value="all">All dates</option><option value="today">Today</option><option value="week">Last 7 days</option></select></div>
    <p className="text-sm text-slate-500 font-semibold mb-3">{filtered.length} enquiries</p>
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm min-w-[760px]"><thead><tr className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-400"><th className="px-5 py-3.5">Doctor / Clinic</th><th className="px-5 py-3.5">Phone</th><th className="px-5 py-3.5">Requirement</th><th className="px-5 py-3.5">Date</th><th className="px-5 py-3.5">Status</th><th className="px-5 py-3.5 text-right">Actions</th></tr></thead><tbody>{filtered.map(e=>(<tr key={e.id} className="border-t border-slate-100 hover:bg-slate-50/60"><td className="px-5 py-3.5"><span className="block font-bold text-[#0b1e3d]">{e.doctorName}</span><span className="text-xs text-slate-400">{e.clinicName} · {e.location}</span></td><td className="px-5 py-3.5"><a href={`tel:${e.phone}`} className="inline-flex items-center gap-1 font-bold text-sky-700"><Phone size={13}/>{e.phone}</a></td><td className="px-5 py-3.5 text-slate-500">{e.requirement}</td><td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">{new Date(e.createdAt).toLocaleDateString()}<span className="block text-xs text-slate-400">{new Date(e.createdAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</span></td><td className="px-5 py-3.5"><select value={e.status} onChange={ev=>patch(e.id,{status:ev.target.value})} className="text-xs font-extrabold border border-slate-200 rounded-full px-2.5 py-1.5 bg-white">{STATUSES.map(s=><option key={s}>{s}</option>)}</select></td><td className="px-5 py-3.5"><div className="flex justify-end gap-1.5"><button onClick={()=>{setView(e); setNotes(e.adminNotes||"");}} className="px-3 h-9 rounded-lg bg-sky-50 text-sky-700 text-xs font-extrabold hover:bg-sky-100">View</button><a href={`https://wa.me/${String(e.phone).replace(/\D/g,"").length===10?"91"+String(e.phone).replace(/\D/g,""):String(e.phone).replace(/\D/g,"")}?text=${encodeURIComponent(`Hello ${e.doctorName}, this is Dental Web Studio following up on your website enquiry for ${e.clinicName}.`)}`} target="_blank" rel="noreferrer" className="px-3 h-9 grid place-items-center rounded-lg bg-green-500 text-white text-xs font-extrabold hover:bg-green-600">WhatsApp</a><button onClick={()=>del(e.id)} className="w-9 h-9 grid place-items-center rounded-lg bg-red-50 text-red-600"><Trash2 size={15}/></button></div></td></tr>))}{!filtered.length && <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-400 font-semibold">No enquiries match your filters.</td></tr>}</tbody></table></div></div>
    {view && <div className="fixed inset-0 z-[70] grid place-items-center px-3"><div className="absolute inset-0 bg-[#071633]/60 backdrop-blur-sm" onClick={()=>setView(null)}/><div className="relative bg-white w-full max-w-lg rounded-[26px] shadow-2xl p-6 md:p-7 max-h-[92vh] overflow-y-auto"><div className="flex justify-between items-start"><div><h3 className="font-extrabold text-lg text-[#0b1e3d]">{view.doctorName}</h3><p className="text-sm text-slate-400">{view.clinicName}</p></div><button onClick={()=>setView(null)} className="w-9 h-9 grid place-items-center rounded-lg bg-slate-100"><X size={18}/></button></div><dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm mt-5">{[["Phone",view.phone],["Email",view.email||"—"],["Location",view.location],["Requirement",view.requirement],["Date",new Date(view.createdAt).toLocaleString()],["Status",view.status]].map(([k,v])=>(<div key={k}><dt className="text-[11px] font-extrabold uppercase text-slate-400">{k}</dt><dd className="font-semibold text-slate-700 mt-0.5">{v}</dd></div>))}</dl><div className="mt-4"><dt className="text-[11px] font-extrabold uppercase text-slate-400">Additional Message</dt><p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-3.5 mt-1.5">{view.additionalMessage||"—"}</p></div><label className={`${lbl} mt-5`}>Internal Admin Notes (never shown publicly)</label><textarea className={`${inp} min-h-[80px]`} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="e.g. Called on Tuesday, asked for Professional package, follow up Friday…"/><div className="flex gap-2.5 mt-5"><button onClick={async()=>{ await patch(view.id,{adminNotes:notes}); setView(null); }} className="flex-1 bg-[#0b1e3d] text-white font-extrabold py-3 rounded-xl">Save Notes</button><button onClick={()=>del(view.id)} className="px-4 bg-red-50 text-red-600 font-bold rounded-xl">Delete</button></div></div></div>}
  </div>;
}


const PRICING_FIELDS: [string,string,boolean][] = [
  ["pricing_heading","Section Heading",false],
  ["pricing_message","Message (shown under the heading)",true],
  ["pricing_cta_label","WhatsApp Button Label",false],
  ["pricing_note","Supporting Note (optional)",true],
  ["pricing_points","What shapes your quotation (one factor per line)",true],
];
const PRICING_DEFAULTS: Record<string,string> = {
  pricing_heading: "Custom Pricing Based on Your Requirements",
  pricing_message: "Every dental clinic has different needs. Our website development pricing is tailored to your specific requirements, features and project scope. Contact us to discuss your ideas and receive a personalized quotation.",
  pricing_cta_label: "Request a Custom Quote",
  pricing_note: "We do not follow fixed website development pricing. The cost of each project depends entirely on the client's requirements, desired features, design complexity, number of pages and overall project scope.",
  pricing_points: "Number of pages & treatment pages\nDesign complexity & custom visuals\nWhatsApp booking & enquiry features\nGoogle Maps, local SEO & analytics\nDoctor profiles, branches & gallery size\nContent support & maintenance plan",
};
function PricingPanel({ toast }: { toast:(m:string)=>void }){
  const [vals,setVals]=useState<Record<string,string>>(PRICING_DEFAULTS); const [loading,setLoading]=useState(true); const [saving,setSaving]=useState(false);
  useEffect(()=>{ fetch("/api/admin/settings").then(r=>r.json()).then(d=>{ const m:Record<string,string>={...PRICING_DEFAULTS}; (d.items||[]).forEach((x:any)=>{ if(x.settingKey in PRICING_DEFAULTS) m[x.settingKey]=x.settingValue; }); setVals(m); }).finally(()=>setLoading(false)); },[]);
  async function save(){ setSaving(true); const values:Record<string,string>={}; Object.keys(PRICING_DEFAULTS).forEach(k=>values[k]=vals[k]||""); const r=await fetch("/api/admin/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({values})}); setSaving(false); if(r.ok) toast("Pricing section updated — public website refreshed ✓"); else toast("Save failed"); }
  if(loading) return <Loader2 className="animate-spin text-sky-600"/>;
  return <div className="space-y-5">
    <div className="bg-sky-50 border border-sky-200 rounded-3xl p-5 flex gap-3"><span className="text-xl">💡</span><p className="text-sm text-sky-900 leading-relaxed"><b>No fixed prices or predefined packages are shown on the website.</b> This section displays your custom-pricing message instead. Edit the wording below — the WhatsApp button always opens a chat with the number set in Website Settings.</p></div>
    <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-7">
      <h3 className="font-extrabold text-[#0b1e3d] mb-5">Custom Pricing Section</h3>
      <div className="grid gap-4">{PRICING_FIELDS.map(([k,l,big])=>(<div key={k}><label className={lbl}>{l}</label>{big ? <textarea className={`${inp} min-h-[110px]`} value={vals[k]||""} onChange={e=>setVals(p=>({...p,[k]:e.target.value}))}/> : <input className={inp} value={vals[k]||""} onChange={e=>setVals(p=>({...p,[k]:e.target.value}))}/>}</div>))}</div>
      <button onClick={save} disabled={saving} className="mt-6 bg-[#0b1e3d] hover:bg-sky-700 disabled:opacity-60 text-white font-extrabold px-8 py-3.5 rounded-2xl">{saving?"Saving…":"Save Pricing Section"}</button>
    </div>
  </div>;
}

const SETTING_FIELDS: [string,string][] = [["agency_name","Agency Name"],["tagline","Tagline"],["whatsapp_number","WhatsApp Number (intl, e.g. 917708092666)"],["phone","Phone Number"],["email","Email Address"],["address","Business Address / Location"],["working_hours","Working Hours"],["instagram_url","Instagram URL"],["linkedin_url","LinkedIn URL"],["facebook_url","Facebook URL"],["footer_description","Footer Description"],["hero_heading","Hero Heading"],["hero_description","Hero Description"],["google_maps_url","Google Maps URL"],["seo_title","Website SEO Title"],["seo_description","Website Meta Description"],["about_mission","About — Mission"],["about_vision","About — Vision"],["about_why_dental","About — Why We Focus on Dental"]];
function SettingsPanel({ toast }: { toast:(m:string)=>void }){
  const [vals,setVals]=useState<Record<string,string>>({}); const [loading,setLoading]=useState(true); const [saving,setSaving]=useState(false);
  useEffect(()=>{ fetch("/api/admin/settings").then(r=>r.json()).then(d=>{ const m:Record<string,string>={}; (d.items||[]).forEach((x:any)=>m[x.settingKey]=x.settingValue); setVals(m); }).finally(()=>setLoading(false)); },[]);
  async function save(){ setSaving(true); const r=await fetch("/api/admin/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({values:vals})}); setSaving(false); if(r.ok) toast("Settings saved — public website updated ✓"); else toast("Save failed"); }
  if(loading) return <Loader2 className="animate-spin text-sky-600"/>;
  return <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-7"><p className="text-sm text-slate-500 font-semibold mb-6">Every value here is read live by the public website — including the WhatsApp number used by all buttons and the enquiry form.</p><div className="grid sm:grid-cols-2 gap-4">{SETTING_FIELDS.map(([k,l])=>(<div key={k} className={["footer_description","hero_description","hero_heading","about_mission","about_vision","about_why_dental","seo_description"].includes(k)?"sm:col-span-2":""}><label className={lbl}>{l}</label>{["footer_description","hero_description","hero_heading","about_mission","about_vision","about_why_dental","seo_description"].includes(k) ? <textarea className={`${inp} min-h-[76px]`} value={vals[k]||""} onChange={e=>setVals(p=>({...p,[k]:e.target.value}))}/> : <input className={inp} value={vals[k]||""} onChange={e=>setVals(p=>({...p,[k]:e.target.value}))}/>}</div>))}</div><button onClick={save} disabled={saving} className="mt-7 bg-[#0b1e3d] hover:bg-sky-700 disabled:opacity-60 text-white font-extrabold px-8 py-3.5 rounded-2xl">{saving?"Saving…":"Save All Settings"}</button></div>;
}
