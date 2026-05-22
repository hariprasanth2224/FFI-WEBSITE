'use client'

import { motion } from 'framer-motion'
import { Clock, ArrowRight, TrendingUp, Users, BookOpen } from 'lucide-react'
import Link from 'next/link'

const posts = [
  {
    category: 'Startup Skills',
    title: '5 Startup Skills Every Student Should Learn',
    excerpt: 'From problem discovery to pitching, these skills help students think like founders and build solutions that matter.',
    href: '/blog/skills',
    readTime: '4 min read',
    icon: TrendingUp,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    category: 'Schools & Innovation',
    title: 'How Schools Can Boost Student Innovation',
    excerpt: 'Practical ways schools can introduce entrepreneurship, maker culture, and design thinking into everyday learning.',
    href: '/blog/schools',
    readTime: '5 min read',
    icon: Users,
    color: 'from-ffi-purple to-ffi-cyan',
  },
  {
    category: 'Idea Building',
    title: "A Student's Guide to Building a Startup Idea",
    excerpt: 'Learn how to choose the right problem, validate your idea and take it from a concept to a real project.',
    href: '/blog/ideas',
    readTime: '6 min read',
    icon: BookOpen,
    color: 'from-emerald-500 to-teal-500',
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } }
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

export default function BlogSection() {
  return (
    <section id="blog" className="ffi-section">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow opacity-30" />
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="ffi-label">Blog & Resources</p>
            <h2 className="ffi-heading">
              Startup articles, tips <span className="text-violet-400">& student stories</span>
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">
              Explore resources designed for young founders, school leaders and parents who want to
              support early entrepreneurship.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ffi-border px-6 py-3 text-sm font-semibold text-violet-300 transition-all hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
          >
            View all posts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 lg:grid-cols-3"
        >
          {posts.map((post) => {
            const Icon = post.icon
            return (
              <motion.div key={post.title} variants={card}>
                <Link
                  href={post.href}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ffi-border bg-ffi-surface shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/30 hover:shadow-glow"
                >
                  <div
                    className={`relative flex items-end bg-gradient-to-br ${post.color} p-8`}
                    style={{ minHeight: 140 }}
                  >
                    <div className="absolute right-6 top-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-sm">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="mb-3 font-montserrat text-xl font-bold leading-snug text-white transition-colors duration-200 group-hover:text-violet-300">
                      {post.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-slate-400">{post.excerpt}</p>

                    <div className="mt-6 flex items-center justify-between border-t border-ffi-border pt-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 transition-all duration-200 group-hover:gap-2.5">
                        Read more
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
