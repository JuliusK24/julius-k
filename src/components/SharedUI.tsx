/**
 * Shared UI Components – extracted from App.tsx
 * Used across all pages for design consistency.
 */

import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform, MotionValue, AnimatePresence } from 'motion/react';

/* ── Scroll-Reveal Text ── */
export function ScrollRevealText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.25"]
  });
  const words = text.split(' ');
  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return <Word key={i} range={[start, end]} progress={scrollYProgress}>{word}</Word>;
      })}
    </p>
  );
}

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number>; key?: React.Key }) {
  const opacity = useTransform(progress, range, [0.08, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em] will-change-[opacity]">
      {children}
    </motion.span>
  );
}

/* ── Glow Card (with blur-snap entry animation) ── */
export function GlowCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number; key?: React.Key }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 150, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={{ y: -4 }}
      className={`relative group md:will-change-transform ${className}`}
    >
      <div className="absolute -inset-px bg-gradient-to-b from-blue-500/20 via-indigo-500/5 to-transparent rounded-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative bg-white rounded-3xl border border-black/[0.06] h-full overflow-hidden shadow-sm group-hover:shadow-xl group-hover:shadow-blue-500/[0.08] group-hover:border-black/[0.1] transition-all duration-500">
        {children}
      </div>
    </motion.div>
  );
}

/* ── Scroll Zoom Section (blur-snap entry) ── */
export function ScrollZoomSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 150, filter: 'blur(16px)' }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className={`md:will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Page Hero (reusable for sub-pages) ── */
export function PageHero({ label, title, titleBold, subtitle }: { label: string; title: string; titleBold: string; subtitle?: string }) {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center relative pt-32 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center z-10 max-w-4xl px-8"
      >
        <p className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-blue-600 mb-6">{label}</p>
        <h1 className="text-[clamp(36px,7vw,90px)] leading-[0.95] font-display font-light tracking-tight mb-8 text-slate-400">
          {title} <span className="font-black text-slate-900">{titleBold}</span>
        </h1>
        {subtitle && (
          <p className="max-w-lg mx-auto font-sans text-[14px] leading-relaxed text-slate-500">{subtitle}</p>
        )}
      </motion.div>
    </section>
  );
}

/* ── Navbar ── */
export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference"
      >
        <Link to="/" className="font-bold tracking-tighter uppercase text-xl font-display text-white">
          J. Kampmann
        </Link>
        <div className="hidden md:flex gap-12 items-center">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`text-[10px] font-sans font-bold uppercase tracking-[0.2em] transition-colors ${
                location.pathname.startsWith(item.to)
                  ? 'text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            to="/contact"
            className="hidden md:flex items-center justify-center bg-white text-black px-6 py-3 rounded-full hover:bg-slate-200 transition-colors shadow-lg shadow-white/10"
          >
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em]">Kontakt</span>
          </Link>
        </motion.div>
        <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-slate-900 border-l border-white/10 p-8 z-[70] flex flex-col md:hidden"
            >
              <button onClick={() => setIsMenuOpen(false)} className="self-end text-white/60 hover:text-white p-2">
                <X className="w-6 h-6" />
              </button>
              <div className="flex flex-col gap-8 mt-12">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-[12px] font-sans font-bold uppercase tracking-[0.2em] transition-colors ${
                      location.pathname.startsWith(item.to)
                        ? 'text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-4 flex items-center justify-center bg-white text-black px-6 py-4 rounded-full hover:bg-slate-200 transition-colors"
                >
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em]">Kontakt</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Footer ── */
export function Footer() {
  return (
    <footer id="contact-footer" className="bg-slate-900 text-white pt-16 pb-12 flex flex-col gap-12 overflow-hidden relative z-50">
      <div className="w-full border-y border-white/10 py-6 overflow-hidden">
        <div className="flex whitespace-nowrap text-[12px] font-sans font-bold uppercase tracking-[0.5em] gap-12 opacity-80 animate-marquee text-white w-max">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12">
              <span>Fachinformatiker Systemintegration</span>
              <span className="text-blue-500">•</span>
              <span>CCNA · Kubernetes · AI</span>
              <span className="text-blue-500">•</span>
              <span>Offen für Möglichkeiten 2026</span>
              <span className="text-blue-500">•</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center max-w-[1440px] mx-auto w-full gap-8 px-8 z-10">
        <Link to="/" className="text-[24px] font-black tracking-tighter uppercase font-display text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
          J.K.
        </Link>
        <div className="flex gap-12 items-center flex-wrap justify-center">
          {[
            { label: 'Privacy Policy', to: '#' },
            { label: 'Imprint', to: '#' },
            { label: 'LinkedIn', to: 'https://linkedin.com' },
            { label: 'Instagram', to: '#' },
          ].map(link => (
            <a key={link.label} href={link.to} className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-50 hover:opacity-100 hover:text-blue-400 transition-all">
              {link.label}
            </a>
          ))}
        </div>
        <div className="text-[10px] font-sans opacity-50 tracking-wider">
          © 2026 Julius Kampmann. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
