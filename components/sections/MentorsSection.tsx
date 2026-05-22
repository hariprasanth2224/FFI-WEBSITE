'use client'

import { motion } from 'framer-motion'

const mentors = [
  {
    name: 'Priya Nair',
    role: 'Founder & Mentor',
    company: 'Innovate Labs',
    bio: 'Serial entrepreneur with 10+ years building product startups. Passionate about unlocking potential in young founders.',
    tags: ['Product', 'Fundraising', 'EdTech'],
  },
  {
    name: 'Arjun Shah',
    role: 'Startup Coach',
    company: 'GrowthVerse',
    bio: 'Helps early-stage founders validate ideas and build growth engines. Has mentored 50+ startups across India.',
    tags: ['Growth', 'Validation', 'GTM'],
  },
  {
    name: 'Sanya Mehta',
    role: 'Product Leader',
    company: 'ScaleUp',
    bio: 'Former product lead at multiple SaaS companies. Expert in design thinking and customer discovery for student entrepreneurs.',
    tags: ['Design Thinking', 'SaaS', 'Pitching'],
  },
  {
    name: 'Rahul Verma',
    role: 'Angel Investor',
    company: 'Horizon Ventures',
    bio: 'Backs student-founded ventures. Loves helping young entrepreneurs understand what investors really look for.',
    tags: ['Investing', 'Finance', 'Strategy'],
  },
  {
    name: 'Deepa Krishnan',
    role: 'Marketing Expert',
    company: 'BrandSpark',
    bio: 'Built marketing engines for 20+ D2C brands. Teaches students how to tell their story and build an audience.',
    tags: ['Marketing', 'Branding', 'D2C'],
  },
  {
    name: 'Karan Mehta',
    role: 'Tech Entrepreneur',
    company: 'CodeForge',
    bio: 'Full-stack founder who believes every student can build something real with the right mentorship and tools.',
    tags: ['Tech', 'No-Code', 'AI Tools'],
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function MentorsSection() {
  return (
    <section id="mentors" className="ffi-section relative overflow-hidden">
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
          <p className="ffi-label">Mentors</p>
          <h2 className="ffi-heading">
            Learn from founders, product leaders{' '}
            <span className="gradient-text">
              and startup experts
            </span>
          </h2>
          <p className="ffi-subtext mt-5">
            Meet the mentor network that supports students with feedback, coaching, and real-world
            startup perspective.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {mentors.map((mentor) => {
            const initials = mentor.name.split(' ').map((p) => p[0]).join('')
            return (
              <motion.div
                key={mentor.name}
                variants={card}
                whileHover={{ y: -8, boxShadow: '0 0 40px rgba(108, 78, 242, 0.2)' }}
                className="group relative overflow-hidden rounded-3xl border border-ffi-border bg-ffi-surface/80 p-8 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30"
              >
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 font-montserrat text-xl font-black text-white shadow-lg">
                    {initials}
                  </div>

                  <h3 className="mb-1 font-montserrat text-xl font-bold text-white">{mentor.name}</h3>
                  <p className="mb-1 text-sm font-semibold text-violet-300">{mentor.role}</p>
                  <p className="mb-4 text-sm text-slate-400">{mentor.company}</p>
                  <p className="mb-6 text-sm leading-relaxed text-slate-300">{mentor.bio}</p>

                  <div className="flex flex-wrap gap-2">
                    {mentor.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ffi-border bg-ffi-elevated px-3 py-1 text-xs text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="mb-4 text-slate-400">Want to become an FFI mentor?</p>
          <a href="#contact">
            <button className="btn-outline">Apply to Mentor</button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
