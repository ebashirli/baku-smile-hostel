import Image from "next/image";
import { brand, contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="footer-logo">
        <Image src={brand.logo} alt="logo" width={34} height={34} />
        <span>
          Baku <b>Smile</b> Hostel
        </span>
      </div>
      <div className="footer-info">{contact.address}</div>
      <div className="footer-info">{contact.phones[0]}</div>
    </footer>
  );
}
