"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Why Us", href: "#why-us" },
  { name: "Faculty", href: "#faculty" },
  { name: "Success", href: "#success" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky style when scrolled > 20px
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-primary via-blue-500 to-accent transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isScrolled
            ? "translate-y-2"
            : "translate-y-0"
        }`}
      >
        <div
          className={`w-full rounded-2xl transition-all duration-300 border ${
            isScrolled
              ? "bg-white/80 backdrop-blur-md shadow-md border-slate-200/80 py-3"
              : "bg-transparent border-transparent py-5"
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2.5 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                <GraduationCap className="w-5.5 h-5.5" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 bg-clip-text text-transparent">
                EduNova
              </span>
            </a>

            {/* Desktop Navigation links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-[14px] font-semibold text-slate-600 hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="#admission"
                onClick={(e) => handleLinkClick(e, "#admission")}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-indigo-700 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden mt-2 w-full bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden"
            >
              <div className="px-5 py-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:text-primary hover:bg-slate-50 transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
                <hr className="border-slate-100" />
                <a
                  href="#admission"
                  onClick={(e) => handleLinkClick(e, "#admission")}
                  className="flex items-center justify-center w-full py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary to-secondary shadow-md"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
