import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const plans = [
  {
    name: 'Basic',
    price: 'Contact for Pricing',
    features: ['Workshop session', 'Certificate', 'Activity-based learning'],
  },
  {
    name: 'Premium',
    price: '₹599',
    features: ['Workshop + QR certificate', 'Startup kit', 'AI learning', 'Pitch support'],
  },
  {
    name: 'Advanced',
    price: '₹999',
    features: ['Premium benefits', 'Mentor feedback', 'Founder interaction', 'Top student recognition'],
  },
]

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="space-y-20 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Pricing</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Choose the plan that fits your ambition</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Flexible student and school plans designed to give every learner access to entrepreneurship learning.
          </p>
        </section>

        <section className="section-container grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
              <h2 className="text-3xl font-bold text-primary-navy mb-4">{plan.name}</h2>
              <p className="text-3xl font-semibold text-accent-gold mb-6">{plan.price}</p>
              <ul className="space-y-3 text-gray-600 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="before:content-['•'] before:text-accent-gold before:mr-2 inline-flex">
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button size="lg">Enroll Now</Button>
              </Link>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
