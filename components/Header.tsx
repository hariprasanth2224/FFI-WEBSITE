'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import MobileMenu from './MobileMenu';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/startup-kit', label: 'Startup Kit' },
  { href: '/for-schools', label: 'For Schools' },
  { href: '/mentors', label: 'Mentors' },
  { href: '/verify', label: 'Verify Certificate' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/register', label: 'Register' }
];

export default function Header() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="sticky top-0 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8 relative">
        <Link href="/" className="inline-flex items-center gap-3 text-2xl font-extrabold tracking-tight text-ffiNavy">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ffiGold text-white">FF</span>
          I
        </Link>
        <nav className="hidden gap-6 md:flex md:text-sm md:font-medium">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="transition hover:text-ffiGold">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link href="/contact" className="rounded-full bg-ffiGold px-5 py-3 text-sm font-semibold text-ffiNavy shadow-glow transition hover:shadow-soft">
            Book Workshop
          </Link>
        </div>
        <MobileMenu />
      </div>
    </motion.header>
  );
}
