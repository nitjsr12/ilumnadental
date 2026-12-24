import type { MutableRefObject } from "react";
import type { Swiper as SwiperType } from "swiper";

type ControlElements = {
  prevEl: HTMLElement | null;
  nextEl: HTMLElement | null;
  paginationEl?: HTMLElement | null;
};

/** Wire custom prev/next and pagination nodes after they mount (refs are often null in onSwiper). */
export function bindSwiperControls(swiper: SwiperType, refs: ControlElements) {
  const { prevEl, nextEl, paginationEl } = refs;

  if (prevEl && nextEl) {
    const existing =
      typeof swiper.params.navigation === "object" && swiper.params.navigation
        ? swiper.params.navigation
        : {};
    swiper.params.navigation = { ...existing, prevEl, nextEl };
    swiper.navigation.destroy();
    swiper.navigation.init();
    swiper.navigation.update();
  }

  if (paginationEl) {
    const existing =
      typeof swiper.params.pagination === "object" && swiper.params.pagination
        ? swiper.params.pagination
        : {};
    swiper.params.pagination = { ...existing, el: paginationEl, clickable: true };
    swiper.pagination.destroy();
    swiper.pagination.init();
    swiper.pagination.render();
    swiper.pagination.update();
  }
}

export function createSwiperOnMount(
  swiperRef: MutableRefObject<SwiperType | null>,
  getControls: () => ControlElements,
) {
  return (swiper: SwiperType) => {
    swiperRef.current = swiper;
    queueMicrotask(() => bindSwiperControls(swiper, getControls()));
  };
}