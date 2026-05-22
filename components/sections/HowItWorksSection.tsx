'use client'

import { motion } from "framer-motion"

import { useState, useEffect, useRef } from "react"
import {
  Award, Briefcase, Sparkles, TrendingUp, Users, Cpu,
  ShieldCheck, Target, Lightbulb, BookOpen, Star, Rocket,
  MessageSquare, CheckCircle, ArrowRight, ChevronDown
} from "lucide-react"

// ─── DATA ────────────────────────────────────────────────────────────────────

const steps = [
  {
    number: "01",
    phase: "Partnership",
    title: "FFI Partners With Your School",
    icon: Briefcase,
    color: "from-[#1a237e] to-[#283593]",
    accent: "#fcd34d",
    side: "left",
    summary: "We work directly with school leadership to schedule a high-energy entrepreneurship workshop.",
    details: [
      "Direct outreach to school principal & management",
      "Signing of Memorandum of Understanding (MoU)",
      "Coordination of batch size (30–80 students), date & venue",
      "Pre-workshop briefing distributed to teachers",
      "Flexible scheduling — weekday or weekend",
    ],
    stat: { label: "Schools Targeted", value: "150+" },
  },
  {
    number: "02",
    phase: "Learning",
    title: "Students Learn, Build & Pitch",
    icon: Sparkles,
    color: "from-[#f59e0b] to-[#d97706]",
    accent: "#1a237e",
    side: "left",
    summary: "A 2–3 hour interactive, activity-based workshop covering 7 structured modules.",
    details: [
      "Module 1 — Intro to Startups & real-world examples",
      "Module 2 — Idea Generation & problem identification",
      "Module 3 — Solution Building & value creation",
      "Module 4 — Revenue Basics & business models",
      "Module 5 — AI Tools live demo & hands-on session",
      "Module 6 — Pitching Session with peer feedback",
      "Module 7 — Recognition, Awards & Certificates",
    ],
    stat: { label: "Workshop Duration", value: "2–3 hrs" },
  },
  {
    number: "03",
    phase: "Recognition",
    title: "Certify, Showcase & Get Mentored",
    icon: Award,
    color: "from-[#059669] to-[#047857]",
    accent: "#fcd34d",
    side: "right",
    summary: "Every student earns a verifiable certificate. Top performers unlock mentorship & founder access.",
    details: [
      "QR-verified digital certificate for every participant",
      "Top performers shortlisted by Creativity, Problem-Solving, Participation & Pitch",
      "Mentorship with real startup founders",
      "Access to FFI's exclusive student founder community",
      "Pitch deck review & business idea refinement",
      "School receives impact report & renewal offer",
    ],
    stat: { label: "Mentorship Selection", value: "Top 10%" },
  },
  {
    number: "04",
    phase: "Growth",
    title: "Join the FFI Founder Network",
    icon: Rocket,
    color: "from-[#7c3aed] to-[#6d28d9]",
    accent: "#fcd34d",
    side: "right",
    summary: "Selected students continue their journey through FFI's ecosystem of mentors, resources & events.",
    details: [
      "Access to Startup Kit — templates, canvas, AI guides",
      "Ongoing founder interaction sessions (live & recorded)",
      "Q&A with real startup founders",
      "Advanced plan students get personal idea feedback",
      "Invitation to regional FFI Showcase events",
      "Build a student portfolio for college applications",
    ],
    stat: { label: "Avg Batch Size", value: "50 Students" },
  },
]

const phoneFeatures = [
  { icon: Cpu, label: "AI Ideation", sub: "Live demo", color: "#e0e7ff", iconColor: "#4338ca", pos: { top: "8%", left: "0%" } },
  { icon: TrendingUp, label: "Pitch Deck", sub: "Template included", color: "#fef3c7", iconColor: "#b45309", pos: { top: "20%", right: "0%" } },
  { icon: Users, label: "Real Mentors", sub: "Founder network", color: "#d1fae5", iconColor: "#065f46", pos: { top: "42%", left: "-2%" } },
  { icon: ShieldCheck, label: "Verified Cert", sub: "QR-linked", color: "#fce7f3", iconColor: "#9d174d", pos: { top: "56%", right: "-2%" } },
  { icon: Star, label: "Top Founder", sub: "Award & recognition", color: "#fef9c3", iconColor: "#854d0e", pos: { top: "75%", left: "4%" } },
  { icon: BookOpen, label: "Startup Kit", sub: "6-tool resource pack", color: "#e0f2fe", iconColor: "#0369a1", pos: { top: "82%", right: "4%" } },
]

const modules = [
  { icon: Target, title: "Identify Problems", desc: "Learn to spot real-world gaps that need solving", color: "#fef3c7" },
  { icon: Lightbulb, title: "Generate Ideas", desc: "Brainstorm, filter and shape original concepts", color: "#e0e7ff" },
  { icon: Cpu, title: "Use AI Tools", desc: "Hands-on with AI for research, writing & ideation", color: "#d1fae5" },
  { icon: MessageSquare, title: "Build & Pitch", desc: "Create a basic solution and present it confidently", color: "#fce7f3" },
  { icon: CheckCircle, title: "Get Certified", desc: "Walk away with a QR-verified credential", color: "#e0f2fe" },
  { icon: Star, title: "Win Mentorship", desc: "Top performers unlock real founder mentorship", color: "#fef9c3" },
]

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function AnimatedNumber({ value }: { value: string }) {
  return <span className="font-black text-2xl text-violet-300">{value}</span>
}

function StepCard({
  step,
  index,
  isActive,
  onClick,
}: {
  step: (typeof steps)[number]
  index: number
  isActive: boolean
  onClick: () => void
}) {
  const Icon = step.icon
  return (
    <div
      onClick={onClick}
      className={`
        relative cursor-pointer rounded-3xl border transition-all duration-500 overflow-hidden
        ${isActive
          ? "border-violet-500/50 shadow-glow scale-[1.02] bg-ffi-surface"
          : "border-ffi-border bg-ffi-elevated/80 hover:border-violet-500/30 hover:shadow-glow hover:scale-[1.01]"
        }
      `}
      style={{ backdropFilter: "blur(12px)" }}
    >
      {/* Top accent bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${step.color}`} />

      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
            <Icon size={24} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold tracking-widest text-slate-400">STEP {step.number}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r ${step.color} text-white`}>
                {step.phase}
              </span>
            </div>
            <h3 className="font-montserrat font-black text-white text-base leading-snug">{step.title}</h3>
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{step.summary}</p>

        {/* Expandable details */}
        <div
          className={`overflow-hidden transition-all duration-500 ${isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <ul className="space-y-2 mb-4">
            {step.details.map((d: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <ArrowRight size={14} className="mt-0.5 flex-shrink-0 text-violet-400" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between p-3 rounded-xl bg-ffi-bg border border-ffi-border">
            <span className="text-xs text-slate-400 font-medium">{step.stat.label}</span>
            <AnimatedNumber value={step.stat.value} />
          </div>
        </div>

        {/* Toggle indicator */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-400">{isActive ? "Collapse" : "See details"}</span>
          <ChevronDown
            size={16}
            className={`text-slate-400 transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}
          />
        </div>
      </div>
    </div>
  )
}

function FloatingCard({
  feat,
  visible,
}: {
  feat: { icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>; label: string; sub: string; color: string; iconColor: string; pos: React.CSSProperties }
  visible: boolean
}) {
  const Icon = feat.icon
  return (
    <div
      className={`
        absolute z-30 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl
        bg-ffi-surface border border-ffi-border shadow-xl transition-all duration-700
        hover:scale-110 hover:shadow-2xl cursor-default select-none
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
      style={feat.pos}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: feat.color }}
      >
        <Icon size={17} style={{ color: feat.iconColor }} />
      </div>
      <div>
        <p className="text-xs font-bold text-white leading-none mb-0.5">{feat.label}</p>
        <p className="text-[10px] text-slate-400 leading-none">{feat.sub}</p>
      </div>
    </div>
  )
}

function PhoneDisplay() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative w-full flex items-center justify-center" style={{ height: "580px" }}>

      {/* Glow ring behind phone */}
      <div
        className={`absolute inset-0 m-auto w-48 h-48 rounded-full transition-all duration-1000 ${visible ? "opacity-40 scale-100" : "opacity-0 scale-50"}`}
        style={{ background: "radial-gradient(circle, #fcd34d 0%, transparent 70%)", filter: "blur(40px)" }}
      />

      {/* The Phone */}
      <div
        className={`relative z-20 w-56 rounded-[2.8rem] shadow-2xl border-4 border-slate-800 bg-black transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        style={{
          height: "480px",
          animation: visible ? "float 6s ease-in-out infinite" : "none",
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 inset-x-0 flex justify-center z-30">
          <div className="w-24 h-5 bg-slate-800 rounded-b-2xl" />
        </div>

        {/* Screen */}
        <div
          className="w-full h-full rounded-[2.5rem] overflow-hidden flex flex-col items-center justify-center relative p-5"
          style={{ background: "linear-gradient(145deg, #0d1b4b 0%, #1a237e 50%, #0a1128 100%)" }}
        >
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "20px 20px" }}
          />

          {/* Logo area */}
          <div className="z-10 bg-white/10 px-5 py-3 rounded-2xl border border-white/20 mb-6">
            <p className="text-white font-black text-lg tracking-wide text-center">FFI</p>
            <p className="text-[#fcd34d] text-[9px] font-semibold tracking-widest text-center">FUTURE FOUNDERS</p>
          </div>

          {/* Pulse icon */}
          <div
            className="z-10 w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #fcd34d, #f59e0b)",
              boxShadow: "0 0 30px rgba(252,211,77,0.5)",
              animation: visible ? "pulse-glow 3s ease-in-out infinite" : "none",
            }}
          >
            <Sparkles className="text-[#0d1b4b]" size={28} />
          </div>

          <h4 className="z-10 text-white font-black mt-5 text-sm text-center tracking-wide">Startup Engine</h4>
          <p className="z-10 text-slate-300 text-[10px] text-center mt-1 opacity-70">Grades 10–12 · Schools Across India</p>

          {/* Mini stats */}
          <div className="z-10 mt-5 flex gap-3">
            {[["250M+", "Students"], ["3%", "Exposed"], ["0", "Before FFI"]].map(([n, l]) => (
              <div key={l} className="text-center">
                <p className="text-[#fcd34d] font-black text-xs">{n}</p>
                <p className="text-slate-400 text-[8px]">{l}</p>
              </div>
            ))}
          </div>

          {/* Bottom badges */}
          <div className="z-10 mt-4 flex gap-2">
            {["AI Tools", "Certified", "Mentored"].map(b => (
              <span key={b} className="text-[8px] font-bold px-2 py-1 rounded-full bg-white/10 text-white border border-white/20">{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating feature cards */}
      {phoneFeatures.map((feat, i) => (
        <div
          key={feat.label}
          className={`transition-all duration-700`}
          style={{
            transitionDelay: `${0.3 + i * 0.12}s`,
            position: "absolute",
            zIndex: 30,
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1) translateY(0)" : "scale(0.6) translateY(16px)",
            ...feat.pos,
          }}
        >
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-ffi-surface border border-ffi-border shadow-xl hover:scale-105 hover:shadow-glow transition-transform cursor-default select-none">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: feat.color }}>
              <feat.icon size={17} style={{ color: feat.iconColor }} />
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-none mb-0.5">{feat.label}</p>
              <p className="text-[10px] text-slate-400 leading-none">{feat.sub}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Keyframe animations injected */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(-12px); }
          50% { transform: translateY(12px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(252,211,77,0.4); transform: scale(1); }
          50% { box-shadow: 0 0 50px rgba(252,211,77,0.7); transform: scale(1.08); }
        }
      `}</style>
    </div>
  )
}

function ModulesGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16">
      {modules.map((m, i) => {
        const Icon = m.icon
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-ffi-border bg-ffi-surface p-5 hover:border-violet-500/30 hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-20 h-20 rounded-full -translate-y-8 translate-x-8 opacity-40 transition-transform group-hover:scale-125 group-hover:opacity-60" style={{ background: m.color }} />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: m.color }}>
                <Icon size={18} className="text-white" />
              </div>
              <h4 className="font-bold text-sm text-white mb-1">{m.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

// ─── MAIN SECTION ─────────────────────────────────────────────────────────────

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)

  const leftSteps = steps.filter(s => s.side === "left")
  const rightSteps = steps.filter(s => s.side === "right")
  const leftIndices = steps.map((s, i) => s.side === "left" ? i : -1).filter(i => i >= 0)
  const rightIndices = steps.map((s, i) => s.side === "right" ? i : -1).filter(i => i >= 0)

  return (
    <section id="how-it-works" className="ffi-section relative w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow opacity-50" />
      <div className="pointer-events-none absolute left-1/4 top-32 h-96 w-96 rounded-full opacity-30 blur-[80px]" style={{ background: 'radial-gradient(circle, rgba(108,78,242,0.4), transparent 70%)' }} />
      <div className="pointer-events-none absolute bottom-32 right-1/4 h-64 w-64 rounded-full opacity-25 blur-[60px]" style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.25), transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="ffi-label mb-3 tracking-[0.4em]">
            The FFI Program Journey
          </p>
          <h2 className="ffi-heading mb-5">
            How FFI Works
          </h2>
          <p className="ffi-subtext">
            From school partnership to certified young founders — a complete, structured 4-step journey
            that transforms how students think about entrepreneurship, AI, and real-world problem solving.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            {[
              ["2–3 hrs", "Per Workshop"],
              ["7 Modules", "Structured Learning"],
              ["₹599–₹999", "Per Student"],
              ["30–80", "Students / Batch"],
            ].map(([val, lbl]) => (
              <div key={lbl} className="text-center">
                <p className="text-xl font-black text-violet-300">{val}</p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{lbl}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3-Column Layout */}
        <div className="relative flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12 xl:gap-16">

          {/* LEFT COLUMN */}
          <div className="flex-1 space-y-6 lg:pt-12">
            {leftSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <StepCard
                  step={step}
                  index={leftIndices[i]}
                  isActive={activeStep === leftIndices[i]}
                  onClick={() => setActiveStep(activeStep === leftIndices[i] ? -1 : leftIndices[i])}
                />
              </motion.div>
            ))}
          </div>

          {/* CENTER PHONE */}
          <div className="flex-shrink-0 w-full lg:w-[380px]">
            <PhoneDisplay />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex-1 space-y-6 lg:pt-12">
            {rightSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <StepCard
                  step={step}
                  index={rightIndices[i]}
                  isActive={activeStep === rightIndices[i]}
                  onClick={() => setActiveStep(activeStep === rightIndices[i] ? -1 : rightIndices[i])}
                />
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative overflow-hidden rounded-3xl p-7 text-center border border-indigo-800/30"
              style={{ background: "linear-gradient(135deg, #0d1b4b 0%, #1a237e 60%, #0a1128 100%)" }}
            >
              <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #fcd34d, transparent)" }} />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #a5b4fc, transparent)" }} />
              <h3 className="font-montserrat font-black text-white text-xl mb-2 relative z-10">Bring FFI to Your School</h3>
              <p className="text-slate-300 text-sm mb-5 relative z-10 leading-relaxed">
                Join 150+ schools shaping tomorrow's entrepreneurs. Get a customised workshop proposal.
              </p>
              <a
                href="#register"
                className="relative z-10 inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm text-[#0d1b4b] transition-transform hover:scale-105 shadow-lg"
                style={{ background: "linear-gradient(90deg, #fcd34d, #f59e0b)", boxShadow: "0 8px 24px rgba(252,211,77,0.35)" }}
              >
                Join the Network <ArrowRight size={15} />
              </a>
            </motion.div>
          </div>

        </div>

        {/* Modules Grid */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-500 font-bold mb-2">What Students Walk Away With</p>
            <h3 className="text-2xl md:text-3xl font-montserrat font-black text-[#0d1b4b]">6 Skills Every Student Gains</h3>
          </div>
          <ModulesGrid />
        </div>

        {/* Bottom proof bar */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6 border-t border-slate-200">
          {[
            ["India's #1", "School Startup Program"],
            ["Coimbatore → National", "Expansion Path"],
            ["AI-Integrated", "Curriculum"],
            ["Real Founder", "Mentorship"],
          ].map(([bold, light]) => (
            <div key={bold} className="flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
              <span className="text-sm font-bold text-[#0d1b4b]">{bold}</span>
              <span className="text-sm text-slate-400">{light}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}