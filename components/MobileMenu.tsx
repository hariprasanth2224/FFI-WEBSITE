'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
  { href: '#register', label: 'Register', id: 'register' },
];

interface MobileMenuProps {
  activeSection?: string;
}

export default function MobileMenu({ activeSection }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.currentTarget.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      setIsOpen(false);
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 200);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center rounded-xl border border-ffi-border p-2.5 text-slate-300 transition hover:bg-white/5 lg:hidden"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-full left-0 right-0 z-40 border-b border-ffi-border bg-ffi-bg/98 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex max-h-[80vh] flex-col gap-1 overflow-y-auto p-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-violet-500/15 font-semibold text-violet-300'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ffi-cyan" />
                    )}
                    {link.label}
                  </a>
                );
              })}

              <div className="mt-3 border-t border-ffi-border pt-3">
                <a
                  href="#register"
                  onClick={(e) => handleNavClick(e, 'register')}
                  className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-glow transition-all hover:shadow-[0_0_28px_rgba(108,78,242,0.45)]"
                >
                  Register Now
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
