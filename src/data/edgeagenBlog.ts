export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }

export type EdgeagenPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  image: string
  author: { name: string; role: string; avatar: string }
  body: BlogBlock[]
}

const TEAM = {
  antoine: { name: 'Antoine Grimal', role: 'Co-Founder & CEO', avatar: '/edgeagen/img/team-image1.webp' },
  louis: { name: 'Louis Pinsard', role: 'Co-Founder & CTO', avatar: '/edgeagen/img/team-image2.webp' },
  sophie: { name: 'Sophie Laurent', role: 'Head of AI Tech', avatar: '/edgeagen/img/team-image4.webp' },
}

const discoveryBody: BlogBlock[] = [
  {
    type: 'p',
    text: 'Customers no longer want to browse endless menus and filters. They arrive with a specific need, a set of constraints, and a question in their own words. Legacy storefronts are built to present inventory, not to understand intent.',
  },
  { type: 'h2', text: 'Search matched keywords. Commerce needs meaning.' },
  {
    type: 'p',
    text: 'Traditional search rewards the shopper who already knows what to type. It struggles when the request is comparative, contextual, or incomplete. A customer asking for “a waterproof jacket for long hikes under £200” is not looking for a keyword. They are describing a job to be done.',
  },
  {
    type: 'p',
    text: 'Conversational AI changes the interface. Instead of asking customers to translate their need into filters, the storefront can ask a clarifying question, narrow the catalog, and explain the trade-offs between the remaining options.',
  },
  {
    type: 'quote',
    text: 'The best product experience does not feel like search. It feels like a knowledgeable person helping you decide.',
  },
  { type: 'h2', text: 'What an AI shopping agent needs to work' },
  {
    type: 'list',
    items: [
      'A clean, structured product catalog with descriptions, attributes, pricing, and availability.',
      'A retrieval layer that can ground every answer in approved product and brand data.',
      'A policy layer that controls tone, claims, escalation, and prohibited language.',
      'A measurement layer that connects conversations to product interest and revenue.',
    ],
  },
  {
    type: 'p',
    text: 'Most teams already have the first layer. The work is making it usable by an agent without sacrificing control. That is where catalog normalization, retrieval design, and guardrails matter more than the model itself.',
  },
  { type: 'h2', text: 'Start narrow, then expand' },
  {
    type: 'p',
    text: 'The strongest launches start with one high-intent surface: a product page, a category page, or a discovery flow. Measure the questions customers ask, the products they compare, and where the conversation ends. Then expand into re-engagement and additional channels.',
  },
  {
    type: 'p',
    text: 'edgeagen is designed for that progression. Start with a focused assistant, learn from real conversations, and add modules as the evidence compounds.',
  },
]

const productBody: BlogBlock[] = [
  {
    type: 'p',
    text: 'AI product discovery is a new layer between the catalog and the customer. It turns product data into a conversation, so shoppers can describe what they need instead of decoding your navigation.',
  },
  { type: 'h2', text: 'From filters to questions' },
  {
    type: 'p',
    text: 'Filters assume the customer knows your taxonomy. Questions meet the customer where they are. The agent can ask about use case, budget, compatibility, or preference, then present a smaller set of products with a clear reason for each recommendation.',
  },
  {
    type: 'list',
    items: [
      'Understand the intent behind natural language requests.',
      'Use catalog data to answer with grounded product recommendations.',
      'Explain differences between similar products.',
      'Know when to hand off to a human.',
    ],
  },
  {
    type: 'p',
    text: 'The result is not a chatbot bolted onto a storefront. It is a product discovery interface that behaves like the best sales associate in the building.',
  },
  { type: 'h2', text: 'What to measure' },
  {
    type: 'p',
    text: 'Start with engagement and conversation completion, then move to product click-through, add-to-cart rate, and conversion. The most useful early signal is not raw conversation volume; it is whether the conversation helps a customer make a confident decision.',
  },
]

const recommendationsBody: BlogBlock[] = [
  {
    type: 'p',
    text: 'Most recommendation engines optimize for similarity. They show more of what a customer has already seen. Real product decisions are shaped by constraints, trade-offs, and the language a customer uses to describe the outcome they want.',
  },
  { type: 'h2', text: 'Recommendations need a reason' },
  {
    type: 'p',
    text: 'A good recommendation is explainable. It connects a product to a stated need: “This one is lighter, but the other has a longer battery.” When the reasoning is visible, customers can trust the suggestion and compare it against their own priorities.',
  },
  {
    type: 'quote',
    text: 'A recommendation without a reason is just another ad.',
  },
  { type: 'h2', text: 'Grounding beats guessing' },
  {
    type: 'p',
    text: 'Advanced recommendations depend on catalog quality. Attributes, compatibility data, pricing, and availability need to be current. The agent should retrieve from approved sources, not improvise product facts.',
  },
  {
    type: 'list',
    items: [
      'Normalize product attributes across categories.',
      'Make compatibility and constraints explicit.',
      'Keep price and inventory fresh.',
      'Capture the reason a product was rejected.',
    ],
  },
  {
    type: 'p',
    text: 'The more structured the catalog, the more useful the conversation. That is why AI readiness is a catalog project as much as a model project.',
  },
]

const defaultBody = (excerpt: string): BlogBlock[] => [
  { type: 'p', text: excerpt },
  { type: 'h2', text: 'Why this matters now' },
  {
    type: 'p',
    text: 'Commerce teams are under pressure to make product discovery more personal without adding operational complexity. AI agents create a practical path: they use the catalog you already have and turn it into a conversational interface customers can use immediately.',
  },
  {
    type: 'p',
    text: 'The teams that win will treat the assistant as part of the product experience, not as a support widget. That means clear ownership, grounded data, measurable outcomes, and a rollout plan that starts with a focused use case.',
  },
  {
    type: 'list',
    items: [
      'Pick one surface where intent is already high.',
      'Make catalog and policy data trustworthy.',
      'Measure decisions, not just conversations.',
      'Expand only when the evidence supports it.',
    ],
  },
  { type: 'h2', text: 'The practical next step' },
  {
    type: 'p',
    text: 'Connect your catalog, configure the assistant around a real customer question, and run it against a small set of products. Learn from the language customers use. The first month of conversations will tell you more than a year of assumptions.',
  },
]

export const EDGEAGEN_POSTS: EdgeagenPost[] = [
  {
    slug: 'introducing-conversational-ai-for-product-discovery',
    title: 'Introducing conversational AI for product discovery',
    excerpt:
      'Customers no longer want to browse endless menus and filters. AI shopping agents let them ask for what they need and receive personalized recommendations instantly.',
    category: 'Customer Stories',
    date: 'May 1, 2026',
    readTime: '7 min read',
    image: '/edgeagen/img/blog-feature-image1.webp',
    author: TEAM.antoine,
    body: discoveryBody,
  },
  {
    slug: 'introducing-ai-product-discovery',
    title: 'Introducing AI product discovery',
    excerpt:
      'A new layer for ecommerce teams that turns product data into a conversational, intent-led shopping experience.',
    category: 'Product',
    date: 'Apr 22, 2026',
    readTime: '5 min read',
    image: '/edgeagen/img/blog-main-image1.webp',
    author: TEAM.louis,
    body: productBody,
  },
  {
    slug: 'launching-advanced-ai-recommendations',
    title: 'Launching advanced AI recommendations',
    excerpt:
      'Recommendations that account for constraints, comparisons, and the real language shoppers use.',
    category: 'Product',
    date: 'Apr 8, 2026',
    readTime: '6 min read',
    image: '/edgeagen/img/blog-main-image2.webp',
    author: TEAM.sophie,
    body: recommendationsBody,
  },
  {
    slug: 'what-shoppers-really-want-from-ai',
    title: 'What shoppers really want from AI',
    excerpt: 'They are not asking for a chatbot. They are asking for a faster path to a confident decision.',
    category: 'Insights',
    date: 'Mar 27, 2026',
    readTime: '4 min read',
    image: '/edgeagen/img/blog-main-image3.webp',
    author: TEAM.antoine,
    body: defaultBody('Shoppers are not asking for a chatbot. They are asking for a faster path to a confident decision. The difference shapes every design choice.'),
  },
  {
    slug: 'catalog-readiness-for-ai-agents',
    title: 'Catalog readiness for AI agents',
    excerpt: 'The unglamorous work that determines whether your assistant gives useful answers.',
    category: 'Guides',
    date: 'Mar 18, 2026',
    readTime: '6 min read',
    image: '/edgeagen/img/blog-thumb-image4.webp',
    author: TEAM.louis,
    body: defaultBody('The quality of an AI shopping agent is bounded by the quality of the catalog behind it. Here is the practical readiness checklist.'),
  },
  {
    slug: 'designing-brand-safe-ai-conversations',
    title: 'Designing brand-safe AI conversations',
    excerpt: 'How policy, tone, and escalation rules keep automation from becoming a brand risk.',
    category: 'Guides',
    date: 'Mar 6, 2026',
    readTime: '5 min read',
    image: '/edgeagen/img/blog-thumb-image5.webp',
    author: TEAM.sophie,
    body: defaultBody('Automation without policy is a brand risk. The most effective AI conversations are constrained by clear rules and observable outcomes.'),
  },
  {
    slug: 'from-search-to-conversation',
    title: 'From search to conversation',
    excerpt: 'Why the search box is no longer the front door for high-intent shoppers.',
    category: 'Insights',
    date: 'Feb 24, 2026',
    readTime: '4 min read',
    image: '/edgeagen/img/blog-thumb-image6.webp',
    author: TEAM.antoine,
    body: defaultBody('The search box assumes customers know what to type. A conversational interface starts with what they actually need.'),
  },
  {
    slug: 'measuring-ai-commerce-impact',
    title: 'Measuring AI commerce impact',
    excerpt: 'A practical measurement frame for teams moving beyond conversation counts.',
    category: 'Guides',
    date: 'Feb 11, 2026',
    readTime: '7 min read',
    image: '/edgeagen/img/blog-thumb-image7.webp',
    author: TEAM.louis,
    body: defaultBody('Conversation volume is an activity metric, not an outcome. A useful measurement frame connects intent to product decisions and revenue.'),
  },
  {
    slug: 'the-new-product-page',
    title: 'The new product page',
    excerpt: 'What happens when product pages become conversations instead of static documents.',
    category: 'Product',
    date: 'Jan 29, 2026',
    readTime: '5 min read',
    image: '/edgeagen/img/blog-thumb-image8.webp',
    author: TEAM.sophie,
    body: defaultBody('Product pages were designed to present information. AI makes them capable of answering the question behind the visit.'),
  },
  {
    slug: 'ai-agents-and-the-future-of-retail',
    title: 'AI agents and the future of retail',
    excerpt: 'The interface is shifting from pages to assistants. Retail teams should prepare now.',
    category: 'Insights',
    date: 'Jan 16, 2026',
    readTime: '6 min read',
    image: '/edgeagen/img/blog-thumb-image9.webp',
    author: TEAM.antoine,
    body: defaultBody('AI assistants are becoming the first place customers ask product questions. Retail teams need a strategy for being the trusted source.'),
  },
  {
    slug: 'integrating-ai-without-replatforming',
    title: 'Integrating AI without replatforming',
    excerpt: 'How to add an AI layer to the commerce stack you already run.',
    category: 'Guides',
    date: 'Jan 8, 2026',
    readTime: '5 min read',
    image: '/edgeagen/img/blog-thumb-image10.webp',
    author: TEAM.louis,
    body: defaultBody('AI does not require a replatform. It requires clean interfaces between your catalog, your storefront, and the assistant.'),
  },
  {
    slug: 'building-an-ai-first-commerce-team',
    title: 'Building an AI-first commerce team',
    excerpt: 'The roles, rituals, and ownership model behind a durable AI program.',
    category: 'Insights',
    date: 'Dec 18, 2025',
    readTime: '6 min read',
    image: '/edgeagen/img/blog-thumb-image2.webp',
    author: TEAM.antoine,
    body: defaultBody('An AI program needs a clear owner, a shared metric, and a feedback loop from conversation to catalog. The org chart matters less than the operating rhythm.'),
  },
]

export function getEdgeagenPost(slug: string | undefined) {
  return EDGEAGEN_POSTS.find((post) => post.slug === slug)
}

