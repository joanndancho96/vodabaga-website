import { useEffect, useState } from "react";
import { CtaButton } from "./CtaButton";
import { GUEST_HUB_URL } from "@/lib/site";
import logo from "@/assets/logo.png";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Rooms", href: "#rooms" },
  { label: "Dining", href: "#dining" },
  { label: "Explore Baga", href: "#explore" },
  { label: "Journal", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-primary/10 bg-background/70 shadow-soft backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center" aria-label="Voda Baga home">
          <img
            src={logo}
            alt="Voda Baga — Penthouse, Rooms, Pool & Bar"
            width={1959}
            height={965}
            className="h-11 w-auto lg:h-12"
          />
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                scrolled ? "text-heading/80" : "text-background/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <CtaButton href={GUEST_HUB_URL} className="hidden sm:inline-flex">
            Book Your Stay
          </CtaButton>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
              scrolled ? "text-heading" : "text-background"
            }`}
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-6 bg-current" />
              <span className="h-0.5 w-6 bg-current" />
              <span className="h-0.5 w-4 bg-current" />
            </span>
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-border/60 bg-background/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-heading/85"
              >
                {link.label}
              </a>
            ))}
            <CtaButton
              href={GUEST_HUB_URL}
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              Book Your Stay
            </CtaButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
