"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "SOBRE", href: "#about" },
    { name: "CLIENTES", href: "#clientes" },
    { name: "CREATORS", href: "#creators" },
    { name: "CONTATO", href: "#contato" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 bg-black z-[100] transition-all duration-300 ${isScrolled ? "shadow-sm" : ""
        } md:border-0 border-b border-white/10`}
    >
      <div className="max-w-[1280px] mx-auto px-8 h-[105px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 h-full">
          <img
            src="/dripp-logo.png"
            alt="Dripp"
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 ml-32">
          <div className="flex flex-1 items-center space-x-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex-1 group relative h-10 flex items-center justify-start text-[12px] font-bold tracking-[0.1em] text-white transition-colors duration-300 hover:text-white/70"
              >
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-white hover:bg-white/10 rounded-md transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden absolute top-[105px] left-0 w-full bg-black border-t border-white/10 transition-all duration-300 ease-in-out ${isMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
      >
        <div className="px-8 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block text-xs font-bold tracking-widest text-white hover:text-white/70 transition-colors py-2 uppercase"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>

    </nav>
  );
};

export default Navbar;