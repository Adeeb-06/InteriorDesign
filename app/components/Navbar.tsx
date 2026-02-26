"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/#process", label: "Process" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-warm-white/95 backdrop-blur-md border-b border-taupe py-4"
          : "bg-warm-white/0 border-b border-transparent py-7"
      }`}
    >
      <div className="max-w-7xl mx-auto px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-[22px] font-medium tracking-[0.06em] no-underline text-charcoal transition-colors duration-300"
        >
          LUMA <span className="text-gold font-light">Interiors</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[13px] font-normal tracking-[0.14em] uppercase no-underline text-stone hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="font-sans text-[12px] font-medium tracking-[0.16em] uppercase no-underline px-6 py-2.5 border bg-charcoal text-warm-white border-charcoal hover:bg-transparent hover:text-charcoal transition-all duration-300"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-0 cursor-pointer p-1"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-6 h-px bg-charcoal transition-all duration-300"
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-warm-white px-12 py-6 border-t border-taupe flex flex-col gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-[12px] font-normal tracking-[0.14em] uppercase text-stone no-underline hover:text-charcoal transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="font-sans text-[12px] font-medium tracking-[0.16em] uppercase no-underline px-5 py-3 text-center bg-charcoal text-warm-white hover:bg-transparent hover:text-charcoal border border-charcoal transition-all duration-300"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
