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
  usdPrice: number
  priceLabel: string
  priceNgnLabel: string
  note: string
  badge?: string
  featured?: boolean
  maxSlots?: number
  features: string[]
}

export type Faq = {
  question: string
  answer: string
}

export type SocialPlatform = 'facebook' | 'tiktok'

export type AudienceChannel = {
  platform: SocialPlatform
  name: string
  followers: number
  display: string
  handle?: string
  href?: string
}

export type InstructorSkill = {
  title: string
  copy: string
}

export type Instructor = {
  name: string
  role: string
  titleLine: string
  about: string[]
  quote: string
  collaborationNote: string
  audience: {
    channels: AudienceChannel[]
    total: number
    totalLabel: string
  }
  skills: InstructorSkill[]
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
  instructor: Instructor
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
      price: 25000,
      usdPrice: 18.58,
      priceLabel: '\u20a625,000 ($18.58)',
      priceNgnLabel: '\u20a625,000',
      note: 'Limited slots available — first 10 only',
      badge: 'Limited slots',
      featured: true,
      maxSlots: 10,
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
      usdPrice: 22.29,
      priceLabel: '\u20a630,000 ($22.29)',
      priceNgnLabel: '\u20a630,000',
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
      usdPrice: 37.16,
      priceLabel: '\u20a650,000 ($37.16)',
      priceNgnLabel: '\u20a650,000',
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
        'Click any Enroll button and complete the short registration form. Check your email for confirmation, then message us on WhatsApp with your name and tier. Your seat is confirmed once payment is verified on WhatsApp.',
    },
    {
      question: 'Will I get a confirmation?',
      answer:
        'Yes. You will see a confirmation screen after submitting and receive an email confirming your registration. You can also join the community and follow the EDGE AI channel from the confirmation page and email.',
    },
    {
      question: 'How does payment work?',
      answer:
        'Registration does not take payment. After registering, send us a message on WhatsApp and we will verify your payment and confirm your seat.',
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
    titleLine: 'Content Creator | Video Editor | Digital Storyteller',
    about: [
      'I am a content creator, video editor, and digital storyteller passionate about creating engaging content that entertains and connects with audiences. Through Valino Comedies, I create content for social media and use creativity and storytelling to reach audiences across different platforms.',
      'My goal is to create impactful content, collaborate with brands, and inspire others through digital creativity.',
    ],
    quote: 'Your content can change your life.',
    collaborationNote:
      'My social media presence provides opportunities for brand promotions, sponsored content, advertising, and creative collaborations.',
    audience: {
      total: 1_492_000,
      totalLabel: '1,492,000',
      channels: [
        {
          platform: 'facebook',
          name: 'Valino Comedies',
          followers: 507_000,
          display: '507K+',
          href: 'https://www.facebook.com/share/1FUh7cKush/?mibextid=wwXIfr',
        },
        {
          platform: 'facebook',
          name: 'Valino Comedies II',
          followers: 522_000,
          display: '522K+',
           href: 'https://www.facebook.com/share/1FUh7cKush/?mibextid=wwXIfr',
     
        },
        {
          platform: 'tiktok',
          name: 'Valino Comedies',
          followers: 463_000,
          display: '463K+',
          handle: '@valino_comedies6',
          href: 'https://www.tiktok.com/@valino_comedies6',
        },
      ],
    },
    skills: [
      {
        title: 'Content Creation',
        copy: 'Developing creative and engaging content for social media.',
      },
      {
        title: 'Video Editing',
        copy: 'Editing videos with transitions, effects, captions, and sound.',
      },
      {
        title: 'Digital Storytelling',
        copy: 'Creating compelling stories that entertain and engage audiences.',
      },
      {
        title: 'Social Media Growth',
        copy: 'Building an online presence and connecting with audiences.',
      },
      {
        title: 'Content Creation Training',
        copy: 'Teaching aspiring creators content creation, mobile filming, and video editing.',
      },
    ],
  },
}

export const EXPERIENCE_OPTIONS = [
  'Complete beginner',
  'Some experience',
  'Already creating content',
] as const
