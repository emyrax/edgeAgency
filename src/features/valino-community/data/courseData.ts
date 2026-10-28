export type TierId = 'early-bird' | 'regular' | 'vip'

export type ModuleIcon =
  | 'smartphone'
  | 'camera'
  | 'clapperboard'
  | 'trending'
  | 'wallet'

export type Module = {
  id: string
  title: string
  desc: string
  icon: ModuleIcon
  points: string[]
}

export type Tier = {
  id: TierId
  name: string
  price: number
  priceLabel: string
  note: string
  badge?: string
  featured?: boolean
  features: string[]
}

export type Faq = {
  question: string
  answer: string
}

export type Course = {
  title: string
  subtitle: string
  tagline: string[]
  schedule: {
    date: string
    venue: string
  }
  phones: {
    callLabel: string
    callHref: string
    whatsappLabel: string
    whatsappHref: string
  }
  tiers: Tier[]
  modules: Module[]
  faqs: Faq[]
  instructor: {
    name: string
    role: string
    bio: string
    quote: string
  }
}

export const COURSE: Course = {
  title: 'Content Creation & Video Editing Class',
  subtitle: 'Learn how to create amazing content and edit your videos like a pro.',
  tagline: ['Create', 'Edit', 'Post', 'Grow'],
  schedule: {
    date: 'Coming Soon',
    venue: 'To be announced',
  },
  phones: {
    callLabel: '09077408744',
    callHref: 'tel:+2349077408744',
    whatsappLabel: '08132684191',
    whatsappHref: 'https://wa.me/2348132684191',
  },
  tiers: [
    {
      id: 'early-bird',
      name: 'Early Bird',
      price: 20000,
      priceLabel: '\u20a620,000',
      note: 'Limited slots available',
      badge: 'Limited slots',
      featured: true,
      features: [
        'Full 5-module class',
        'Step-by-step CapCut walkthrough',
        'Early-bird pricing',
        'Limited slots',
      ],
    },
    {
      id: 'regular',
      name: 'Regular',
      price: 30000,
      priceLabel: '\u20a630,000',
      note: 'Standard access',
      features: [
        'Full 5-module class',
        'Step-by-step CapCut walkthrough',
        'Standard access',
      ],
    },
    {
      id: 'vip',
      name: 'VIP',
      price: 50000,
      priceLabel: '\u20a650,000',
      note: 'Personal guidance',
      badge: 'Personal guidance',
      features: [
        'Full 5-module class',
        'Step-by-step CapCut walkthrough',
        'Personal guidance',
      ],
    },
  ],
  modules: [
    {
      id: '01',
      title: 'Content Creation Basics',
      desc: 'Finding your niche, ideas, branding & storytelling.',
      icon: 'smartphone',
      points: ['Niche', 'Ideas', 'Branding', 'Storytelling'],
    },
    {
      id: '02',
      title: 'Filming with Your Phone',
      desc: 'Camera settings, lighting, angles & clear audio.',
      icon: 'camera',
      points: ['Camera settings', 'Lighting', 'Angles', 'Audio'],
    },
    {
      id: '03',
      title: 'Video Editing (Step by Step)',
      desc: 'CapCut and other useful tools.',
      icon: 'clapperboard',
      points: ['CapCut workflow', 'Cuts', 'Captions', 'Export'],
    },
    {
      id: '04',
      title: 'Social Media Growth',
      desc: 'How to post, get engagement and grow your audience.',
      icon: 'trending',
      points: ['Posting', 'Engagement', 'Audience growth'],
    },
    {
      id: '05',
      title: 'Monetization Tips',
      desc: 'How to turn your content into income.',
      icon: 'wallet',
      points: ['Income streams', 'Brand deals', 'Monetization'],
    },
  ],
  faqs: [
    {
      question: 'Do I need a professional camera?',
      answer:
        'No. The class is built around filming with your phone, including camera settings, lighting, angles and clear audio.',
    },
    {
      question: 'Which editing app will we use?',
      answer:
        'The video editing module walks through CapCut step by step, along with other useful tools for putting your content together.',
    },
    {
      question: 'Is the class online or physical?',
      answer:
        'The venue is still to be announced. Register now and you will receive the latest date and venue updates on WhatsApp.',
    },
    {
      question: 'Do I need any experience?',
      answer:
        'No. The first module starts with content creation basics, so you can join as a complete beginner and follow the class step by step.',
    },
    {
      question: 'How do I secure a slot?',
      answer:
        'Click any Enroll button, fill in your details and submit the form. Then send us a WhatsApp message to confirm your seat and get payment details.',
    },
    {
      question: 'What do I get when I register?',
      answer:
        'Every tier includes the full five-module class and the step-by-step CapCut walkthrough. The VIP tier also includes personal guidance.',
    },
  ],
  instructor: {
    name: 'Valino',
    role: 'Creator behind Valino Comedies',
    bio: 'Learn the practical workflow behind creating, editing, posting and growing content, taught step by step from first idea to final export.',
    quote: 'Your content can change your life.',
  },
}

export const EXPERIENCE_OPTIONS = [
  'Complete beginner',
  'Some experience',
  'Already creating content',
] as const
