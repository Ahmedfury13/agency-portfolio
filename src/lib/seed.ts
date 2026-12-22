import { db } from "@/db";
import { websiteSettings, portfolioDemos, services, testimonials, profiles } from "@/db/schema";
import { hashPassword, verifyPassword } from "./auth";
import { logDatabaseError } from "@/db/errors";
import { eq, sql } from "drizzle-orm";

export const DEFAULT_SETTINGS: Record<string,string> = {
  agency_name: "Dental Web Studio",
  tagline: "Websites That Help Dental Clinics Grow.",
  whatsapp_number: "917708098266",
  phone: "+91 77080 98266",
  email: "feroz13ahmed03@gmail.com",
  address: "Pondicherry, Tamil Nadu, India",
  instagram_url: "https://instagram.com",
  linkedin_url: "https://linkedin.com",
  facebook_url: "https://facebook.com",
  footer_description: "Premium websites for dental clinics — designed to build trust, showcase your expertise and turn visitors into appointments.",
  hero_heading: "Your Dental Practice Deserves a Better Online Presence.",
  hero_description: "We design premium, mobile-first websites exclusively for dental clinics — with WhatsApp booking, Google Maps, doctor profiles and everything a patient needs to choose you with confidence.",
  google_maps_url: "https://maps.google.com/?q=Chennai",
  seo_title: "Dental Web Studio — Websites That Help Dental Clinics Grow",
  seo_description: "Premium dental clinic website development with WhatsApp appointment booking, Google Maps and mobile-first design.",
  working_hours: "Mon – Sat · 9:00 AM – 7:00 PM",
  about_mission: "To help every dental clinic — from single-chair practices to multi-speciality centres — present itself online with the same care and precision it gives patients in the chair.",
  about_vision: "A future where patients discover, trust and book their dentist online in under a minute, and great clinics never lose a patient to a poor website.",
  pricing_heading: "Custom Pricing Based on Your Requirements",
  pricing_message: "Every dental clinic has different needs. Our website development pricing is tailored to your specific requirements, features and project scope. Contact us to discuss your ideas and receive a personalized quotation.",
  pricing_cta_label: "Request a Custom Quote",
  pricing_points: "Number of pages & treatment pages\nDesign complexity & custom visuals\nWhatsApp booking & enquiry features\nGoogle Maps, local SEO & analytics\nDoctor profiles, branches & gallery size\nContent support & maintenance plan",
  pricing_note: "We do not follow fixed website development pricing. The cost of each project depends entirely on the client's requirements, desired features, design complexity, number of pages and overall project scope.",
  about_why_dental: "Dentistry is trust-driven. Patients compare clinics, read about doctors and look for reassurance before booking. We focus only on dental so every layout, photo and call-to-action is crafted for how dental patients actually decide.",
};

let seeding: Promise<void> | undefined;
export async function ensureSeed() {
  if (!seeding) {
    seeding = db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(735104281::bigint)`);

      const s = await tx.select().from(websiteSettings);
      if (!s.length) {
        await tx.insert(websiteSettings).values(Object.entries(DEFAULT_SETTINGS).map(([settingKey, settingValue]) => ({ settingKey, settingValue }))).onConflictDoNothing();
      }
      const demos = await tx.select().from(portfolioDemos);
      if (!demos.length) {
        await tx.insert(portfolioDemos).values([
        { title: "Pearl Dental Studio", slug: "pearl", description: "Premium and elegant dental clinic website with calm luxury, implant & cosmetic dentistry focus, doctor credentials and one-tap WhatsApp booking.", previewImage: "https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", liveUrl: "/demo/pearl", designCategory: "Premium Elegant", palette: "White • Navy • Turquoise", displayOrder: 1, isFeatured: true, isActive: true },
        { title: "SmileCraft Dental Care", slug: "smilecraft", description: "Modern, friendly and colourful family dentistry website — playful yet professional, with kids dentistry, smile gallery and instant appointment requests.", previewImage: "https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", liveUrl: "/demo/smilecraft", designCategory: "Friendly Family", palette: "Mint • Cream • Coral", displayOrder: 2, isFeatured: true, isActive: true },
        { title: "Aurora Ortho & Implants", slug: "aurora", description: "A unique contemporary clinic website with a deep-charcoal editorial identity, gold accents, treatment journeys and before/after storytelling.", previewImage: "https://images.pexels.com/photos/4562895/pexels-photo-4562895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", liveUrl: "/demo/aurora", designCategory: "Contemporary Editorial", palette: "Charcoal • Gold • Ivory", displayOrder: 3, isFeatured: false, isActive: true },
        ]);
      }
      const svc = await tx.select().from(services);
      if (!svc.length) {
        await tx.insert(services).values([
        { title: "Dental Clinic Website Development", description: "A complete, custom website built only for dental clinics — services, doctors, gallery, reviews and booking in one premium experience.", icon: "Globe", displayOrder: 1, isActive: true },
        { title: "Responsive Website Design", description: "Mobile-first layouts that look flawless on every phone, tablet and desktop — because 80%+ of your patients browse on mobile.", icon: "Smartphone", displayOrder: 2, isActive: true },
        { title: "WhatsApp Appointment Integration", description: "One-tap WhatsApp booking buttons, prefilled enquiry forms and floating chat so patients can reach your front desk in seconds.", icon: "MessageCircle", displayOrder: 3, isActive: true },
        { title: "Google Maps Integration", description: "Embedded maps, directions, parking notes and 'near me' SEO structure so local patients find and reach your clinic easily.", icon: "MapPin", displayOrder: 4, isActive: true },
        { title: "Doctor Profile Management", description: "Elegant doctor profiles with qualifications, specialisations, timings and photos that build instant patient trust.", icon: "Stethoscope", displayOrder: 5, isActive: true },
        { title: "Gallery & Clinic Showcase", description: "Before/after smile galleries, clinic tours and treatment showcases presented beautifully — with your permission and privacy in mind.", icon: "Image", displayOrder: 6, isActive: true },
        { title: "Website Maintenance", description: "Updates, backups, security checks and small content changes handled for you, so your website is always current.", icon: "ShieldCheck", displayOrder: 7, isActive: true },
        { title: "Website Redesign", description: "Already have a website? We rebuild outdated sites into fast, modern, patient-converting experiences without losing your content.", icon: "Sparkles", displayOrder: 8, isActive: true },
        ]);
      }
      const tst = await tx.select().from(testimonials);
      if (!tst.length) {
        await tx.insert(testimonials).values([
        { clientName: "Dr. Ananya Rao", clinicName: "Pearl Dental Studio, Bengaluru", testimonial: "Our new website finally looks as premium as our clinic. Patients mention it before they even sit in the chair — and WhatsApp enquiries doubled in the first month.", profileImage: "", rating: 5, isActive: true },
        { clientName: "Dr. Vikram Mehta", clinicName: "SmileCraft Dental Care, Pune", testimonial: "The team understood family dentistry perfectly. Parents love the friendly design, and booking on WhatsApp is effortless for our front desk.", profileImage: "", rating: 5, isActive: true },
        { clientName: "Dr. Sarah Thomas", clinicName: "Aurora Ortho & Implants, Kochi", testimonial: "Elegant, fast and so easy to update. They handled everything — design, content structure and launch. I only wish we had done it two years earlier.", profileImage: "", rating: 5, isActive: true },
        ]);
      }
      const admins = await tx.select().from(profiles);
      if (!admins.length) {
        const email = process.env.ADMIN_EMAIL || "admin@dentalwebstudio.in";
        const pw = process.env.ADMIN_PASSWORD || "Admin@12345";
        await tx.insert(profiles).values({ email, passwordHash: hashPassword(pw), role: "admin" }).onConflictDoNothing();
      } else if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
        const admin = admins.find((profile) => profile.role === "admin");
        if (admin) {
          const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
          const pw = process.env.ADMIN_PASSWORD;
          if (admin.email !== email || !verifyPassword(pw, admin.passwordHash)) {
            await tx.update(profiles).set({
              email,
              passwordHash: hashPassword(pw),
            }).where(eq(profiles.id, admin.id));
          }
        }
      }
    }).catch((error) => {
      seeding = undefined;
      logDatabaseError("Initial database seeding failed", error);
      throw error;
    });
  }
  return seeding;
}
export async function getSettingsMap() {
  const rows = await db.select().from(websiteSettings);
  const map: Record<string,string> = { ...DEFAULT_SETTINGS };
  rows.forEach(r => { map[r.settingKey] = r.settingValue; });
  return map;
}
