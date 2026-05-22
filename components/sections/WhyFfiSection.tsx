'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import ParticlesBackground from '@/components/why-ffi/ParticlesBackground'
import MetricCard from '@/components/why-ffi/MetricCard'
import RotatingAnalyticsHub from '@/components/why-ffi/RotatingAnalyticsHub'
import CyclingFfiHeadline from '@/components/why-ffi/CyclingFfiHeadline'

const METRICS = [
  {
    title: 'Tamil Nadu School Students',
    counter: { target: 1.3, decimals: 1, suffix: 'Cr+', duration: 4200, startDelay: 0 },
    description: 'Students across Tamil Nadu schools',
    trend: 'up' as const,
    trendLabel: '+2.1% YoY enrollment',
  },
  {
    title: 'Startup Exposure',
    counter: { target: 3, prefix: '<', suffix: '%', duration: 3800, startDelay: 200 },
    description: 'Students exposed to entrepreneurship education',
    trend: 'down' as const,
    trendLabel: 'Critical gap in schools',
  },
  {
    title: 'Student Innovators by 2030',
    counter: { target: 5, suffix: 'X Growth', duration: 4000, startDelay: 400 },
    description: 'Expected rise in student-led innovation',
    trend: 'up' as const,
    trendLabel: 'Projected ecosystem surge',
  },
  {
    title: 'AI + Startup Future',
    counter: { target: 92, suffix: '%', duration: 4500, startDelay: 600 },
    description: 'Future careers requiring innovation & AI skills',
    trend: 'up' as const,
    trendLabel: 'Skills demand accelerating',
  },
]

export default function WhyFfiSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.12, triggerOnce: true })

  const setSectionRef = (node: HTMLElement | null) => {
    sectionRef.current = node
    inViewRef(node)
  }

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 20 })
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <section
      id="why-ffi"
      ref={setSectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-ffi-bg py-28 font-inter"
    >
      <div className="pointer-events-none absolute inset-0 bg-analytics-mesh" />
      <div className="analytics-noise pointer-events-none absolute inset-0 opacity-60" />

      <motion.div
        className="pointer-events-none absolute h-[480px] w-[480px] rounded-full"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.18) 0%, rgba(56,189,248,0.08) 40%, transparent 70%)',
        }}
      />

      <div
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full blur-[100px]"
        style={{
          background: 'rgba(49, 46, 129, 0.35)',
          animation: 'analytics-pulse-glow 8s ease-in-out infinite',
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-32 h-80 w-80 rounded-full blur-[90px]"
        style={{
          background: 'rgba(76, 29, 149, 0.28)',
          animation: 'analytics-pulse-glow 10s ease-in-out infinite 2s',
        }}
      />

      <ParticlesBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="ffi-badge mb-6">
            <Sparkles className="h-3.5 w-3.5 text-ffi-purple" />
            <span>Why FFI Matters</span>
          </div>
          <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            The next generation of founders is{' '}
            <span className="gradient-text">already in school.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ffi-muted md:text-lg">
            Millions of students in Tamil Nadu have ideas, creativity, and innovation potential — but
            most never receive startup exposure, mentorship, or entrepreneurial guidance during school
            education.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {METRICS.map((m, i) => (
            <MetricCard key={m.title} {...m} delay={0.15 + i * 0.12} inView={inView} />
          ))}
        </div>

        {/* FFI Difference + compact analytics side by side */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="mt-16 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10"
        >
          <div className="flex flex-col justify-center rounded-2xl border border-ffi-border bg-ffi-bg px-6 py-10 md:px-8 lg:py-12">
            <p className="font-inter text-sm font-medium uppercase tracking-[0.2em] text-ffi-purple-deep">
              The FFI Difference
            </p>
            <p className="mt-5 font-inter text-2xl font-bold leading-snug text-white md:text-3xl lg:text-[2rem]">
              Schools currently teach students how to study.
            </p>
            <CyclingFfiHeadline />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ffi-muted md:text-base">
              Startup education, AI tools, and founder mentorship — from school level. Building Tamil
              Nadu&apos;s next generation of innovators.
            </p>
            <a href="#register" className="mt-8 inline-block w-fit">
              <button className="btn-primary group inline-flex items-center gap-2 px-7 py-3.5 text-sm">
                Register For a Workshop
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </a>
          </div>

          <div className="flex w-full min-h-[500px] lg:min-h-[540px]">
            <RotatingAnalyticsHub inView={inView} compact />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
