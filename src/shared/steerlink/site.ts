import {
  Headphones, Layers, Languages, Wrench, CalendarCheck, Users, Globe2, ShieldCheck, Shuffle,
  Landmark, ShoppingBag, HeartPulse, Plane, RadioTower, Cpu, Truck, Building2, Umbrella, GraduationCap,
} from 'lucide-react'

export type PageKey =
  | 'home' | 'about' | 'services' | 'industries' | 'recruitment'
  | 'careers' | 'how' | 'contact' | 'trust'

export type Navigate = (page: PageKey, section?: string) => void

export const IMAGES = {
  hero: 'https://cdn.magicpatterns.com/patterns/generated-images/afadf5a0-884f-45c7-8138-0f9f0d9a5575.jpg',
  about: 'https://cdn.magicpatterns.com/patterns/generated-images/678cfb6d-8170-4d31-8d3f-c155c2e363d3.jpg',
  careers: 'https://cdn.magicpatterns.com/patterns/generated-images/0bcfd484-60e6-4252-83a7-0894b0f46d4f.jpg',
  recruitment: 'https://cdn.magicpatterns.com/patterns/generated-images/fdd66172-885b-4707-90ad-3e318e13a3c9.jpg',
  tech: 'https://cdn.magicpatterns.com/patterns/generated-images/b1157c89-58f6-409f-9034-aa288e6aea85.jpg',
}

/** Placeholders until the real contact details are supplied. */
export const CONTACT = {
  email: 'hello@steerlinkglobal.com',
  careersEmail: 'careers@steerlinkglobal.com',
  phone: '+254 7XX XXX XXX',
  whatsapp: 'https://wa.me/2547XXXXXXXX',
  city: 'Nairobi, Kenya',
  linkedin: 'https://www.linkedin.com/',
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
}

export const SERVICES = [
  {
    id: 'cx', icon: Headphones, title: 'Customer Experience & Contact Centre',
    short: 'Inbound and outbound support across phone, email, chat and social, run to your service standards.',
  },
  {
    id: 'bpo', icon: Layers, title: 'Business Process Outsourcing',
    short: 'Back-office, data and administrative operations handled accurately so your team can focus on growth.',
  },
  {
    id: 'multilingual', icon: Languages, title: 'Multilingual Customer Support',
    short: 'English and French-language support for customers across Europe, North America and beyond.',
  },
  {
    id: 'tech', icon: Wrench, title: 'Technical Support & Helpdesk',
    short: 'Tier 1 helpdesk and troubleshooting that resolves common issues and escalates the rest cleanly.',
  },
  {
    id: 'va', icon: CalendarCheck, title: 'Virtual Assistant Services',
    short: 'Dedicated remote assistants for inbox, calendar, research and day-to-day administration.',
  },
  {
    id: 'recruitment', icon: Users, title: 'Recruitment & Workforce Solutions',
    short: 'Sourcing, screening and placing qualified professionals for permanent, contract and bulk roles.',
  },
] as const

export const WHY = [
  { icon: Globe2, title: 'Global Talent Access', body: 'Skilled, professional teams in Kenya, recruited and trained for international clients.' },
  { icon: Languages, title: 'English & French Customer Support', body: 'Serve English- and French-speaking customers from a single outsourcing partner.' },
  { icon: Shuffle, title: 'Flexible Outsourcing Solutions', body: 'Dedicated, shared, part-time or project teams that scale with your demand.' },
  { icon: ShieldCheck, title: 'Data Protection & Confidentiality', body: 'Customer information handled with access controls and confidentiality obligations.' },
]

export const HOME_INDUSTRIES = [
  { icon: Landmark, title: 'Banking & Financial Services' },
  { icon: ShoppingBag, title: 'E-commerce & Retail' },
  { icon: HeartPulse, title: 'Healthcare Administration' },
  { icon: Plane, title: 'Travel & Hospitality' },
  { icon: RadioTower, title: 'Telecommunications' },
  { icon: Cpu, title: 'Technology & SaaS' },
  { icon: Truck, title: 'Logistics' },
  { icon: Building2, title: 'Real Estate' },
]

export const INDUSTRIES = [
  { icon: Landmark, title: 'Financial Services', body: 'Account enquiries, onboarding support, payment queries and back-office processing handled with care and confidentiality.', support: ['Customer account support', 'KYC document handling', 'Payment and billing queries'] },
  { icon: Umbrella, title: 'Insurance', body: 'Policy questions, claims intake and renewals support that keeps policyholders informed at every stage.', support: ['Claims intake', 'Policy administration', 'Renewal reminders'] },
  { icon: ShoppingBag, title: 'Retail and E-commerce', body: 'Order, delivery and returns support across chat, email and phone, including peak-season scaling.', support: ['Order tracking', 'Returns and refunds', 'Product enquiries'] },
  { icon: HeartPulse, title: 'Healthcare Administration', body: 'Non-clinical administration such as appointment scheduling, records support and patient communications.', support: ['Appointment scheduling', 'Billing administration', 'Patient communications'] },
  { icon: RadioTower, title: 'Telecommunications', body: 'Subscriber support, plan changes and first-line technical help for connectivity customers.', support: ['Subscriber care', 'Tier 1 troubleshooting', 'Retention calls'] },
  { icon: Plane, title: 'Hospitality', body: 'Reservations, guest enquiries and post-stay feedback handled with a warm, service-first tone.', support: ['Reservations', 'Guest enquiries', 'Feedback follow-up'] },
  { icon: Truck, title: 'Logistics', body: 'Shipment tracking, delivery coordination and documentation support for carriers and shippers.', support: ['Shipment tracking', 'Delivery scheduling', 'Documentation'] },
  { icon: Cpu, title: 'Technology', body: 'Helpdesk, onboarding and customer success support for software and SaaS products.', support: ['Helpdesk', 'User onboarding', 'Account management support'] },
  { icon: GraduationCap, title: 'Education', body: 'Admissions enquiries, student support and administrative processing for education providers.', support: ['Admissions enquiries', 'Student support', 'Records administration'] },
  { icon: Building2, title: 'Real Estate', body: 'Lead qualification, viewing coordination and tenant communication for agencies and property managers.', support: ['Lead follow-up', 'Viewing scheduling', 'Tenant communication'] },
]

export const PROCESS = [
  { title: 'Discover Your Needs', short: 'We learn your customers, volumes, channels and service goals.', long: 'Understanding client requirements: a structured discovery of your customer journeys, contact volumes, channels, languages, hours of coverage, systems and the outcomes you need to see.' },
  { title: 'Design Your Solution', short: 'We shape the team model, workflows and reporting.', long: 'Designing the outsourcing model: we recommend a team structure, staffing plan, workflows, escalation paths and reporting cadence, and agree service levels with you.' },
  { title: 'Recruit & Train', short: 'We hire for fit and train on your product and tone.', long: 'Recruiting and training professionals: we source and screen candidates against your profile, then train them on your products, systems, policies and brand voice before go-live.' },
  { title: 'Launch Operations', short: 'A managed go-live with close supervision.', long: 'Launching operations: a phased go-live with daily check-ins, quality monitoring and rapid adjustments while the team settles in.' },
  { title: 'Monitor & Improve', short: 'Ongoing quality reviews and continuous improvement.', long: 'Monitoring performance and continuous improvement: regular quality reviews, coaching and reporting against agreed measures, with improvements proposed and implemented together.' },
]

export const JOB_CATEGORIES = [
  'Customer Service', 'Call Centre Operations', 'English and French Support', 'IT Support', 'Administration',
  'Sales', 'Data Entry', 'Virtual Assistance', 'Finance', 'Hospitality',
]

export const COUNTRIES = [
  'Kenya', 'United Kingdom', 'United States', 'Canada', 'Australia', 'France', 'Belgium', 'Switzerland', 'Other',
]
