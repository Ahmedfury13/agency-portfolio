-- 002 — Remove fixed pricing packages; pricing is now custom & requirement-based.
-- Safe to run on an existing database created with an earlier version of 001_init.sql.
drop table if exists pricing_packages;

-- Editable custom pricing content (rendered on Home + Pricing pages, managed in Admin → Manage Pricing)
insert into website_settings (setting_key, setting_value) values
  ('pricing_heading', 'Custom Pricing Based on Your Requirements'),
  ('pricing_message', 'Every dental clinic has different needs. Our website development pricing is tailored to your specific requirements, features and project scope. Contact us to discuss your ideas and receive a personalized quotation.'),
  ('pricing_cta_label', 'Request a Custom Quote'),
  ('pricing_note', 'We do not follow fixed website development pricing. The cost of each project depends entirely on the client''s requirements, desired features, design complexity, number of pages and overall project scope.'),
  ('pricing_points', E'Number of pages & treatment pages\nDesign complexity & custom visuals\nWhatsApp booking & enquiry features\nGoogle Maps, local SEO & analytics\nDoctor profiles, branches & gallery size\nContent support & maintenance plan')
on conflict (setting_key) do nothing;
