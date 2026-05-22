'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { DotLottiePlayer } from '@dotlottie/react-player'
import '@dotlottie/react-player/dist/index.css'

export default function HeroSection() {
  const { scrollY } = useScroll()

  const backgroundY = useTransform(scrollY, [0, 1000], ['0%', '15%'])
  const textY = useTransform(scrollY, [0, 500], ['0%', '30%'])

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-ffi-bg py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow" />

      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute inset-0 -top-[10%] h-[120%] w-full opacity-40">
          <DotLottiePlayer
            src="/hero-animation.lottie"
            autoplay
            loop
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className="absolute inset-0 bg-ffi-bg/75 backdrop-blur-[2px]" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-[5%] -top-[10%] h-[700px] w-[700px] rounded-full bg-violet-600/20 blur-[120px]"
        />
        <motion.div
          animate={{ rotate: -360, x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-[20%] -left-[10%] h-[600px] w-[600px] rounded-full bg-cyan-500/15 blur-[120px]"
        />
      </div>

      <motion.div
        style={{ y: textY }}
        className="section-container relative z-10 mx-auto max-w-6xl space-y-10 px-4 pt-16 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          className="ffi-badge mx-auto text-xs sm:text-sm"
        >
          <span className="relative inline-flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ffi-cyan opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ffi-cyan shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
          </span>
          India&apos;s #1 School Entrepreneurship Program
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, type: 'spring', stiffness: 80 }}
          className="font-montserrat text-5xl font-black leading-[1.1] tracking-tighter text-white drop-shadow-sm md:text-7xl lg:text-[5.5rem]"
        >
          Build the Startup Mindset.
          <br />
          <span className="gradient-text inline-block pb-2">
            Lead Tomorrow&apos;s World.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-ffi-muted md:text-xl"
        >
          FFI brings real-world entrepreneurship to schools. Powered by AI, driven by ideas, backed by
          real founders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col justify-center gap-5 pt-6 sm:flex-row"
        >
          <a href="#register">
            <button className="btn-primary group relative inline-flex w-full items-center justify-center gap-2 sm:w-auto sm:text-base">
              <span className="relative z-10">Register for a Workshop</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </a>
          <a href="#for-schools">
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ffi-border bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:border-violet-500/40 hover:bg-white/10 sm:w-auto sm:text-base">
              Partner With Your School
            </button>
          </a>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-ffi-bg to-transparent" />
    </section>
  )
}
