import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SchoolInquiryForm from '@/components/forms/SchoolInquiryForm'

export default function ForSchoolsPage() {
  return (
    <>
      <Header />
      <main className="space-y-20 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">For Schools</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Partner with FFI to bring entrepreneurship to your students</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            School partnerships help young learners gain startup skills, think creatively, and build real-world confidence.
          </p>
        </section>

        <section className="section-container grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
              <h2 className="text-2xl font-bold text-primary-navy mb-4">Why schools choose FFI</h2>
              <ul className="space-y-3 text-gray-600">
                <li>Founder-led workshops with practical learning</li>
                <li>Custom sessions for Grades 10-12</li>
                <li>Certificate and verification for every student</li>
                <li>Mentorship opportunities and alumni support</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-primary-navy p-10 text-white shadow-card">
              <h3 className="text-2xl font-semibold mb-4">Benefits for your school</h3>
              <p className="leading-relaxed">
                Enhance student engagement, support career readiness, and demonstrate your institution’s commitment to future-ready learning.
              </p>
            </div>
          </div>
          <div className="rounded-3xl bg-background-light p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-6">Get in touch</h2>
            <p className="text-gray-600 mb-4">
              Fill out the partnership form and our team will reach out with a tailored program proposal.
            </p>
            <SchoolInquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
