// Single source of truth for all portfolio projects.
// Update this file to add, edit, or remove projects.

export const PROJECT_CATEGORIES = [
  'All',
  'Healthcare',
  'Real Estate',
  'E-Commerce',
  'Business',
  'Travel',
  'Hospitality',
  'Automobile',
  'Agriculture',
  'Photography',
];

export const projects = [
  {
    slug: 'linkist',
    name: 'Linkist.ai',
    category: 'Business',
    type: 'AI Networking & CRM Platform',
    url: 'https://www.linkist.ai/',
    tech: ['Laravel', 'Livewire', 'MySQL', 'REST API', 'Tailwind CSS'],
    description:
      'AI-powered business networking and personal relationship manager — contact intelligence, smart follow-ups, and dynamic professional profiles.',
    highlights: [
      'AI-driven contact intelligence',
      'Smart follow-up automation',
      'Dynamic professional profiles',
      'REST API & third-party integrations',
    ],
    featured: true,
  },
  {
    slug: 'amruutcha',
    name: 'Amruutcha',
    category: 'Business',
    type: 'Business Website',
    url: 'https://amruutcha.com/',
    tech: ['Laravel', 'Livewire', 'MySQL', 'Tailwind CSS'],
    description:
      'Polished corporate website with service catalog, lead-capture forms, and CMS-driven content.',
    highlights: ['Custom CMS', 'Lead-capture & enquiry flow', 'SEO-optimised pages'],
  },
  {
    slug: 'indian-wild-safaris',
    name: 'Indian Wild Safaris',
    category: 'Travel',
    type: 'Travel & Safari Booking Platform',
    url: 'https://indianwildsafaris.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    description:
      'End-to-end safari booking experience with package management, itinerary builder, and enquiry funnel.',
    highlights: ['Package & itinerary management', 'Booking enquiry funnel', 'Image gallery & blog'],
    featured: true,
  },
  {
    slug: 'wedding-reels-and-frames',
    name: 'Wedding Reels And Frames',
    category: 'Photography',
    type: 'Photography & Wedding Services Website',
    url: 'https://weddingreelsandframes.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    description:
      'Cinematic portfolio site for a wedding photography studio with video reels and gallery.',
    highlights: ['Video reel gallery', 'Service catalog', 'Booking enquiry form'],
  },
  {
    slug: 'dr-akshay-kulwar',
    name: 'Dr. Akshay Kulwar',
    category: 'Healthcare',
    type: 'Healthcare Website',
    url: 'https://drakshayakulwar.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'Professional medical practice website with appointment booking, treatments info, and patient resources.',
    highlights: ['Appointment booking', 'Treatments & FAQs CMS', 'Mobile-first design'],
  },
  {
    slug: 'nagpur-dentist',
    name: 'Nagpur Dentist',
    category: 'Healthcare',
    type: 'Dental Clinic Website',
    url: 'https://nagpurdentist.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'Dental clinic site featuring services, treatments, gallery, and online appointment requests.',
    highlights: ['Online appointment requests', 'Service & treatment pages', 'SEO optimised'],
  },
  {
    slug: 'blueline-properties',
    name: 'Blueline Properties',
    category: 'Real Estate',
    type: 'Real Estate Website',
    url: 'https://bluelineproperties.in/',
    tech: ['Laravel', 'Livewire', 'MySQL', 'Tailwind CSS'],
    description:
      'Property listing platform with advanced search, project showcases, and enquiry capture.',
    highlights: ['Advanced search & filters', 'Project showcases', 'Admin CMS for listings'],
    featured: true,
  },
  {
    slug: 'inheritance-infra',
    name: 'Inheritance Infra',
    category: 'Real Estate',
    type: 'Infrastructure Website',
    url: 'https://inheritanceinfra.in/',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    description:
      'Premium infra & developer brand site with project gallery, downloads, and contact funnel.',
    highlights: ['Project gallery', 'Downloadable brochures', 'Lead capture'],
  },
  {
    slug: 'first-city-nagpur',
    name: 'First City Nagpur',
    category: 'Real Estate',
    type: 'Real Estate Project Website',
    url: 'https://www.ijmprop.com/firstcitynagpur/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'Township project microsite with floor plans, amenities, location map, and enquiry form.',
    highlights: ['Floor plan viewer', 'Amenities & location map', 'Enquiry form'],
  },
  {
    slug: 'velcario-store',
    name: 'Velcario Store',
    category: 'E-Commerce',
    type: 'E-Commerce Website',
    url: 'https://velcario.store/',
    tech: ['Laravel', 'Livewire', 'MySQL', 'REST API', 'Tailwind CSS'],
    description:
      'Full-featured e-commerce store with catalog, cart, checkout, and order management.',
    highlights: ['Catalog & search', 'Cart & checkout', 'Order & inventory admin'],
    featured: true,
  },
  {
    slug: 'physiozen',
    name: 'PhysioZen',
    category: 'Healthcare',
    type: 'Physiotherapy Healthcare Platform',
    url: 'https://physiozen.onrender.com/',
    tech: ['React', 'Node.js', 'REST API', 'Tailwind CSS'],
    description:
      'Physiotherapy clinic platform with treatment programs, appointment booking, and patient portal.',
    highlights: ['Treatment programs', 'Appointment booking', 'Patient resources'],
  },
  {
    slug: 'yashshree-developers',
    name: 'Yashshree Developers',
    category: 'Real Estate',
    type: 'Real Estate Website',
    url: 'https://yashshreedevelopers.in/',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    description:
      'Real estate developer brand site with project portfolio and lead-capture funnel.',
    highlights: ['Project portfolio', 'Lead-capture funnel', 'Image galleries'],
  },
  {
    slug: 'prado-car-studio',
    name: 'Prado Car Studio',
    category: 'Automobile',
    type: 'Automobile Services Website',
    url: 'https://pradocarstudio.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'Premium car detailing studio website with services catalog, gallery, and booking enquiries.',
    highlights: ['Services catalog', 'Before/after gallery', 'Booking enquiry'],
  },
  {
    slug: 'biz-traffics',
    name: 'Biz Traffics',
    category: 'Business',
    type: 'Business Consulting Website',
    url: 'https://biztraffics.co.in/',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    description:
      'Business consulting brand site with service offerings, case studies, and contact funnel.',
    highlights: ['Service offerings', 'Case studies', 'Contact funnel'],
  },
  {
    slug: 'roams-hospitality',
    name: 'Roams Hospitality',
    category: 'Hospitality',
    type: 'Hospitality & Hotel Website',
    url: 'https://roamshospitality.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    description:
      'Hospitality group website featuring properties, room types, amenities, and enquiry forms.',
    highlights: ['Property showcases', 'Room & amenity catalog', 'Enquiry forms'],
  },
  {
    slug: 'neurosense-360',
    name: 'NeuroSense 360',
    category: 'Healthcare',
    type: 'Healthcare / Medical Platform',
    url: 'https://www.neurosense360.site/',
    tech: ['Laravel', 'PHP', 'MySQL', 'REST API'],
    description:
      'Neuroscience-focused medical platform with services, research content, and appointment requests.',
    highlights: ['Service & treatment info', 'Research content CMS', 'Appointment requests'],
    featured: true,
  },
  {
    slug: 'meds-bharat',
    name: 'Meds Bharat',
    category: 'Healthcare',
    type: 'Medical Services Website',
    url: 'https://www.medsbharat.com/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'Medical services platform with product / service catalog and enquiry workflow.',
    highlights: ['Service catalog', 'Enquiry workflow', 'Mobile-first UI'],
  },
  {
    slug: 'farme',
    name: 'Farme',
    category: 'Agriculture',
    type: 'Agriculture Platform',
    url: 'https://farme.in/',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    description:
      'Agriculture-tech platform connecting farmers with resources, products, and services.',
    highlights: ['Resource catalog', 'Farmer-focused UX', 'Enquiry & support flow'],
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
