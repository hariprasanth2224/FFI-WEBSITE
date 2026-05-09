'use client'

import React from 'react'
import Link from 'next/link'
import { SOCIAL_LINKS, CONTACT_INFO } from '@/config/constants'

export const Footer = () => {
  return (
    <footer className="bg-primary-navy text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent-gold rounded-full flex items-center justify-center">
                <span className="text-primary-navy font-montserrat font-bold">F</span>
              </div>
              <span className="font-montserrat font-bold text-lg">FFI</span>
            </div>
            <p className="text-gray-300 text-sm">
              Building future entrepreneurs through hands-on startup education for school students.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-montserrat font-bold text-accent-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/programs', label: 'Programs' },
                { href: '/pricing', label: 'Pricing' },
                { href: '/blog', label: 'Blog' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-accent-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-montserrat font-bold text-accent-gold mb-4">Resources</h4>
            <ul className="space-y-2">
              {[
                { href: '/for-schools', label: 'For Schools' },
                { href: '/mentors', label: 'Mentors' },
                { href: '/verify', label: 'Verify Certificate' },
                { href: '/startup-kit', label: 'Startup Kit' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-accent-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat font-bold text-accent-gold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">
                <span className="font-semibold">Email:</span> {CONTACT_INFO.email}
              </li>
              <li className="text-gray-300">
                <span className="font-semibold">Phone:</span> {CONTACT_INFO.phone}
              </li>
              <li className="text-gray-300">
                <span className="font-semibold">Location:</span> {CONTACT_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <h4 className="font-montserrat font-bold text-accent-gold mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent-gold transition-colors">
              Instagram
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent-gold transition-colors">
              LinkedIn
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent-gold transition-colors">
              YouTube
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent-gold transition-colors">
              Twitter
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2024 Future Founders Institute. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-accent-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent-gold transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="mt-4 md:mt-0 text-xs">An initiative by Cookdin Pvt Ltd</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
