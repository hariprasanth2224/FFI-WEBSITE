import Header from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative w-full min-h-screen bg-gradient-to-b from-primary-navy to-primary-navy/90 text-white flex items-center justify-center py-20">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 right-10 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent-gold/5 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 section-container text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-montserrat font-black leading-tight">
              Build the Startup Mindset.
              <br />
              <span className="text-accent-gold">Lead Tomorrow's World.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              FFI brings real-world entrepreneurship workshops to school students across India.
              Powered by founders, driven by ideas.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
              <Link href="/register">
                <Button size="lg" className="w-full md:w-auto">
                  Register for a Workshop
                </Button>
              </Link>
              <Link href="/for-schools">
                <Button variant="outline" size="lg" className="w-full md:w-auto">
                  Partner With Your School
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-background-light py-12">
          <div className="section-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '500+', label: 'Students Trained' },
                { number: '20+', label: 'Schools' },
                { number: '100%', label: 'Activity-Based' },
                { number: '∞', label: 'Possibilities' },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl md:text-4xl font-montserrat font-bold text-accent-gold">
                    {stat.number}
                  </p>
                  <p className="text-gray-600 text-sm font-montserrat font-semibold mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20">
          <div className="section-container">
            <h2 className="text-4xl font-montserrat font-bold text-center text-primary-navy mb-16">
              How It Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '1',
                  title: 'We Come to Your School',
                  description: 'FFI partners with your school and schedules an interactive 2-3 hour workshop for your students.',
                },
                {
                  step: '2',
                  title: 'Students Learn & Build',
                  description: 'Activity-based modules on startup thinking, idea generation, AI tools, and pitching skills.',
                },
                {
                  step: '3',
                  title: 'Earn Recognition',
                  description: 'Certificate awarded to all participants. Top students enter our mentorship program.',
                },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-lg shadow-card p-8 hover:shadow-card-hover transition-shadow">
                  <div className="w-12 h-12 bg-accent-gold text-white rounded-full flex items-center justify-center font-montserrat font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-montserrat font-bold text-primary-navy mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-primary-navy text-white py-16">
          <div className="section-container text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold">
              Ready to Build Your Startup Journey?
            </h2>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Join thousands of students discovering entrepreneurship through FFI.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="w-full md:w-auto">
                  Register as Student
                </Button>
              </Link>
              <Link href="/for-schools">
                <Button variant="outline" size="lg" className="w-full md:w-auto">
                  Bring FFI to My School
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
