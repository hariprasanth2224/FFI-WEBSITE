'use client'

import { motion } from 'framer-motion'
import { Package, BookOpen, CheckSquare, Presentation, Bot, BadgeCheck } from 'lucide-react'

const kitItems = [
  { icon: BookOpen, title: 'Founder Workbook', desc: 'Templates and guided exercises for every stage of the startup journey.' },
  { icon: CheckSquare, title: 'Idea Validation Checklist', desc: 'A proven framework to test whether your idea is worth building.' },
  { icon: Presentation, title: 'Pitch Deck Guide', desc: 'Student-friendly slides and storytelling structure for your first pitch.' },
  { icon: Bot, title: 'AI Tool Access', desc: 'Learning aids and AI tool walkthrough for research, ideation and writing.' },
  { icon: BadgeCheck, title: 'Certificate Prep Kit', desc: 'Everything you need to present, get evaluated and earn your certificate.' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function StartupKitSection() {
  return (
    <section id="startup-kit" className="ffi-section-alt">
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">Startup Kit</p>
          <h2 className="ffi-heading">
            Premium toolkit for <span className="text-violet-400">student founders</span>
          </h2>
          <p className="ffi-subtext mt-5">
            Every registered student receives a premium startup kit designed to support ideation,
            prototyping, and pitching.
          </p>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5"
          >
            {kitItems.map((kit) => {
              const Icon = kit.icon
              return (
                <motion.div
                  key={kit.title}
                  variants={item}
                  whileHover={{ x: 6, boxShadow: '0 0 32px rgba(108, 78, 242, 0.15)' }}
                  className="flex items-start gap-5 rounded-2xl border border-ffi-border bg-ffi-surface p-6 transition-all duration-200"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-md">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-montserrat font-bold text-white">{kit.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{kit.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-ffi-elevated via-ffi-surface to-ffi-bg p-14 text-white shadow-2xl"
          >
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-500/20 blur-2xl" />
            <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-cyan-500/10 blur-2xl" />

            <div className="relative">
              <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/20">
                <Package className="h-8 w-8 text-violet-300" />
              </div>
              <h3 className="mb-4 font-montserrat text-3xl font-black">Launch with confidence</h3>
              <p className="mb-8 leading-relaxed text-slate-300">
                The Startup Kit is built to give students the tools they need to go from idea to
                presentation in a structured way. No experience required — just curiosity and drive.
              </p>

              <div className="mb-10 space-y-3">
                {['Included in Premium & Advanced plans', 'Physical + digital resources', 'Mentor-guided usage sessions'].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/30 text-xs text-violet-300">
                      ✓
                    </span>
                    {point}
                  </div>
                ))}
              </div>

              <a href="#register">
                <button className="btn-primary">Reserve Your Kit</button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
