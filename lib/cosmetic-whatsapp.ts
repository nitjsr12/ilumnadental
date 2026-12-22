import { siteConfig } from "@/lib/site-config";

export const COSMETIC_WHATSAPP_MESSAGE =
  "Hi, I'm interested in Cosmetic & Laser Dentistry at iLUMNA Dental. I'd like to book a smile consultation. Please share the details.";

export function cosmeticWhatsAppUrl(message: string = COSMETIC_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
