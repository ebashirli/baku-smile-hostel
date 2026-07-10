import Image from "next/image";
import { brand } from "@/lib/data";

export default function Nav() {
  return (
    <nav>
      <div className="logo">
        <Image src={brand.logo} alt={brand.name} width={46} height={46} />
        <div className="logo-text">
          Baku <span>Smile</span> Hostel
        </div>
      </div>
      <div className="nav-links">
        <a href="#rooms">Otaqlar</a>
        <a href="#pricing">Qiymətlər</a>
        <a href="#amenities">Xidmətlər</a>
        <a href="#contact">Əlaqə</a>
      </div>
      <a className="nav-book" href="#contact">
        Rezervasiya Et
      </a>
    </nav>
  );
}
