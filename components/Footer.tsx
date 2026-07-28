import { useState } from "react";
import { GraduationCap, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(true);
      setTimeout(() => setError(false), 3000);
      return;
    }

    setSubmitted(true);
    setEmail("");
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#" className="flex items-center space-x-2.5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white">
                <GraduationCap className="w-5.5 h-5.5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                EduNova Academy
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              EduNova Academy is a premier private educational institution empowering students with cutting-edge industry skills, expert mentorship, and global placement opportunities.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2.5 rounded-lg bg-slate-800 hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V2h-3a4 4 0 00-4 4v2z"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-slate-800 hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-slate-800 hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center" aria-label="Instagram">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-slate-800 hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center" aria-label="Linkedin">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-slate-800 hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center" aria-label="Youtube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column 1: Courses */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Courses</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#courses" onClick={(e) => handleLinkClick(e, "#courses")} className="hover:text-white transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => handleLinkClick(e, "#courses")} className="hover:text-white transition-colors">
                  Artificial Intelligence
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => handleLinkClick(e, "#courses")} className="hover:text-white transition-colors">
                  Data Science
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => handleLinkClick(e, "#courses")} className="hover:text-white transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => handleLinkClick(e, "#courses")} className="hover:text-white transition-colors">
                  Cyber Security
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 2: Admissions */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Admissions</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#admission" onClick={(e) => handleLinkClick(e, "#admission")} className="hover:text-white transition-colors">
                  Apply Online
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => handleLinkClick(e, "#pricing")} className="hover:text-white transition-colors">
                  Tuition Plans
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, "#about")} className="hover:text-white transition-colors">
                  Scholarships
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => handleLinkClick(e, "#faq")} className="hover:text-white transition-colors">
                  Admission Policy
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} className="hover:text-white transition-colors">
                  Schedule Campus Tour
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 3: Resources */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Newsletter</h3>
            <p className="text-sm text-slate-400">
              Subscribe to stay updated with campus news, course discounts, and educational events.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-800 text-white placeholder-slate-500 border focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                    error ? "border-red-500" : "border-slate-700 focus:border-slate-500"
                  }`}
                />
                <button
                  type="submit"
                  className="flex items-center justify-center p-3 rounded-xl bg-primary hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-full left-0 mt-2 flex items-center space-x-2 text-emerald-400 text-xs font-semibold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Subscription successful! Thank you.</span>
                  </motion.div>
                )}
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-full left-0 mt-2 text-red-400 text-xs font-semibold"
                  >
                    Please enter a valid email address.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        <hr className="border-slate-800 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} EduNova Academy. All rights reserved. Made with love for premium learning.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
