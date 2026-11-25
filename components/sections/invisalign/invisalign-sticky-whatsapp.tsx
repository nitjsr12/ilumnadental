"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { invisalignHero } from "@/data/invisalign-page";
import { invisalignWhatsAppUrl } from "@/lib/invisalign-whatsapp";

/** Persistent WhatsApp entry — visible while scrolling the Invisalign landing */
export function InvisalignStickyWhatsapp() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.45 }}
      className="invisalign-sticky-wa pointer-events-none fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6"
    >
      <Link
        href={invisalignWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_16px_40px_-12px_rgba(37,211,102,0.65)] transition-transform hover:scale-[1.03] sm:px-5"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">{invisalignHero.cta}</span>
        <span className="sm:hidden">WhatsApp</span>
      </Link>
      {!reduceMotion && (
        <motion.span
          aria-hidden
          className="absolute -inset-1 -z-10 rounded-full bg-[#25D366]/30"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.div>
  );
}