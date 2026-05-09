import Header from '@/components/Header'
import Footer from '@/components/Footer'

const mentors = [
  { name: 'Priya Nair', role: 'Founder & Mentor', company: 'Innovate Labs' },
  { name: 'Arjun Shah', role: 'Startup Coach', company: 'GrowthVerse' },
  { name: 'Sanya Mehta', role: 'Product Leader', company: 'ScaleUp' },
]

export default function MentorsPage() {
  return (
    <>
      <Header />
      <main className="space-y-24 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Mentors</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Learn from founders, product leaders and startup experts</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Meet the mentor network that supports students with feedback, coaching, and real-world startup perspective.
          </p>
        </section>

        <section className="section-container grid gap-8 lg:grid-cols-3">
          {mentors.map((mentor) => (
            <div key={mentor.name} className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
              <div className="h-20 w-20 rounded-full bg-accent-gold text-white flex items-center justify-center text-2xl font-bold mb-6">
                {mentor.name.split(' ').map((part) => part[0]).join('')}
              </div>
              <h2 className="text-xl font-semibold text-primary-navy mb-2">{mentor.name}</h2>
              <p className="text-accent-gold font-semibold mb-2">{mentor.role}</p>
              <p className="text-gray-600">{mentor.company}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
