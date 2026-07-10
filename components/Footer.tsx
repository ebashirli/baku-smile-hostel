import Image from "next/image";
import { brand, contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="flex justify-between">
        <div className="footer-logo">
          <Image src={brand.logo} alt="logo" width={34} height={34} />
          <span>
            Baku <b>Smile</b> Hostel
          </span>
        </div>
        <div className="flex flex-col md:flex-row">
          <div className="footer-info text-right">{contact.address}</div>
          <div className="footer-info text-right">{contact.phones[0]}</div>
        </div>
      </div>
    </footer>
  );
}
