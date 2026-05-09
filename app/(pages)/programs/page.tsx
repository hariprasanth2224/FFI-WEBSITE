import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const modules = [
  'Introduction to Startup Thinking',
  'Idea Generation and Validation',
  'Business Model Basics',
  'AI Tools for Startup Builders',
  'Pitching and Communication',
  'Teamwork and Execution',
]

export default function ProgramsPage() {
  return (
    <>
      <Header />
      <main className="space-y-24 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Programs</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Entrepreneurship workshops designed for school students</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Practical, activity-driven modules that help students build startup ideas, understand business skills, and prepare
            for the future of work.
          </p>
        </section>

        <section className="section-container grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-primary-navy p-12 text-white shadow-card">
            <h2 className="text-3xl font-bold mb-6">What students learn</h2>
            <ul className="space-y-4 text-lg">
              <li>Problem discovery and opportunity mapping</li>
              <li>Rapid idea generation with real-world relevance</li>
              <li>Pitching ideas with storytelling confidence</li>
              <li>Using AI tools to support learning and building</li>
            </ul>
          </div>
          <div className="space-y-6">
            {modules.map((module) => (
              <div key={module} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
                <h3 className="font-semibold text-primary-navy mb-2">{module}</h3>
                <p className="text-gray-600">
                  A student-friendly session with activities, examples, and mentor support.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-background-light py-16">
          <div className="section-container flex flex-col lg:flex-row gap-8 items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-primary-navy mb-4">Build skills. Earn certificates. Get founder feedback.</h2>
              <p className="text-gray-600 max-w-2xl">
                Our workshops focus on confidence, execution and practical learning. Every student leaves with a certificate
                and a stronger understanding of how startups work.
              </p>
            </div>
            <Link href="/register">
              <Button size="lg">Join the next batch</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
