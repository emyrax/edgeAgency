export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://edgeagen.xyz'

export const BRAND = {
  name: 'EDGE AGEN',
  tagline: 'AI commerce infrastructure',
  description:
     `The Edge Agent  an AI-native agency that takes businesses from experimenting with AI to operating with it.
Services: AI consulting & strategy audits, custom AI agents, AI automation (n8n/Make/Zapier + LLMs), AI marketing, custom development.
Edgeagen helps ecommerce brands deploy AI shopping agents that understand shopper intent, answer product questions, and guide customers to the right purchase.`,
  hero: {
    badge: 'Trusted by 10k+ brands to accelerate innovation',
    headline: 'AI that scales your brand with consistency.',
    body:
      `An AI-native agency building the agents, automations and software that let a business operate with less
              manual work. Also we deploy intelligent shopping agents
       across product pages, storefronts,
        and AI assistants. Every conversation 
        stays on brand, grounded in 
        your catalog, and pointed toward
         conversion.`,
    primary: 'Start for free',
    secondary: 'Book a demo',
  },
} as const

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Feature', href: '/feature' },
  { label: 'Integration', href: '/integration' },
  { label: 'Blog', href: '/blog' },
  { label: 'Pricing', href: '/pricing' },
] as const

export const FOOTER_GROUPS = [
  {
    title: 'Product',
    links: [
      { label: 'Platform', href: '/platform' },
      { label: 'Enterprise', href: '/enterprise' },
      { label: 'Features', href: '/feature' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Integration', href: '/integration' },
      { label: 'Contact us', href: '/contact-us' },
      { label: 'Book a demo', href: '/book-a-demo' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Legal', href: '/legal' },
    ],
  },
] as const

export const COMPANY_LOGOS = Array.from({ length: 8 }, (_, index) => ({
  name: `Commerce team ${index + 1}`,
  src: `/edgeagen/brand/company-logo${index + 1}.svg`,
}))

export const METRICS = [
  { value: 10, suffix: 'x', decimals: 0, label: 'Faster visual production', note: 'Vs traditional workflow' },
  { value: 94, suffix: '%', decimals: 0, label: 'Brand consistency rate', note: 'Across all outputs' },
  { value: 2.4, suffix: 'k', decimals: 1, label: 'Creative teams using edgeagen', note: '+340% this year' },
  { value: 10, suffix: '', decimals: 0, label: 'Brand images to train your AI', note: "That's all it takes" },
] as const

export const BENEFITS = [
  {
    title: 'Boost sales',
    body:
      'Turn high-intent conversations into confident purchases. edgeagen narrows large catalogs, answers objections, and recommends the product each shopper is actually looking for.',
    icon: 'trending',
  },
  {
    title: 'Stay compliant',
    body:
      'A policy layer translates brand rules, data boundaries, and market requirements into guardrails. Every response is grounded, reviewable, and auditable.',
    icon: 'shield',
  },
  {
    title: 'Lower expenses',
    body:
      'Automate repetitive product questions and manual discovery work. Your team handles exceptions while the agent handles volume.',
    icon: 'sparkles',
  },
] as const

export const MODULES = [
  {
    number: '01',
    title: 'Smart product finder',
    body:
      'Traditional filters slow shoppers down. edgeagen asks the right questions, understands intent, and narrows thousands of products into the best matches.',
    image: '/edgeagen/img/feature-hero-image1.webp',
    accent: '/edgeagen/img/card-one-feature-image2.webp',
    detail: '/edgeagen/img/card-one-feature-image3.webp',
  },
  {
    number: '02',
    title: 'Product page assistant',
    body:
      'Answer product questions instantly, explain the difference between similar items, and recommend the most suitable option based on shopper needs.',
    image: '/edgeagen/img/feature-hero-image2.webp',
    accent: '/edgeagen/img/card-two-feature-image2.webp',
    detail: '/edgeagen/img/card-two-feature-image3.svg',
  },
  {
    number: '03',
    title: 'Intelligent re-engagement',
    body:
      'Capture intent, product interest, and hesitation signals. Trigger personalized email or SMS follow-ups that bring shoppers back to finish the purchase.',
    image: '/edgeagen/img/hero-dashboard.webp',
    accent: '/edgeagen/img/card-three-feature-image2.webp',
    detail: '/edgeagen/img/card-three-feature-image3.svg',
  },
] as const

export const LEGACY_PROBLEMS = [
  {
    title: 'Blind to real intent',
    body:
      'Analytics tools capture clicks but miss the meaning behind customer questions, preferences, and hesitation.',
  },
  {
    title: 'Static experiences',
    body:
      'Most storefronts rely on rigid page structures that cannot adapt to dynamic conversations or personalized journeys.',
  },
  {
    title: 'Slow response systems',
    body:
      'Shoppers arrive ready to decide. Legacy flows make them browse, filter, compare, and wait instead.',
  },
] as const

export const TESTIMONIALS = [
  {
    quote:
      'Since we implemented edgeagen, our product pages finally feel intelligent. Customers get instant answers and recommendations without hunting across multiple pages.',
    name: 'Michael Torres',
    role: 'Head of Digital, Northlane',
    date: 'Sep, 2024',
    logo: '/edgeagen/brand/testimonial-logo1.svg',
    image: '/edgeagen/img/testimonial-image1.webp',
  },
  {
    quote:
      'AI recommendations on product pages have improved our conversion rate. It feels like having a digital sales expert available around the clock.',
    name: 'Sarah Kim',
    role: 'Director, Lumina Retail',
    date: 'Nov, 2024',
    logo: '/edgeagen/brand/testimonial-logo2.svg',
    image: '/edgeagen/img/testimonial-image2.webp',
  },
  {
    quote:
      'What impressed us most is how well the system understands shopper intent. It does more than answer questions. It helps customers make the right decision.',
    name: 'Daniel Foster',
    role: 'Product Lead, Atlas Commerce',
    date: 'Mar, 2025',
    logo: '/edgeagen/brand/testimonial-logo3.svg',
    image: '/edgeagen/img/testimonial-image3.webp',
  },
  {
    quote:
      'We connected our catalog and launched the assistant within hours. Setup was straightforward, and the results were visible almost immediately.',
    name: 'Emma Richardson',
    role: 'Operations Manager',
    date: 'May, 2025',
    logo: '/edgeagen/brand/testimonial-logo4.svg',
    image: '/edgeagen/img/testimonial-image4.webp',
  },
  {
    quote:
      'Our support team used to answer the same product questions all day. Now the AI handles most of those conversations instantly while staying on brand.',
    name: 'Ryan Patel',
    role: 'Customer Experience Lead, Nova',
    date: 'May, 2025',
    logo: '/edgeagen/brand/testimonial-logo5.svg',
    image: '/edgeagen/img/testimonial-image5.webp',
  },
] as const

export const ASSISTANTS = {
  title: 'Built to work with the next generation of AI assistants',
  body:
    "AI assistants are quickly becoming the first place customers ask product questions. Whether it's ChatGPT, Gemini, Perplexity, or another platform, these systems rely on trusted sources to deliver accurate product recommendations and brand information.",
  platforms: ['ChatGPT', 'Gemini', 'Perplexity', 'Claude'],
} as const

export type PricingPlan = {
  id: 'starter' | 'growth' | 'enterprise'
  name: string
  monthly: string
  yearly: string
  billing: {
    seats: string
    credits: string
  }
  summary: string
  cta: string
  href: string
  featured?: boolean
  features: string[]
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: '£78',
    yearly: '£54',
    billing: {
      seats: 'Per seat',
      credits: '240 AI credits',
    },
    summary: 'Limited access',
    cta: 'Start for free',
    href: '/book-a-demo',
    features: [
      'Get 200 AI credits free',
      'AI product recommendations',
      'Basic store integrations',
      'Standard AI models',
      'Product page assistant',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    monthly: '£199',
    yearly: '£149',
    billing: {
      seats: 'Per seat',
      credits: '1,000 AI credits',
    },
    summary: 'Best for growth',
    cta: 'Start for free',
    href: '/book-a-demo',
    featured: true,
    features: [
      'Get 1,000 AI credits free',
      'Advanced AI recommendations',
      'AI conversation analytics',
      'Automation integrations',
      'Smart customer re-engagement',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthly: 'Custom',
    yearly: 'Custom',
    billing: {
      seats: 'Custom terms',
      credits: 'Custom credits',
    },
    summary: 'Talk to sales',
    cta: 'Contact sales',
    href: '/contact-us',
    features: [
      'Custom credit allocation',
      'API access for AI assistants',
      'AI-to-AI commerce integrations',
      'Enterprise security and compliance',
      'SSO authentication',
      'Dedicated success manager',
    ],
  },
]

export const PRICING_FEATURES = [
  { label: 'Product recommendations', values: ['Basic', 'Advanced', 'Custom'] },
  { label: 'AI conversation analytics', values: ['-', 'Included', 'Included'] },
  { label: 'Smart customer re-engagement', values: ['-', 'Included', 'Included'] },
  { label: 'AI credits included', values: ['200 monthly', '1,000 monthly', 'Custom'] },
  { label: 'Conversation processing', values: ['Limited', 'High volume', 'Enterprise scale'] },
  { label: 'Multi-agent deployment', values: ['-', 'Included', 'Included'] },
  { label: 'Store integrations', values: ['Basic', 'Automation', 'API and webhooks'] },
  { label: 'Custom workflows', values: ['-', '-', 'Included'] },
  { label: 'Secure data handling', values: ['Included', 'Included', 'Included'] },
  { label: 'SSO authentication', values: ['-', '-', 'Included'] },
  { label: 'Enterprise compliance', values: ['-', '-', 'Included'] },
  { label: 'Team members', values: ['1 person', '3 people', 'Unlimited'] },
  { label: 'Support', values: ['Email', 'Priority', 'Dedicated manager'] },
  { label: 'Uptime SLA', values: ['-', '99.9% uptime', 'Custom'] },
] as const

export const FAQ_CATEGORIES = [
  'Getting Started',
  'AI Capabilities',
  'Integrations',
  'Pricing & Usage',
  'Support',
] as const

export const FAQS = [
  {
    category: 'Getting Started',
    question: 'What does the platform actually do?',
    answer:
      'edgeagen helps ecommerce brands deploy AI shopping agents that guide customers through product discovery, answer questions, and recommend products in real time.',
  },
  {
    category: 'Getting Started',
    question: 'How do I get started?',
    answer:
      'Connect your product catalog, configure your AI assistant, and deploy it across your storefront. The platform is designed to work with your existing store and knowledge sources.',
  },
  {
    category: 'Getting Started',
    question: 'Do I need technical experience to use the platform?',
    answer:
      'No. Most teams can configure and launch their AI assistant through a simple interface without writing code. For advanced use cases, developer tools and APIs are also available.',
  },
  {
    category: 'AI Capabilities',
    question: 'How does the AI understand customer questions?',
    answer:
      'The system analyzes customer intent using natural language processing. It then searches your product catalog and knowledge base to provide relevant recommendations and answers.',
  },
  {
    category: 'AI Capabilities',
    question: 'Can the AI recommend products automatically?',
    answer:
      'Yes. The AI assistant can recommend products based on customer questions, browsing context, and product data. It can also compare products and explain differences.',
  },
  {
    category: 'AI Capabilities',
    question: 'Can the AI learn from customer conversations?',
    answer:
      'Yes. Every conversation generates insights about customer behavior, product interest, and purchasing intent. These signals help improve recommendations and performance over time.',
  },
  {
    category: 'Integrations',
    question: 'Does the platform integrate with ecommerce stores?',
    answer:
      'Yes. The platform connects with modern ecommerce systems to access product catalogs, pricing, and availability.',
  },
  {
    category: 'Integrations',
    question: 'Can it integrate with marketing or CRM tools?',
    answer:
      'Yes. Conversation insights and intent signals can be sent to CRM systems and marketing platforms to trigger follow-ups or automate workflows.',
  },
  {
    category: 'Integrations',
    question: 'Can developers build custom integrations?',
    answer:
      'Yes. Developers can extend the platform using APIs, webhooks, and custom workflows to connect with internal systems or automation tools.',
  },
  {
    category: 'Pricing & Usage',
    question: 'What are AI credits?',
    answer:
      'AI credits represent the number of AI interactions processed by the system. Each customer conversation or recommendation uses credits.',
  },
  {
    category: 'Pricing & Usage',
    question: 'What happens if I run out of credits?',
    answer:
      'You can purchase additional credits or upgrade your plan to increase your monthly allowance.',
  },
  {
    category: 'Pricing & Usage',
    question: 'Can I change my plan later?',
    answer:
      "Yes. Plans can be upgraded as your usage grows or adjusted based on your team's needs.",
  },
  {
    category: 'Support',
    question: 'What kind of support do you offer?',
    answer:
      'Support depends on your plan. All customers receive email support, while higher plans include priority assistance and dedicated success management.',
  },
  {
    category: 'Support',
    question: 'Do you provide onboarding help?',
    answer:
      'Yes. Our team helps businesses configure their AI assistant and deploy it successfully.',
  },
] as const

export const INTEGRATIONS = [
  { name: 'StoreSync', category: 'Commerce', body: 'Connect your product catalog and keep product data synchronized with your AI assistant.', icon: 'refresh' },
  { name: 'ShopLayer', category: 'Commerce', body: 'Integrate your ecommerce storefront and enable conversational product discovery.', icon: 'shopping' },
  { name: 'CatalogFlow', category: 'Commerce', body: 'Give your AI assistant direct access to descriptions, pricing, and inventory.', icon: 'database' },
  { name: 'ChatFlow', category: 'Communication', body: 'Let customers interact with your AI shopping assistant through website chat.', icon: 'message' },
  { name: 'MessageLink', category: 'Communication', body: 'Connect messaging platforms so customers can ask product questions anywhere.', icon: 'send' },
  { name: 'SupportBridge', category: 'Communication', body: 'Route AI conversations to your support team when a human is needed.', icon: 'headphones' },
  { name: 'DataTrack', category: 'Analytics', body: 'Track how customers interact with your assistant across the shopping journey.', icon: 'chart' },
  { name: 'InsightBoard', category: 'Analytics', body: 'Visualize conversation trends, product interest, and engagement patterns.', icon: 'layout' },
  { name: 'MetricsFlow', category: 'Analytics', body: 'Analyze conversion signals generated from AI-powered product discovery.', icon: 'activity' },
  { name: 'AutoFlow', category: 'Automation', body: 'Trigger workflows based on customer intent signals and conversation outcomes.', icon: 'workflow' },
  { name: 'TaskBridge', category: 'Automation', body: 'Create tasks or notifications from important customer interactions.', icon: 'list' },
  { name: 'EventTrigger', category: 'Automation', body: 'Send conversation events to your marketing or CRM systems.', icon: 'zap' },
] as const

export const TEAM = [
  { name: 'Antoine Grimal', role: 'Co-Founder & CEO', image: '/edgeagen/img/team-image1.webp' },
  { name: 'Louis Pinsard', role: 'Co-Founder & CTO', image: '/edgeagen/img/team-image2.webp' },
  { name: 'Oliver Grant', role: 'Head of Partnerships', image: '/edgeagen/img/team-image3.webp' },
  { name: 'Sophie Laurent', role: 'Head of AI Tech', image: '/edgeagen/img/team-image4.webp' },
  { name: 'Daniel Foster', role: 'Head of Product', image: '/edgeagen/img/team-image5.webp' },
  { name: 'Emma Richardson', role: 'Head of Growth', image: '/edgeagen/img/team-image6.webp' },
] as const

export const VALUES = [
  {
    title: 'Teamwork',
    body: 'We share ideas openly, support each other, and focus on achieving results together.',
    image: '/edgeagen/img/value-image1.webp',
  },
  {
    title: 'Trust by default',
    body: 'Every team member is trusted to take ownership and deliver meaningful outcomes.',
    image: '/edgeagen/img/value-image2.webp',
  },
  {
    title: 'Focus on impact',
    body: 'We experiment, ship quickly, learn from feedback, and continuously improve.',
    image: '/edgeagen/img/value-image3.webp',
  },
  {
    title: 'Build for the long term',
    body: 'We choose durable infrastructure over short-lived shortcuts.',
    image: '/edgeagen/img/value-image4.webp',
  },
] as const

export const IMPACT = [
  { value: '1M+', label: 'conversations' },
  { value: '20%', label: 'of visitors engage' },
  { value: '3x', label: 'higher conversion' },
  { value: '+25%', label: 'average order value' },
] as const

export const PLATFORM_CAPABILITIES = [
  { title: 'AI Agent Builder', body: 'Create and configure your shopping agent in minutes.', icon: 'bot' },
  { title: 'Conversation Insights', body: 'Understand how customers interact with your AI assistant.', icon: 'chart' },
  { title: 'Secure Guardrails', body: 'Keep your AI aligned with your business rules.', icon: 'shield' },
  { title: 'Multi-Channel Deployment', body: 'Deploy your assistant wherever customers interact.', icon: 'layers' },
] as const

export const PLATFORM_LAYERS = [
  {
    number: '01',
    title: 'Your catalog, understood',
    body:
      'Product data, descriptions, pricing, inventory, and brand knowledge are indexed into a retrieval layer your agent can trust.',
  },
  {
    number: '02',
    title: 'Intent, interpreted',
    body:
      'The agent reads the question behind the question, weighs context, and narrows the catalog to the products worth showing.',
  },
  {
    number: '03',
    title: 'Brand voice, enforced',
    body:
      'Tone, claims, prohibited language, and escalation rules are encoded as policy, not left to chance.',
  },
  {
    number: '04',
    title: 'Action, delivered',
    body:
      'Recommendations, comparisons, follow-ups, and human handoffs happen inside the shopping experience.',
  },
] as const

export const DEPLOY_TARGETS = ['Product pages', 'Search results', 'Product discovery flows', 'Customer onboarding'] as const

export const FEATURE_CAPABILITIES = [
  { title: 'Conversational product guidance', body: 'Agents answer product questions instantly and guide customers through discovery.' },
  { title: 'Multi-channel experiences', body: 'Interact across website chat, product pages, and emerging AI platforms.' },
  { title: 'Conversation analytics', body: 'Analyze questions, product interest, conversion signals, and engagement patterns.' },
  { title: 'AI testing and simulation', body: 'Simulate conversations and test how the assistant responds before launch.' },
  { title: 'Intelligent workflows', body: 'Connect conversation flows with catalogs, customer data, and business systems.' },
  { title: 'Continuous improvement', body: 'Feed real conversation data back into recommendations and brand policy.' },
] as const

export const ENTERPRISE_BENEFITS = [
  { title: 'Customer experience', body: 'Instant answers and product guidance without endless browsing.' },
  { title: 'Product teams', body: 'Understand questions and behavior to improve pages and catalog structure.' },
  { title: 'Marketing teams', body: 'Capture intent signals from conversations and personalize engagement.' },
  { title: 'Support teams', body: 'Reduce repetitive product inquiries while keeping answers accurate.' },
  { title: 'Security teams', body: 'Keep control of sensitive data with enterprise-grade governance.' },
  { title: 'Platform teams', body: 'Connect ecommerce systems, CRM tools, analytics, and internal APIs.' },
] as const

export const UPDATES = [
  {
    title: 'Introducing conversational AI for product discovery',
    category: 'Customer Stories',
    date: 'May 1, 2026',
    excerpt:
      'Customers no longer want to browse endless menus and filters. AI shopping agents let them ask for what they need and receive personalized recommendations instantly.',
    image: '/edgeagen/img/blog-feature-image1.webp',
    slug: 'introducing-conversational-ai-for-product-discovery',
  },
  {
    title: 'Introducing AI product discovery',
    category: 'Product',
    date: 'Apr 22, 2026',
    excerpt:
      'A new layer for ecommerce teams that turns product data into a conversational, intent-led shopping experience.',
    image: '/edgeagen/img/blog-main-image1.webp',
    slug: 'introducing-ai-product-discovery',
  },
  {
    title: 'Launching advanced AI recommendations',
    category: 'Product',
    date: 'Apr 8, 2026',
    excerpt:
      'Recommendations that account for constraints, comparisons, and the real language shoppers use.',
    image: '/edgeagen/img/blog-main-image2.webp',
    slug: 'launching-advanced-ai-recommendations',
  },
] as const

