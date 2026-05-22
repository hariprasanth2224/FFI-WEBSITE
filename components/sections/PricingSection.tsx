'use client'

import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    price: 'Contact Us',
    priceNote: 'for school pricing',
    description: 'Perfect for individual students exploring entrepreneurship',
    features: ['Workshop session (2–3 hrs)', 'Basic Certificate', 'Activity-based learning'],
    cta: 'Get Started',
    featured: false,
    gradient: 'from-ffi-surface to-ffi-elevated',
    border: 'border-ffi-border',
  },
  {
    name: 'Premium',
    price: '₹599',
    priceNote: 'per student',
    description: 'Recommended for most students — most popular choice',
    features: [
      'Workshop session (2–3 hrs)',
      'Enhanced Certificate + QR code',
      'Startup Kit included',
      'AI Tools Training',
      'Pitching Session',
      'Priority Mentorship',
      'Personal Feedback',
    ],
    cta: 'Enroll Now',
    featured: true,
    gradient: 'from-ffi-elevated via-ffi-surface to-ffi-bg',
    border: 'border-violet-500/50',
  },
  {
    name: 'Advanced',
    price: '₹999',
    priceNote: 'per student',
    description: 'For serious young entrepreneurs who want to go further',
    features: [
      'Everything in Premium',
      'Mentor Feedback Session',
      'Founder Interaction',
      'Top Student Recognition',
      'Exclusive networking access',
    ],
    cta: 'Enroll Now',
    featured: false,
    gradient: 'from-ffi-surface to-ffi-elevated',
    border: 'border-ffi-border',
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } }
const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

export default function PricingSection() {
  return (
    <section id="pricing" className="ffi-section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-ffi-glow" />
      <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="ffi-label">Pricing</p>
          <h2 className="ffi-heading">
            Choose the plan that fits{' '}
            <span className="gradient-text">
              your ambition
            </span>
          </h2>
          <p className="ffi-subtext mt-5">
            Flexible student and school plans designed to give every learner access to
            entrepreneurship learning.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid items-stretch gap-8 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={card}
              whileHover={{ y: -8 }}
              className={`relative flex flex-col rounded-3xl border-2 ${plan.border} bg-gradient-to-b ${plan.gradient} p-10 shadow-2xl transition-all duration-300 ${plan.featured ? 'scale-105 text-white lg:scale-105' : 'text-white'}`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-indigo-600 px-5 py-1.5 text-xs font-bold text-white shadow-glow">
                  <Star className="h-3 w-3 fill-current" />
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="mb-2 font-montserrat text-2xl font-black">{plan.name}</h3>
                <p className={`mb-6 text-sm ${plan.featured ? 'text-slate-300' : 'text-slate-400'}`}>
                  {plan.description}
                </p>
                <div className="flex items-end gap-2">
                  <span className={`font-montserrat text-4xl font-black ${plan.featured ? 'text-violet-300' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className={`pb-1 text-sm ${plan.featured ? 'text-slate-400' : 'text-slate-500'}`}>
                    {plan.priceNote}
                  </span>
                </div>
              </div>

              <ul className="mb-10 flex-1 space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                    <span className={`text-sm ${plan.featured ? 'text-slate-200' : 'text-slate-400'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <a href="#register">
                <button
                  className={`w-full rounded-full py-3.5 text-sm font-semibold transition-all hover:scale-105 ${
                    plan.featured
                      ? 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-glow hover:shadow-[0_0_32px_rgba(108,78,242,0.5)]'
                      : 'border border-ffi-border bg-white/5 text-white hover:border-violet-500/40 hover:bg-violet-500/15'
                  }`}
                >
                  {plan.cta}
                </button>
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center text-sm text-slate-500"
        >
          All plans include school coordination support. Need bulk pricing?{' '}
          <a href="#contact" className="text-violet-400 underline hover:no-underline">
            Contact us
          </a>
        </motion.p>
      </div>
    </section>
  )
}
