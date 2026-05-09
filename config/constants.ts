// Color Constants
export const COLORS = {
  primary: {
    navy: '#1A2E5A',
  },
  accent: {
    gold: '#C9A84C',
  },
  background: {
    light: '#F5F7FA',
  },
  body: {
    text: '#4A4A4A',
    dark: '#1A1A1A',
  },
  border: {
    light: '#EEEEEE',
  },
}

// Plans
export const PLANS = {
  BASIC: 'basic',
  PREMIUM: 'premium',
  ADVANCED: 'advanced',
} as const

// Pricing
export const PRICING = {
  basic: {
    name: 'Basic Plan',
    price: 'Contact for Pricing',
    description: 'Perfect for individual students',
    features: [
      'Workshop (2-3 hrs)',
      'Basic Certificate',
      'Activity-based learning',
    ],
  },
  premium: {
    name: 'Premium Plan',
    price: 599,
    description: 'Recommended for most students',
    features: [
      'Workshop (2-3 hrs)',
      'Enhanced Certificate + QR',
      'Startup Kit',
      'AI Tools Training',
      'Pitching Session',
      'Priority Mentorship',
      'Personal Feedback',
    ],
  },
  advanced: {
    name: 'Advanced Plan',
    price: 999,
    description: 'For serious entrepreneurs',
    features: [
      'Workshop (2-3 hrs)',
      'Enhanced Certificate + QR',
      'Startup Kit',
      'AI Tools Training',
      'Pitching Session',
      'Priority Mentorship Selection',
      'Personal Feedback',
      'Founder Interaction Opportunity',
      'Top Founder Award',
    ],
  },
} as const

// API Routes
export const API_ROUTES = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
  },
  students: {
    register: '/api/registrations/students',
    list: '/api/registrations/students',
    get: '/api/registrations/students/:id',
    update: '/api/registrations/students/:id',
  },
  schools: {
    inquire: '/api/registrations/schools',
    list: '/api/registrations/schools',
  },
  certificates: {
    verify: '/api/certificates/verify',
    generate: '/api/certificates/generate',
    list: '/api/certificates',
  },
  payments: {
    create: '/api/payments/create',
    verify: '/api/payments/verify',
    webhook: '/api/payments/webhook',
  },
  forms: {
    contact: '/api/forms/contact',
    partnership: '/api/forms/partnership',
  },
} as const

// Grades
export const GRADES = [
  '10',
  '11',
  '12',
] as const

// Cities
export const CITIES = [
  'Coimbatore',
  'Chennai',
  'Bangalore',
  'Hyderabad',
  'Delhi',
  'Mumbai',
  'Pune',
  'Kolkata',
  'Other',
] as const

// Skills
export const SKILLS = [
  'Identifying and framing real-world problems',
  'Generating innovative and feasible ideas',
  'Converting ideas into structured solutions',
  'Understanding basic business and revenue models',
  'Developing communication and pitching skills',
  'Using AI tools effectively for learning and building',
  'Thinking and acting like an entrepreneur',
] as const

// Modules
export const MODULES = [
  'Introduction to Startups',
  'Idea Generation Lab',
  'Solution Building Workshop',
  'Revenue & Business Basics',
  'AI Tools for Students',
  'Pitching Session',
  'Recognition & Certificates',
] as const

// Social Links
export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/ffi_official',
  linkedin: 'https://linkedin.com/company/future-founders-institute',
  youtube: 'https://youtube.com/@ffi',
  whatsapp: 'https://wa.me/919876543210',
  twitter: 'https://twitter.com/ffi_official',
} as const

// Contact
export const CONTACT_INFO = {
  phone: '+91 XXXX XXXX XX',
  email: 'info@futurefounders.in',
  address: 'Coimbatore, Tamil Nadu, India',
  whatsapp: '+91 XXXX XXXX XX',
} as const
