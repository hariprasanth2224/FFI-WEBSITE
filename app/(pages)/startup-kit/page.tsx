import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const items = [
  'Founder workbook and templates',
  'Idea validation checklist',
  'Pitch deck guide for students',
  'AI tool access and learning aids',
  'Certificate preparation kit',
]

export default function StartupKitPage() {
  return (
    <>
      <Header />
      <main className="space-y-20 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Startup Kit</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Premium toolkit for student founders</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Every registered student receives a premium startup kit designed to support ideation, prototyping, and pitching.
          </p>
        </section>

        <section className="section-container grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <h2 className="text-3xl font-bold text-primary-navy mb-6">What’s inside</h2>
            <ul className="space-y-4 text-gray-600">
              {items.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-gold text-white">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-primary-navy p-12 text-white shadow-card">
            <h3 className="text-3xl font-bold mb-4">Launch with confidence</h3>
            <p className="leading-relaxed mb-8">
              The Startup Kit is built to give students the tools they need to go from idea to presentation in a structured way.
            </p>
            <Link href="/register">
              <Button size="lg">Reserve Your Kit</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
