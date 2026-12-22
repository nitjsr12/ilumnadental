import { siteConfig } from "@/lib/site-config";

export const ROOT_CANAL_WHATSAPP_MESSAGE =
  "Hi, I'm experiencing tooth discomfort and would like to book a painless root canal consultation at iLUMNA Dental. Please share available slots.";

export function rootCanalWhatsAppUrl(message: string = ROOT_CANAL_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
