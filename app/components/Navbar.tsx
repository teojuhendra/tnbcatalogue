"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useActiveSection } from "@/app/hooks/use-active-section";

const navItems = [
  { label: "Home", href: "home" },
  { label: "Categories", href: "categories" },
  { label: "About", href: "about" },
  { label: "Services", href: "services" },
  { label: "Contact", href: "contact" },
];

export default function Navbar() {
  const activeSection = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [animateLogo, setAnimateLogo] = useState(false);
  const [animateHeader, setAnimateHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const newScrolled = window.scrollY > 20;
      if (newScrolled !== scrolled) {
        setAnimateLogo(true);
        setAnimateHeader(true);
        setTimeout(() => {
          setAnimateLogo(false);
          setAnimateHeader(false);
        }, 600);
      }
      setScrolled(newScrolled);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        scrolled
          ? "bg-white/70 backdrop-blur-lg shadow-sm py-6 max-w-4xl left-0 right-0 mx-auto rounded-full my-4 transition-all"
          : "bg-transparent py-5"
      } ${
        animateHeader && !scrolled
          ? "animate-[zoomOut_0.6s_cubic-bezier(0.34,1.56,0.64,1)]"
          : animateHeader && scrolled
            ? "animate-[zoomIn_0.6s_cubic-bezier(0.34,1.56,0.64,1)]"
            : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="#home"
          className={`${scrolled ? "bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent text-xl font-bold" : "text-xl font-bold text-white"} ${
            animateLogo
              ? "animate-[bounceHorizontal_0.6s_cubic-bezier(0.34,1.56,0.64,1)]"
              : ""
          }`}
        >
          tnb Co.
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;

            const handleScroll = () => {
              const element = document.getElementById(item.href);

              if (!element) return;

              element.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            };

            return (
              <button
                key={item.href}
                onClick={handleScroll}
                className={`text-sm cursor-pointer font-medium transition-colors duration-200 ${
                  !scrolled
                    ? isActive
                      ? "text-white"
                      : "text-gray-300 hover:text-white"
                    : isActive
                      ? "text-black"
                      : "text-gray-500 hover:text-black"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
