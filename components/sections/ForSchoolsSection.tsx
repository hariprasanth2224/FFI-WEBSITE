'use client'

import { motion } from 'framer-motion'
import { School, Award, Users, TrendingUp, ArrowRight } from 'lucide-react'
import SchoolInquiryForm from '@/components/forms/SchoolInquiryForm'

const benefits = [
  { icon: School, title: 'Custom School Sessions', desc: 'Tailored for Grades 10–12 with curriculum-aligned content.' },
  { icon: Award, title: 'Certificate & Verification', desc: 'Every student gets a QR-verified certificate on completion.' },
  { icon: Users, title: 'Founder-Led Workshops', desc: 'Real startup founders teach practical entrepreneurship skills.' },
  { icon: TrendingUp, title: 'Mentorship Opportunities', desc: 'Alumni mentorship and showcase opportunities for standout students.' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function ForSchoolsSection() {
  return (
    <section id="for-schools" className="ffi-section-alt">
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">For Schools</p>
          <h2 className="ffi-heading">
            Partner with FFI to bring <span className="text-violet-400">entrepreneurship</span> to your students
          </h2>
          <p className="ffi-subtext mt-5">
            School partnerships help young learners gain startup skills, think creatively, and build
            real-world confidence that lasts a lifetime.
          </p>
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="mb-6 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-ffi-elevated via-ffi-surface to-ffi-bg p-10 text-white">
              <h3 className="mb-4 font-montserrat text-2xl font-black">Benefits for your school</h3>
              <p className="leading-relaxed text-slate-300">
                Enhance student engagement, support career readiness, and demonstrate your
                institution&apos;s commitment to future-ready learning. FFI provides everything — content,
                mentors, materials, and certificates.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-violet-300">
                <ArrowRight className="h-4 w-4" />
                Zero prep work for teachers
              </div>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {benefits.map((b) => {
                const Icon = b.icon
                return (
                  <motion.div
                    key={b.title}
                    variants={item}
                    whileHover={{ y: -4, boxShadow: '0 0 32px rgba(108, 78, 242, 0.15)' }}
                    className="rounded-2xl border border-ffi-border bg-ffi-elevated p-6 transition-all duration-200"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mb-1 font-montserrat text-sm font-bold text-white">{b.title}</h4>
                    <p className="text-xs leading-relaxed text-slate-400">{b.desc}</p>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="ffi-card"
          >
            <h3 className="mb-2 font-montserrat text-2xl font-bold text-white">Get in touch</h3>
            <p className="mb-8 text-sm leading-relaxed text-slate-400">
              Fill out the partnership form and our team will reach out with a tailored program proposal within 24 hours.
            </p>
            <SchoolInquiryForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
