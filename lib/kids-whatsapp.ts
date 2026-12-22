import { siteConfig } from "@/lib/site-config";

export const KIDS_WHATSAPP_MESSAGE =
  "Hi, I'd like to book a kids' dental consultation at iLUMNA Dental. Please share the details.";

export function kidsWhatsAppUrl(message: string = KIDS_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
