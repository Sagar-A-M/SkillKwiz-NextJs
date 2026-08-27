"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const carouselSlides = [
  {
    id: 1,
    image: "/images/homepage/Carousel/Drivers License.jpg",
    headingMain: "Skill",
    headingSub: "Assessment",
    alt: "Driver's License Assessment",
  },
  {
    id: 2,
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    headingMain: "Quiz",
    headingSub: "Excellence",
    alt: "Quick Excellence",
  },
  {
    id: 3,
    image: "/images/homepage/Carousel/Secure Center.jpg",
    headingMain: "Learning",
    headingSub: "Journey",
    alt: "Learning Journey in Secure Center",
  },
  {
    id: 4,
    image: "/images/homepage/Carousel/Skill Library.jpg",
    headingMain: "Hiring",
    headingSub: "Simplified",
    alt: "Hiring Simplified Skill Library",
  },
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white group">
      {/* Slides track with smooth translate transition */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {carouselSlides.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative bg-white">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={slide.id === 1}
              className="object-cover w-full h-full"
            />

            {/* Content overlay with conditional center alignment for Hiring Simplified (slide 4) */}
            <div
              className={`absolute top-28 md:top-36 z-10 pointer-events-none ${
                slide.id === 4
                  ? "left-1/2 -translate-x-1/2 text-center"
                  : "left-4 md:left-8 lg:left-12 text-left"
              }`}
            >
              <div className="max-w-md">
                <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-[#335f92] leading-tight tracking-tight">
                  {slide.headingMain}{" "}
                  <span className="text-[#e0ad24]">{slide.headingSub}</span>
                </h1>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Left Navigation Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-110 cursor-pointer border border-slate-100"
      >
        <ChevronLeft className="w-6 h-6 text-[#335f92]" />
      </button>

      {/* Right Navigation Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-110 cursor-pointer border border-slate-100"
      >
        <ChevronRight className="w-6 h-6 text-[#335f92]" />
      </button>

      {/* Slide Indicator Dots matching reference */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {carouselSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === idx
                ? "w-8 bg-[#f73e5d]"
                : "w-2.5 bg-white border border-slate-200 shadow-xs hover:bg-slate-100"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
