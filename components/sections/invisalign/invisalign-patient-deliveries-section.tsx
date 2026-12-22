"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { invisalignPatientDeliveries } from "@/data/invisalign-page";
import { InvisalignWhatsAppCta } from "@/components/sections/invisalign/invisalign-whatsapp-cta";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function InvisalignPatientDeliveriesSection() {
  const reduceMotion = useReducedMotion();
  const { photos } = invisalignPatientDeliveries;
  const swiperRef = useRef<SwiperType | null>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      id="invisalign-patient-deliveries"
      className="invisalign-deliveries-section relative mt-8"
      aria-labelledby="invisalign-deliveries-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="invisalign-deliveries-panel relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-white px-5 py-10 shadow-[0_32px_70px_-36px_rgba(4,67,127,0.28)] sm:px-8 sm:py-12 lg:rounded-[2.25rem]"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="invisalign-section-eyebrow mx-auto w-fit">{invisalignPatientDeliveries.eyebrow}</p>
          <h2
            id="invisalign-deliveries-heading"
            className="invisalign-display-title mt-4 text-[clamp(1.35rem,2.6vw,2.05rem)] font-extrabold leading-tight text-[#0d1b3e]"
          >
            {invisalignPatientDeliveries.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748b] sm:text-base">
            {invisalignPatientDeliveries.description}
          </p>
        </div>

        <div className="relative mt-8 min-w-0 overflow-hidden">
          <Swiper
            modules={[A11y, Autoplay, Navigation, Pagination]}
            spaceBetween={16}
            slidesPerView={1.08}
            grabCursor
            speed={650}
            rewind
            autoplay={
              reduceMotion
                ? false
                : {
                    delay: 4200,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            breakpoints={{
              640: { slidesPerView: 1.55, spaceBetween: 18 },
              900: { slidesPerView: 2.15, spaceBetween: 20 },
              1200: { slidesPerView: 2.4, spaceBetween: 22 },
            }}
            onBeforeInit={(swiper) => {
              if (typeof swiper.params.navigation === "object" && swiper.params.navigation) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
              if (typeof swiper.params.pagination === "object" && swiper.params.pagination) {
                swiper.params.pagination.el = paginationRef.current;
              }
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              if (typeof swiper.params.navigation === "object" && swiper.params.navigation) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }
              if (typeof swiper.params.pagination === "object" && swiper.params.pagination) {
                swiper.params.pagination.el = paginationRef.current;
                swiper.pagination.init();
                swiper.pagination.render();
                swiper.pagination.update();
              }
            }}
            className="invisalign-deliveries-swiper !pb-2"
          >
            {photos.map((photo) => (
              <SwiperSlide key={photo.id} className="!h-auto">
                <article className="invisalign-delivery-card h-full overflow-hidden rounded-2xl border border-[#04437f]/10 bg-white shadow-md">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 88vw, (max-width: 1024px) 46vw, 34vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="px-4 py-3">
                    <h3 className="text-sm font-extrabold text-[#0d1b3e]">{photo.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748b]">{photo.caption}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              ref={prevRef}
              type="button"
              className="invisalign-deliveries-nav"
              aria-label="Previous delivery photo"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <div ref={paginationRef} className="invisalign-deliveries-dots swiper-pagination !static !w-auto" />
            <button
              ref={nextRef}
              type="button"
              className="invisalign-deliveries-nav"
              aria-label="Next delivery photo"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <div className="invisalign-deliveries-cta mt-8 rounded-2xl px-5 py-8 text-center text-white sm:px-8">
          <h3 className="mx-auto max-w-2xl text-base font-extrabold uppercase tracking-[0.08em] sm:text-lg">
            {invisalignPatientDeliveries.ctaHeading}
          </h3>
          <InvisalignWhatsAppCta className="hero-cta-on-dark relative mt-5 !px-8 !py-3.5 text-sm">
            {invisalignPatientDeliveries.cta}
          </InvisalignWhatsAppCta>
          <p className="mt-4 text-xs font-medium text-white/80">{invisalignPatientDeliveries.trustLine}</p>
        </div>
      </motion.div>
    </section>
  );
}
