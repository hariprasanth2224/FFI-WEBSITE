'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import ContactForm from '@/components/forms/ContactForm'
import { CONTACT_INFO, SOCIAL_LINKS } from '@/config/constants'

const contactDetails = [
  { icon: Mail, label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { icon: Phone, label: 'Phone', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}` },
  { icon: MessageCircle, label: 'WhatsApp', value: CONTACT_INFO.whatsapp, href: SOCIAL_LINKS.whatsapp },
  { icon: MapPin, label: 'Address', value: CONTACT_INFO.address, href: '#' },
]

export default function ContactSection() {
  return (
    <section id="contact" className="ffi-section-alt">
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">Contact</p>
          <h2 className="ffi-heading">
            Get in touch with <span className="text-violet-400">the FFI team</span>
          </h2>
          <p className="ffi-subtext mt-5">
            Have a question about programs, partnerships, or registrations? Send us a message and
            we&apos;ll respond quickly.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-5 lg:col-span-2"
          >
            <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-ffi-elevated via-ffi-surface to-ffi-bg p-10 text-white">
              <h3 className="mb-6 font-montserrat text-2xl font-black">Contact Details</h3>
              <div className="space-y-5">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon
                  return (
                    <a key={detail.label} href={detail.href} className="group flex items-start gap-4">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 transition group-hover:bg-ffi-purple group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="mb-0.5 text-xs uppercase tracking-wider text-slate-400">{detail.label}</p>
                        <p className="text-sm font-medium text-white transition group-hover:text-ffi-cyan">
                          {detail.value}
                        </p>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-ffi-border bg-ffi-elevated p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Response Time</p>
              <p className="font-montserrat text-2xl font-black text-white">Within 24 hrs</p>
              <p className="mt-1 text-sm text-slate-400">We reply to every message personally</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="ffi-card lg:col-span-3"
          >
            <h3 className="mb-2 font-montserrat text-2xl font-bold text-white">Send us a message</h3>
            <p className="mb-8 text-sm leading-relaxed text-slate-400">
              Whether it&apos;s about a workshop, partnership, or just wanting to know more — we&apos;re here.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
