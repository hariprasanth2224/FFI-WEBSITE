/**
 * FFI site-wide color palette (Stripe/Linear dark analytics — Why FFI reference)
 * Use Tailwind classes: bg-ffi-bg, text-ffi-purple, etc.
 */
export const FFI_THEME = {
  bg: '#050816',
  surface: '#0d1117',
  elevated: '#161b22',
  border: '#1e2a3a',
  purple: '#c084fc',
  purpleDeep: '#7c3aed',
  indigo: '#312e81',
  violet: '#4c1d95',
  cyan: '#38bdf8',
  muted: '#9ca3af',
  label: '#6b7280',
  body: '#cbd5e1',
  success: '#4ade80',
  danger: '#fb7185',
  white: '#ffffff',
  gradientText: 'linear-gradient(90deg, #c084fc 0%, #38bdf8 100%)',
  gradientBtn: 'linear-gradient(90deg, #7c3aed 0%, #4f46e5 50%, #6366f1 100%)',
} as const
