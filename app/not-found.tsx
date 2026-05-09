import Link from 'next/link';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-ffiGray">
      <div className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-lg text-center">
          <h1 className="text-8xl font-extrabold text-ffiGold mb-4">404</h1>
          <h2 className="text-4xl font-bold text-ffiNavy mb-6">Page Not Found</h2>
          <p className="text-slate-600 mb-10">Oops! The page you're looking for doesn't exist. But your entrepreneurial journey does.</p>
          <Link href="/" className="inline-flex rounded-full bg-ffiGold px-8 py-3 text-sm font-semibold text-ffiNavy shadow-glow transition hover:shadow-soft">
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
