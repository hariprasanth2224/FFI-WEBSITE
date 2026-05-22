'use client'

import { motion } from 'framer-motion'
import { Target, BookOpen, Eye } from 'lucide-react'

const cards = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To build a new generation of problem-solvers by teaching school students how to think like founders, validate ideas, launch projects and lead with confidence.',
    color: 'from-violet-500 to-indigo-600',
  },
  {
    icon: BookOpen,
    title: 'Our Story',
    description:
      'Started as a passion project for school entrepreneurship, FFI now partners with schools, mentors and founders to deliver activity-based startup workshops that make learning meaningful and memorable.',
    color: 'from-ffi-purple to-ffi-cyan',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'We envision a future where every student has access to founder-led learning, practical skills, and mentorship that turns ideas into impact.',
    color: 'from-emerald-500 to-teal-600',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

export default function AboutSection() {
  return (
    <section id="about" className="ffi-section-alt">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow opacity-40" />
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">About FFI</p>
          <h2 className="ffi-heading">
            Empowering Young Founders{' '}
            <span className="gradient-text">
              Across India
            </span>
          </h2>
          <p className="ffi-subtext mt-6">
            Future Founders Institute is a startup lab for school students that brings
            entrepreneurship education, mentorship, and real-world project learning into classrooms
            and communities.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-24 grid gap-8 lg:grid-cols-3"
        >
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                variants={item}
                whileHover={{ y: -8, boxShadow: '0 0 40px rgba(108, 78, 242, 0.2)' }}
                className="ffi-card group relative overflow-hidden hover:border-violet-500/30"
              >
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-4 font-montserrat text-2xl font-bold text-white">{card.title}</h3>
                <p className="leading-relaxed text-slate-400">{card.description}</p>
                <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-violet-500/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
