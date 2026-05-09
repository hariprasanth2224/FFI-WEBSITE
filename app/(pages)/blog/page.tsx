import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

const posts = [
  {
    title: '5 Startup Skills Every Student Should Learn',
    excerpt: 'From problem discovery to pitching, these skills help students think like founders.',
    href: '/blog/skills',
  },
  {
    title: 'How Schools Can Boost Student Innovation',
    excerpt: 'Practical ways schools can introduce entrepreneurship and maker culture.',
    href: '/blog/schools',
  },
  {
    title: 'A Student’s Guide to Building a Startup Idea',
    excerpt: 'Learn how to choose the right problem, validate your idea and take it forward.',
    href: '/blog/ideas',
  },
]

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="space-y-24 py-12">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Blog & Resources</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Startup articles, tips and student stories</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Explore resources designed for young founders, school leaders and parents who want to support early entrepreneurship.
          </p>
        </section>

        <section className="section-container grid gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.title} href={post.href} className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
              <h2 className="text-2xl font-semibold text-primary-navy mb-4">{post.title}</h2>
              <p className="text-gray-600">{post.excerpt}</p>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
