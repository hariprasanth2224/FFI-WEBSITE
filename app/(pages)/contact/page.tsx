import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/forms/ContactForm'

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="space-y-20 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Get in touch with the FFI team</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Have a question about programs, partnerships, or registrations? Send us a message and we’ll respond quickly.
          </p>
        </section>

        <section className="section-container grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-6">Contact details</h2>
            <p className="text-gray-600 leading-relaxed mb-4">Email: info@futurefounders.in</p>
            <p className="text-gray-600 leading-relaxed mb-4">WhatsApp: +91 XXXX XXXX XX</p>
            <p className="text-gray-600 leading-relaxed">Address: Coimbatore, Tamil Nadu, India</p>
          </div>
          <div className="rounded-3xl bg-background-light p-10 shadow-card">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
