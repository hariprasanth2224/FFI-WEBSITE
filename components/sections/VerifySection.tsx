'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ShieldCheck, QrCode, Search } from 'lucide-react'

export default function VerifySection() {
  const [certificateId, setCertificateId] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'loading'>('idle')

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!certificateId.trim()) return
    setStatus('loading')
    setMessage(null)

    try {
      const res = await fetch(`/api/certificates/verify?id=${encodeURIComponent(certificateId)}`)
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setMessage(data.error || 'Certificate not found. Please check the ID and try again.')
        return
      }
      setStatus('success')
      setMessage(
        `✓ Verified: ${data.data.studentName} — Completed on ${new Date(data.data.completionDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}`
      )
    } catch {
      setStatus('error')
      setMessage('Unable to verify at this time. Please try again later.')
    }
  }

  return (
    <section id="verify" className="ffi-section">
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="ffi-label">Verify Certificate</p>
          <h2 className="ffi-heading">
            Check your certificate by <span className="text-violet-400">QR or ID</span>
          </h2>
          <p className="ffi-subtext mt-5">
            Enter the certificate ID to confirm authenticity and completion details instantly.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {[
              { icon: QrCode, title: 'QR Code Scan', desc: 'Each certificate has a unique QR code that links directly to this verification page.' },
              { icon: Search, title: 'ID Lookup', desc: 'Enter the certificate ID printed on your certificate to verify authenticity.' },
              { icon: ShieldCheck, title: 'Instant Result', desc: 'Verification is instant — results include the student name and completion date.' },
            ].map((info) => {
              const Icon = info.icon
              return (
                <div
                  key={info.title}
                  className="flex items-start gap-4 rounded-2xl border border-ffi-border bg-ffi-surface p-6"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-montserrat text-sm font-bold text-white">{info.title}</h4>
                    <p className="text-xs leading-relaxed text-slate-400">{info.desc}</p>
                  </div>
                </div>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="ffi-card lg:col-span-2"
          >
            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">Certificate ID</label>
                <input
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                  className="ffi-input"
                  placeholder="e.g. FFI-2024-ABC123"
                />
                <p className="mt-2 text-xs text-slate-500">
                  The certificate ID can be found printed at the bottom of your certificate.
                </p>
              </div>
              <Button type="submit" size="lg" disabled={status === 'loading'}>
                {status === 'loading' ? 'Verifying...' : 'Verify Now'}
              </Button>
            </form>

            {message && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 rounded-2xl px-6 py-5 text-sm font-medium ${
                  status === 'success'
                    ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border border-red-500/30 bg-red-500/10 text-red-300'
                }`}
              >
                {message}
              </motion.div>
            )}

            <p className="mt-8 border-t border-ffi-border pt-6 text-center text-xs text-slate-500">
              FFI certificates are issued with unique IDs and QR verification. Contact us if you
              have any concerns about authenticity.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
