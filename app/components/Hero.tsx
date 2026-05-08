// app/components/Hero.tsx
"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop",
    title: "Modern Women's Collection",
    description:
      "Discover elegant and timeless fashion crafted for confidence and comfort.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
    title: "Premium Men's Style",
    description:
      "Minimalist essentials and modern streetwear for everyday lifestyle.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop",
    title: "New Arrival 2026",
    description:
      "Fresh seasonal collections inspired by modern fashion culture.",
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        pagination={{
          clickable: true,
        }}
        loop
        className="hero-swiper h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-screen w-full">
              {/* Background */}
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto w-full max-w-7xl px-6">
                  <div className="max-w-2xl text-white">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/70">
                      Fashion Catalogue
                    </p>

                    <h1 className="text-5xl font-bold leading-tight md:text-7xl">
                      {slide.title}
                    </h1>

                    <p className="mt-6 text-lg leading-relaxed text-white/80">
                      {slide.description}
                    </p>

                    <button className="mt-8 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-gray-100">
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Left Button */}
        <button className="hero-prev absolute left-6 top-1/2 z-20 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/20">
          <ChevronLeft className="text-white" size={24} />
        </button>

        {/* Right Button */}
        <button className="hero-next absolute right-6 top-1/2 z-20 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/20">
          <ChevronRight className="text-white" size={24} />
        </button>
      </Swiper>
    </section>
  );
}
