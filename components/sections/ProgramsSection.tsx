'use client'

import { motion } from 'framer-motion'
import { Brain, Lightbulb, BarChart2, Cpu, Mic, Users2 } from 'lucide-react'

const modules = [
  { icon: Lightbulb, title: 'Intro to Startup Thinking', desc: 'Understand what problems founders solve and why startups exist.' },
  { icon: Brain, title: 'Idea Generation & Validation', desc: 'Generate dozens of ideas and test which ones are worth pursuing.' },
  { icon: BarChart2, title: 'Business Model Basics', desc: 'Learn how startups make money and structure their operations.' },
  { icon: Cpu, title: 'AI Tools for Startup Builders', desc: 'Hands-on practice with AI tools to accelerate ideation and research.' },
  { icon: Mic, title: 'Pitching & Communication', desc: 'Build storytelling confidence and pitch ideas like a pro founder.' },
  { icon: Users2, title: 'Teamwork & Execution', desc: 'Work in teams, assign roles, and ship a prototype idea together.' },
]

const outcomes = [
  'Problem discovery and opportunity mapping',
  'Rapid idea generation with real-world relevance',
  'Pitching ideas with storytelling confidence',
  'Using AI tools to support learning and building',
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function ProgramsSection() {
  return (
    <section id="programs" className="ffi-section">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow opacity-30" />
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">Programs</p>
          <h2 className="ffi-heading">
            Entrepreneurship workshops{' '}
            <span className="text-violet-400">designed for school students</span>
          </h2>
          <p className="ffi-subtext mt-5">
            Practical, activity-driven modules that help students build startup ideas, understand
            business skills, and prepare for the future of work.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-ffi-elevated via-ffi-surface to-ffi-bg p-12 text-white shadow-2xl"
          >
            <h3 className="mb-8 font-montserrat text-3xl font-black">What students learn</h3>
            <ul className="space-y-5">
              {outcomes.map((out, i) => (
                <motion.li
                  key={out}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-start gap-4 text-base leading-relaxed"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ffi-purple text-xs font-bold text-white">
                    ✓
                  </span>
                  <span className="text-slate-200">{out}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-400">Duration</p>
              <p className="font-montserrat text-4xl font-black text-violet-300">2–3 Hours</p>
              <p className="mt-1 text-slate-300">Activity-based workshop format</p>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4"
          >
            {modules.map((mod) => {
              const Icon = mod.icon
              return (
                <motion.div
                  key={mod.title}
                  variants={item}
                  whileHover={{ x: 6, boxShadow: '0 0 32px rgba(108, 78, 242, 0.15)' }}
                  className="flex items-start gap-5 rounded-2xl border border-ffi-border bg-ffi-surface p-6 transition-all duration-200"
                >
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-montserrat font-bold text-white">{mod.title}</h4>
                    <p className="text-sm leading-relaxed text-slate-400">{mod.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-ffi-border bg-ffi-surface p-10 md:flex-row"
        >
          <div>
            <h3 className="font-montserrat text-2xl font-black text-white">
              Build skills. Earn certificates. Get founder feedback.
            </h3>
            <p className="mt-2 text-slate-400">
              Every student leaves with a certificate and a stronger understanding of how startups work.
            </p>
          </div>
          <a href="#register" className="shrink-0">
            <button className="btn-primary">Join the Next Batch</button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
