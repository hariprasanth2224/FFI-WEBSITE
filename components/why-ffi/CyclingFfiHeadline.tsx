'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PREFIX = 'FFI teaches students how to'

const PHRASES = [
  'build startups from scratch.',
  'think like real-world founders.',
  'solve problems with innovation.',
  'pitch ideas with confidence.',
  'create the future with AI.',
]

const CYCLE_MS = 2800

const slideVariants = {
  enter: (dir: number) => ({
    y: dir > 0 ? 16 : -16,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    y: dir > 0 ? -16 : 16,
    opacity: 0,
  }),
}

export default function CyclingFfiHeadline() {
  const [index, setIndex] = useState(0)
  const directionRef = useRef(1)

  useEffect(() => {
    const t = setInterval(() => {
      directionRef.current = 1
      setIndex((i) => (i + 1) % PHRASES.length)
    }, CYCLE_MS)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="mt-3 font-inter text-2xl font-bold leading-relaxed text-white md:text-3xl lg:text-[2rem]">
      <p className="text-white">{PREFIX}</p>
      <AnimatePresence mode="wait" custom={directionRef.current}>
        <motion.p
          key={PHRASES[index]}
          custom={directionRef.current}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.5,
            ease: [0.32, 0.72, 0, 1],
          }}
          className="mt-1 gradient-text"
        >
          {PHRASES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
