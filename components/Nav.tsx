"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { brand } from "@/lib/data";
import Link from "next/link";

const links = [
  { href: "#rooms", label: "Otaqlar" },
  { href: "#pricing", label: "Qiymətlər" },
  { href: "#amenities", label: "Xidmətlər" },
  { href: "#contact", label: "Əlaqə" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav>
      <div className="flex w-full items-center justify-between 2xl:mx-auto 2xl:max-w-[1600px]">
        <Logo />

        <div className="nav-links hidden md:flex lg:gap-9">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link className="nav-book hidden md:inline-flex" href="#reservation">
          Rezervasiya Et
        </Link>

        <button
          type="button"
          className="md:hidden text-2xl leading-none text-navy cursor-pointer hover:scale-3d"
          aria-label="Menyunu aç"
          id="mobile-nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav-sidebar"
          onClick={() => {
            console.log("Opening sidebar");
            setOpen(true);
          }}
        >
          ☰
        </button>
      </div>

      <Sidebar open={open} onClose={() => setOpen(false)} />
    </nav>
  );
}

function Logo() {
  return (
    <div className="logo">
      <Link href="/" className="flex items-center gap-2">
        <Image src={brand.logo} alt={brand.name} width={46} height={46} />
        <div className="logo-text">
          Baku <span>Smile</span> Hostel
        </div>
      </Link>
    </div>
  );
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  console.log("Sidebar open:", open);
  return (
    <div
      id="mobile-nav-sidebar"
      className={`fixed inset-0 z-200 md:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-navy/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        className={`absolute top-0 right-0 flex h-full w-64 max-w-[80vw] flex-col gap-2 bg-white p-6 shadow-lg transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          className="mb-4 self-end text-2xl leading-none text-navy"
          aria-label="Menyunu bağla"
          onClick={onClose}
        >
          ×
        </button>
        <div className="nav-links flex-col items-start">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={onClose}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          className="nav-book mt-4 text-center"
          href="#reservation"
          onClick={onClose}
        >
          Rezervasiya Et
        </Link>
      </div>
    </div>
  );
}
