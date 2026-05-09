'use client'

import { useState, type FormEvent } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/Button'

export default function VerifyPage() {
  const [certificateId, setCertificateId] = useState('')
  const [message, setMessage] = useState<string | null>(null)

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage(null)

    try {
      const res = await fetch(`/api/certificates/verify?id=${encodeURIComponent(certificateId)}`)
      const data = await res.json()

      if (!res.ok) {
        setMessage(data.error || 'Certificate not found')
        return
      }

      setMessage(`Verified: ${data.data.studentName} — ${new Date(data.data.completionDate).toLocaleDateString()}`)
    } catch (error) {
      setMessage('Unable to verify at this time')
    }
  }

  return (
    <>
      <Header />
      <main className="space-y-20 py-16">
        <section className="section-container text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Verify Certificate</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-navy">Check your certificate by QR or ID</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Enter the certificate ID to confirm authenticity and completion details instantly.
          </p>
        </section>

        <section className="section-container flex justify-center">
          <div className="w-full max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
            <form onSubmit={handleVerify} className="space-y-6">
              <label className="block text-sm font-semibold text-primary-navy">Certificate ID</label>
              <input
                value={certificateId}
                onChange={(e) => setCertificateId(e.target.value)}
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20"
                placeholder="FFI-ABC123..."
              />
              <Button type="submit" size="lg">Verify Now</Button>
            </form>
            {message && <p className="mt-6 text-center text-sm text-primary-navy">{message}</p>}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
