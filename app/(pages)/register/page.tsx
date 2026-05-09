import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StudentRegistrationForm from '@/components/forms/StudentRegistrationForm'

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="space-y-20 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Register</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Student & school registration</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Register your student for the next workshop or submit a school partnership inquiry to bring FFI to your campus.
          </p>
        </section>

        <section className="section-container grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">Student Program Registration</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Fill in the details to reserve a seat in our next entrepreneurship workshop. Students receive a verified certificate on completion.
            </p>
            <StudentRegistrationForm />
          </div>
          <div className="rounded-3xl bg-primary-navy p-10 text-white shadow-card">
            <h2 className="text-2xl font-bold mb-4">Need school enrollment support?</h2>
            <p className="leading-relaxed mb-6">
              For bulk registration and school programs, reach out directly through the partnership page or contact form.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
