import Image from "next/image";
import { brand, contact } from "@/lib/data";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="flex justify-between 2xl:mx-auto 2xl:w-[1600px]">
        <div className="footer-logo">
          <Image src={brand.logo} alt="logo" width={34} height={34} />
          <span>
            Baku <b>Smile</b> Hostel
          </span>
        </div>
        <div className="flex flex-col items-end justify-center gap-1">
          <div className="footer-info text-right">{contact.address}</div>
          <div className="footer-info text-right">
            <Link href={`tel:${contact.phones[0]}`}>{contact.phones[0]}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
