import { heroStats } from "@/lib/data";
import Carousel from "./Carousel";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="md:pt-8 md:pr-20 grid grid-cols-1 border-b border-border md:grid-cols-[1fr_420px] md:min-h-120 lg:grid-cols-[1fr_500px] lg:min-h-135 xl:grid-cols-[1fr_560px] 2xl:mx-auto 2xl:max-w-[1600px]">
      <div className="hero-text md:px-12 md:py-14 lg:px-16 xl:px-20">
        <div className="badge">Bakı · Azərbaycan</div>
        <h1 className="hero-title lg:text-[52px] xl:text-[60px]">
          Bakıda <em>rahat</em>
          <br />
          və münasib
          <br />
          qalmaq yeri
        </h1>
        <p className="hero-desc lg:max-w-115">
          Şəhərin mərkəzində, mehriban atmosferdə. Hər büdcəyə uyğun otaq
          seçimləri.
        </p>
        <div className="hero-cta">
          <Link
            className="btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            href="#rooms"
          >
            Otaqlara bax
          </Link>
          <Link
            className="btn-ghost focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            href="#contact"
          >
            Əlaqə
          </Link>
        </div>
        <div className="hero-stats lg:gap-10 xl:gap-12">
          {heroStats.map((stat) => (
            <div key={stat.l}>
              <div className="stat-n xl:text-2xl">{stat.n}</div>
              <div className="stat-l">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>

      <Carousel />
    </div>
  );
}
