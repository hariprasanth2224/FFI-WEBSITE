import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="space-y-20 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Privacy Policy</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Privacy & data protection</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            We respect your privacy and handle student, school and parent data with care. This policy explains how information is used.
          </p>
        </section>

        <section className="section-container grid gap-10">
          <article className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">Information we collect</h2>
            <p className="text-gray-600 leading-relaxed">
              We collect registration, contact and payment details to deliver workshops, certificates and communication.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">How we use data</h2>
            <p className="text-gray-600 leading-relaxed">
              Data is used for registrations, customer support, certificates, and program delivery only. We do not sell personal data.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">Security</h2>
            <p className="text-gray-600 leading-relaxed">
              We protect information using secure infrastructure, access controls, and industry-standard practices.
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  )
}
