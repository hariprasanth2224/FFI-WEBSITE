'use client'

import { motion } from 'framer-motion'
import StudentRegistrationForm from '@/components/forms/StudentRegistrationForm'
import { Rocket, ArrowRight, MessageSquare } from 'lucide-react'

const highlights = [
  'Workshop seat guaranteed on registration',
  'Premium Startup Kit included (Premium & Advanced)',
  'QR-verified certificate upon completion',
  'Mentorship and founder feedback sessions',
]

export default function RegisterSection() {
  return (
    <section id="register" className="ffi-section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow" />
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">Register</p>
          <h2 className="ffi-heading">
            Student &{' '}
            <span className="gradient-text">
              School Registration
            </span>
          </h2>
          <p className="ffi-subtext mt-5">
            Register your student for the next workshop or submit a school partnership inquiry to
            bring FFI to your campus.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="rounded-3xl border border-ffi-border bg-ffi-surface/80 p-8 backdrop-blur-sm">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20">
                <Rocket className="h-7 w-7 text-violet-300" />
              </div>
              <h3 className="mb-4 font-montserrat text-2xl font-black text-white">
                What you get when you register
              </h3>
              <ul className="space-y-4">
                {highlights.map((h, i) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/30 text-xs font-bold text-violet-300">
                      ✓
                    </span>
                    <span className="text-sm leading-relaxed text-slate-300">{h}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-ffi-border bg-ffi-surface/80 p-8 backdrop-blur-sm">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <MessageSquare className="h-5 w-5 text-violet-300" />
              </div>
              <h4 className="mb-3 font-montserrat font-bold text-white">Need school enrollment support?</h4>
              <p className="mb-5 text-sm leading-relaxed text-slate-400">
                For bulk registration and school programs, reach out directly through the partnership
                page or contact form.
              </p>
              <a
                href="#for-schools"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-all duration-200 hover:gap-3"
              >
                View School Partnership
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="ffi-card lg:col-span-3"
          >
            <h3 className="mb-2 font-montserrat text-2xl font-bold text-white">Student Program Registration</h3>
            <p className="mb-8 text-sm leading-relaxed text-slate-400">
              Fill in the details to reserve a seat in our next entrepreneurship workshop. Students
              receive a verified certificate on completion.
            </p>
            <StudentRegistrationForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
