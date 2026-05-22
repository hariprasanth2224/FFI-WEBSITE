'use client'

import React from 'react'
import { SOCIAL_LINKS, CONTACT_INFO } from '@/config/constants'
import { Logo } from '@/components/ui/Logo'

export const Footer = () => {
  return (
    <footer className="relative border-t border-ffi-border bg-ffi-bg py-12 text-white">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow opacity-50" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="mb-6">
              <Logo isLightMode />
            </div>
            <p className="text-sm text-slate-400">
              Building future entrepreneurs through hands-on startup education for school students.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-montserrat font-bold text-violet-300">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '#about', label: 'About Us' },
                { href: '#programs', label: 'Programs' },
                { href: '#pricing', label: 'Pricing' },
                { href: '#blog', label: 'Blog' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-ffi-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-montserrat font-bold text-violet-300">Resources</h4>
            <ul className="space-y-2">
              {[
                { href: '#for-schools', label: 'For Schools' },
                { href: '#mentors', label: 'Mentors' },
                { href: '#verify', label: 'Verify Certificate' },
                { href: '#startup-kit', label: 'Startup Kit' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-ffi-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-montserrat font-bold text-violet-300">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-slate-400">
                <span className="font-semibold text-slate-300">Email:</span> {CONTACT_INFO.email}
              </li>
              <li className="text-slate-400">
                <span className="font-semibold text-slate-300">Phone:</span> {CONTACT_INFO.phone}
              </li>
              <li className="text-slate-400">
                <span className="font-semibold text-slate-300">Location:</span> {CONTACT_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-8 border-t border-ffi-border pt-8">
          <h4 className="mb-4 font-montserrat font-bold text-violet-300">Follow Us</h4>
          <div className="flex gap-4">
            {[
              { href: SOCIAL_LINKS.instagram, label: 'Instagram' },
              { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
              { href: SOCIAL_LINKS.youtube, label: 'YouTube' },
              { href: SOCIAL_LINKS.twitter, label: 'Twitter' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-ffi-cyan"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-ffi-border pt-8 text-sm text-slate-500 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Future Founders Institute. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#privacy" className="transition-colors hover:text-violet-300">
              Privacy Policy
            </a>
            <a href="#terms" className="transition-colors hover:text-violet-300">
              Terms of Service
            </a>
          </div>
          <p className="mt-4 text-xs md:mt-0">An initiative by Cookdin Pvt Ltd</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
