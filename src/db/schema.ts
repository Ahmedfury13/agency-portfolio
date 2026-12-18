import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  token: text("token").notNull().unique(),
  userId: integer("user_id").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const websiteSettings = pgTable("website_settings", {
  id: serial("id").primaryKey(),
  settingKey: text("setting_key").notNull().unique(),
  settingValue: text("setting_value").notNull().default(""),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const portfolioDemos = pgTable("portfolio_demos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().default(""),
  description: text("description").notNull().default(""),
  previewImage: text("preview_image").notNull().default(""),
  liveUrl: text("live_url").notNull().default(""),
  designCategory: text("design_category").notNull().default("Premium"),
  palette: text("palette").notNull().default("Navy • White • Turquoise"),
  displayOrder: integer("display_order").notNull().default(0),
  isFeatured: boolean("is_featured").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  icon: text("icon").notNull().default("Globe"),
  displayOrder: integer("display_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  doctorName: text("doctor_name").notNull(),
  clinicName: text("clinic_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  location: text("location").notNull().default(""),
  requirement: text("requirement").notNull().default("New Website"),
  additionalMessage: text("additional_message").notNull().default(""),
  status: text("status").notNull().default("New"),
  adminNotes: text("admin_notes").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clinicName: text("clinic_name").notNull().default(""),
  testimonial: text("testimonial").notNull().default(""),
  profileImage: text("profile_image").notNull().default(""),
  rating: integer("rating").notNull().default(5),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
