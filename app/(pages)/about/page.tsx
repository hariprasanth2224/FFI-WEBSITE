import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="space-y-20">
        <section className="bg-gradient-to-r from-primary-navy to-slate-900 text-white py-24">
          <div className="section-container text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">About FFI</p>
            <h1 className="text-4xl md:text-5xl font-bold">Empowering Young Founders Across India</h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-200">
              Future Founders Institute is a startup lab for school students that brings entrepreneurship education, mentorship,
              and real-world project learning into classrooms and communities.
            </p>
          </div>
        </section>

        <section className="section-container grid gap-12 lg:grid-cols-3">
          <article className="bg-white rounded-3xl p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To build a new generation of problem-solvers by teaching school students how to think like founders,
              validate ideas, launch projects and lead with confidence.
            </p>
          </article>

          <article className="bg-white rounded-3xl p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              Started as a passion project for school entrepreneurship, FFI now partners with schools, mentors and founders
              to deliver activity-based startup workshops that make learning meaningful and memorable.
            </p>
          </article>

          <article className="bg-white rounded-3xl p-10 shadow-card">
            <h2 className="text-2xl font-bold text-primary-navy mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              We envision a future where every student has access to founder-led learning, practical skills, and mentorship that
              turns ideas into impact.
            </p>
          </article>
        </section>

        <section className="bg-background-light py-20">
          <div className="section-container grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary-navy mb-6">Built for school students, guided by founders.</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                FFI blends entrepreneurship theory with hands-on projects, founder stories, and mentorship. Students learn how
                to identify problems, build solutions, pitch ideas, and earn recognized certificates.
              </p>
              <Link href="/register">
                <button className="btn-primary">Register For a Workshop</button>
              </Link>
            </div>
            <div className="grid gap-6">
              {[
                'Founder-led startup workshops',
                'Certificate with QR verification',
                'Hands-on idea sprints and prototyping',
                'Mentorship and founder feedback',
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-slate-200 bg-white p-6">
                  <p className="font-semibold text-primary-navy">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
