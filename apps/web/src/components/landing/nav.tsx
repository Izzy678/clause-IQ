"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  { label: "About", href: "#about" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a href="#" className="font-serif text-xl tracking-tight text-primary-text">
          ClauseIQ
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-secondary-text transition-colors duration-300 hover:text-primary-text"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#product"
          className="rounded-full bg-primary-text px-5 py-2 text-sm font-medium text-background transition-all duration-300 hover:bg-primary-text/85"
        >
          Try ClauseIQ
        </a>
      </nav>
    </header>
  );
}
