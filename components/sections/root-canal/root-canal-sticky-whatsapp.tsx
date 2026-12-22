"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { rootCanalWhatsAppUrl } from "@/lib/root-canal-whatsapp";

export function RootCanalStickyWhatsapp() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      className="invisalign-sticky-wa md:hidden"
    >
      <Link
        href={rootCanalWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="invisalign-sticky-wa__btn flex w-full items-center justify-center gap-2 rounded-full bg-[#0d9488] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_-8px_rgba(13,148,136,0.55)]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
        Book Painless RCT Consultation
      </Link>
    </motion.div>
  );
}
