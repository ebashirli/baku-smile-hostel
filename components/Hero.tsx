import { heroStats } from "@/lib/data";
import Carousel from "./Carousel";

export default function Hero() {
  return (
    <div className=" grid!">
      <div className="hero-text">
        <div className="badge">Bakı · Azərbaycan</div>
        <h1 className="hero-title">
          Bakıda <em>rahat</em>
          <br />
          və münasib
          <br />
          qalmaq yeri
        </h1>
        <p className="hero-desc">
          Şəhərin mərkəzində, mehriban atmosferdə. Hər büdcəyə uyğun otaq
          seçimləri.
        </p>
        <div className="hero-cta">
          <a className="btn-primary" href="#rooms">
            Otaqlara bax
          </a>
          <a className="btn-ghost" href="#contact">
            Əlaqə
          </a>
        </div>
        <div className="hero-stats">
          {heroStats.map((stat) => (
            <div key={stat.l}>
              <div className="stat-n">{stat.n}</div>
              <div className="stat-l">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>

      <Carousel />
    </div>
  );
}
