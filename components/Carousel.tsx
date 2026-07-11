"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { carouselSlides } from "@/lib/data";

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const total = carouselSlides.length;

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 4000);
    return () => clearInterval(id);
  }, [total]);

  const goTo = (n: number) => setCurrent(n);
  const move = (dir: number) => setCurrent((c) => (c + dir + total) % total);

  return (
    <div
      className="carousel md:h-[480px] lg:h-[540px]"
      id="heroCarousel"
    >
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {carouselSlides.map((slide, i) => (
          <div className="carousel-slide" key={i}>
            <Image
              src={slide.image}
              alt={slide.label}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 420px, (max-width: 1279px) 500px, 560px"
              priority={i === 0}
            />
            <div className="slide-label">{slide.label}</div>
          </div>
        ))}
      </div>
      <button
        className="carousel-btn carousel-prev"
        onClick={() => move(-1)}
        aria-label="Previous slide"
      >
        &#8249;
      </button>
      <button
        className="carousel-btn carousel-next"
        onClick={() => move(1)}
        aria-label="Next slide"
      >
        &#8250;
      </button>
      <div className="carousel-dots">
        {carouselSlides.map((_, i) => (
          <button
            key={i}
            className={`dot${i === current ? " active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
