"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { kidsGoogleReview } from "@/data/kids-page";
import { siteConfig } from "@/lib/site-config";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export function KidsReviewsSection() {
  const reduceMotion = useReducedMotion();
  const photos = kidsGoogleReview.photos;
  const reviews = kidsGoogleReview.reviews;
  const [photoIndex, setPhotoIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const photoSwiperRef = useRef<SwiperType | null>(null);
  const reviewSwiperRef = useRef<SwiperType | null>(null);
  const photoPrevRef = useRef<HTMLButtonElement | null>(null);
  const photoNextRef = useRef<HTMLButtonElement | null>(null);
  const photoPaginationRef = useRef<HTMLDivElement | null>(null);
  const activePhoto = photos[photoIndex] ?? photos[0];

  return (
    <section
      id="kids-reviews"
      className="invisalign-review-section relative"
      aria-labelledby="kids-review-heading"
    >
      <div aria-hidden className="invisalign-review-mesh pointer-events-none absolute inset-0 rounded-[inherit]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="invisalign-review-panel relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-white shadow-[0_32px_70px_-36px_rgba(4,67,127,0.28)] lg:rounded-[2.25rem]"
      >
        <div className="grid lg:grid-cols-2 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative min-h-[22rem] min-w-0 overflow-hidden bg-[#eef8f5] lg:min-h-[28rem]"
          >
            <Swiper
              modules={[A11y, Autoplay, EffectFade, Navigation, Pagination]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              speed={700}
              loop
              autoplay={
                reduceMotion
                  ? false
                  : {
                      delay: 3800,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
              }
              onSwiper={(swiper) => {
                photoSwiperRef.current = swiper;
                if (typeof swiper.params.navigation === "object" && swiper.params.navigation) {
                  swiper.params.navigation.prevEl = photoPrevRef.current;
                  swiper.params.navigation.nextEl = photoNextRef.current;
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
                if (typeof swiper.params.pagination === "object" && swiper.params.pagination) {
                  swiper.params.pagination.el = photoPaginationRef.current;
                  swiper.pagination.init();
                  swiper.pagination.render();
                  swiper.pagination.update();
                }
              }}
              onSlideChange={(swiper) => setPhotoIndex(swiper.realIndex)}
              className="invisalign-review-swiper absolute inset-0 h-full w-full"
            >
              {photos.map((photo) => (
                <SwiperSlide key={photo.id}>
                  <div className="relative h-full min-h-[22rem] w-full lg:min-h-[28rem]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain object-center p-4"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#021a33]/45 via-transparent to-transparent" />

            <div className="invisalign-review-google-pill absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm">
              <span className="text-xs font-bold text-[#4285F4]">Google</span>
              <span className="flex gap-0.5" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#f5d76e] text-[#f5d76e]" />
                ))}
              </span>
              <span className="text-xs font-bold text-[#0d1b3e]">{siteConfig.doctor.googleRating}</span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-3">
              <p className="text-sm font-semibold text-white drop-shadow-md lg:max-w-[70%]">
                {activePhoto.title} · {siteConfig.doctor.name}
              </p>
              <div className="flex items-center gap-2">
                <button
                  ref={photoPrevRef}
                  type="button"
                  className="invisalign-review-nav"
                  aria-label="Previous clinic photo"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                </button>
                <div
                  ref={photoPaginationRef}
                  className="invisalign-review-dots swiper-pagination !static !w-auto"
                />
                <button
                  ref={photoNextRef}
                  type="button"
                  className="invisalign-review-nav"
                  aria-label="Next clinic photo"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="flex min-w-0 flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0d9488]">
              {kidsGoogleReview.eyebrow}
            </p>
            <h2
              id="kids-review-heading"
              className="invisalign-display-title mt-3 text-xl font-extrabold leading-tight text-[#0d1b3e] sm:text-2xl"
            >
              {kidsGoogleReview.title}
            </h2>

            <div className="relative mt-8 min-w-0">
              <Swiper
                modules={[A11y, Autoplay, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={550}
                loop={reviews.length > 1}
                autoplay={
                  reduceMotion
                    ? false
                    : {
                        delay: 5200,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }
                }
                onSwiper={(swiper) => {
                  reviewSwiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setReviewIndex(swiper.realIndex)}
                className="w-full"
              >
                {reviews.map((review) => (
                  <SwiperSlide key={review.id}>
                    <blockquote className="invisalign-review-quote relative rounded-2xl border border-[#04437f]/10 bg-gradient-to-br from-[#f8fcff] to-[#ecfdf5] px-5 py-6 sm:px-6">
                      <span className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-[#f5d76e] text-[#f5d76e]" aria-hidden />
                        ))}
                      </span>
                      <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-[1.05rem]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                      <footer className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#04437f]/10 pt-4 text-sm">
                        <cite className="not-italic font-bold text-[#0d1b3e]">{review.author}</cite>
                        {review.postedAgo ? (
                          <span className="text-[#64748b]">· {review.postedAgo}</span>
                        ) : null}
                        <span className="w-full text-xs font-semibold uppercase tracking-wide text-[#0d9488] sm:w-auto">
                          {review.treatment}
                        </span>
                      </footer>
                    </blockquote>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#64748b]">
                  {reviewIndex + 1} / {reviews.length}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="invisalign-review-nav !border-[#04437f]/15 !bg-white !text-[#04437f]"
                    aria-label="Previous review"
                    onClick={() => reviewSwiperRef.current?.slidePrev()}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="invisalign-review-nav !border-[#04437f]/15 !bg-white !text-[#04437f]"
                    aria-label="Next review"
                    onClick={() => reviewSwiperRef.current?.slideNext()}
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>
            </div>

            <Link
              href={siteConfig.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="invisalign-review-cta mt-8 inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#1781be]/30 bg-white px-5 py-3 text-sm font-semibold text-[#04437f] transition-colors hover:border-[#1781be] hover:bg-[#f0f8ff]"
            >
              {kidsGoogleReview.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 overflow-hidden rounded-[1.5rem] border border-[#04437f]/10 bg-white p-3 shadow-[0_24px_52px_-32px_rgba(4,67,127,0.28)] sm:p-4"
      >
        <p className="px-1 pb-3 text-sm font-semibold text-[#0d1b3e]">
          {kidsGoogleReview.clinicalCaption}
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {kidsGoogleReview.clinicalPhotos.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-xl border border-[#04437f]/10 bg-[#eef8f5]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 30vw"
                  className="object-contain object-center p-2"
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-semibold text-[#0d1b3e]">
                {photo.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
