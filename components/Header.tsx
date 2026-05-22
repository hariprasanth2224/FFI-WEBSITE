'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import MobileMenu from './MobileMenu';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useState } from 'react';
import { Logo } from '@/components/ui/Logo';

const navLinks = [
  { href: '#home', label: 'Home', id: 'home' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#why-ffi', label: 'Why FFI', id: 'why-ffi' },
  { href: '#how-it-works', label: 'How it works', id: 'how-it-works' },
  { href: '#programs', label: 'Programs', id: 'programs' },
  { href: '#pricing', label: 'Pricing', id: 'pricing' },
  { href: '#startup-kit', label: 'Startup Kit', id: 'startup-kit' },
  { href: '#for-schools', label: 'For Schools', id: 'for-schools' },
  { href: '#mentors', label: 'Mentors', id: 'mentors' },
  { href: '#verify', label: 'Verify Certificate', id: 'verify' },
  { href: '#blog', label: 'Blog', id: 'blog' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

const sectionIds = navLinks.map((l) => l.id);

export default function Header() {
  const activeSection = useActiveSection(sectionIds, 80);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (val) => {
    setScrolled(val > 40);
  });

  useMotionValueEvent(scrollYProgress, 'change', (val) => {
    setScrollProgress(Math.round(val * 100));
  });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.currentTarget.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ffi-border bg-ffi-bg/95 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'border-b border-ffi-border/60 bg-ffi-bg/90 backdrop-blur-xl'
      }`}
    >
      <motion.div
        className="absolute top-0 left-0 z-10 h-0.5 bg-gradient-to-r from-ffi-purple to-ffi-cyan"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="relative flex w-full items-center justify-between px-6 py-3.5 xl:px-12">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="inline-flex items-center"
        >
          <Logo isLightMode />
        </a>

        <nav className="hidden gap-1.5 lg:flex lg:text-[13px] lg:font-medium xl:text-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative rounded-lg px-3 py-2 font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-violet-300'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavDot"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ffi-cyan"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#register"
            onClick={(e) => handleNavClick(e, 'register')}
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            Register Now
          </a>
        </div>

        <MobileMenu activeSection={activeSection} />
      </div>
    </motion.header>
  );
}
