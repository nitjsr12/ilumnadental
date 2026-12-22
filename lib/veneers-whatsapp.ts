import { siteConfig } from "@/lib/site-config";

export const VENEERS_WHATSAPP_MESSAGE =
  "Hi, I'm interested in Porcelain Veneers & Laminates at iLUMNA Dental. I'd like to book a smile consultation. Please share the details.";

export function veneersWhatsAppUrl(message: string = VENEERS_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
