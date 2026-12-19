export function waLink(number: string | undefined, text?: string) {
  if (!number) return undefined;
  const n = number.replace(/\D/g, "");
  return text ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : `https://wa.me/${n}`;
}
export function enquiryMessage(f: { doctorName: string; clinicName: string; phone: string; email?: string; location?: string; requirement: string; additionalMessage?: string }) {
  return `Hello, I am interested in getting a website for my dental clinic.\n\nName: ${f.doctorName}\nClinic Name: ${f.clinicName}\nMobile: ${f.phone}\nEmail: ${f.email || "-"}\nLocation: ${f.location || "-"}\nRequirement: ${f.requirement}\nAdditional Details: ${f.additionalMessage || "-"}\n\nPlease share your website development packages and details.`;
}
