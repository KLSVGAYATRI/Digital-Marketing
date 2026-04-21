import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface Props { onApply: () => void; }

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Stack", href: "#analytics-core" },
  { name: "Why Python", href: "#stats" },
  { name: "Program", href: "#program" },
  { name: "Companies", href: "#companies" },
  { name: "Contact", href: "#contact" },
];

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar({ onApply }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => scrollTo(href), 50);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-3 focus:outline-none"
        >
          <img
            src="/logo.ico"
            alt="PixelWind logo"
            className="w-8 h-8 rounded-lg bg-white/10 shadow-sm ring-1 ring-white/10"
          />
          <div className="flex flex-col leading-tight text-left">
            <span
              className={`font-semibold text-base tracking-tight transition-colors ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              PixelWind
            </span>
            <span
              className={`text-xs uppercase tracking-[0.28em] transition-colors ${
                scrolled ? "text-slate-500" : "text-slate-300/80"
              }`}
            >
              Python Dev Internship
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNav(link.href)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={onApply}
            className="ml-3 px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            Apply Now
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-md"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className={`w-5 h-5 ${scrolled ? "text-slate-800" : "text-white"}`} />
          ) : (
            <Menu className={`w-5 h-5 ${scrolled ? "text-slate-800" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNav(link.href)}
                className="text-left px-3 py-2.5 rounded-md text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => { setMobileOpen(false); onApply(); }}
              className="mt-2 w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Apply Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}