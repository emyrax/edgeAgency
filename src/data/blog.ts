export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  author: string
  authorRole: string
  publishedAt: string
  updatedAt?: string
  readingTime: string
  tags: string[]
  content: string
}

export const SITE_URL = 'https://theedgeagent.com'

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-is-an-ai-agent-and-how-does-it-work',
    title: 'What Is an AI Agent and How Does It Work?',
    excerpt:
      'AI agents are the shift from tools that answer to systems that act. Here is a plain-English breakdown of how they perceive, reason and execute work.',
    author: 'The Edge Agent Team',
    authorRole: 'AI-Native Agency',
    publishedAt: '2026-07-14',
    updatedAt: '2026-08-10',
    readingTime: '6 min read',
    tags: ['AI Agents', 'Fundamentals'],
    content: `
<p>Most software waits for instructions. An <strong>AI agent</strong> is different: it pursues a goal, makes decisions along the way, and uses tools to get real work done — with minimal supervision.</p>

<h2>The three parts of every agent</h2>
<p>Every production agent shares the same anatomy:</p>
<ol>
<li><strong>Perception</strong> — the agent ingests context: customer messages, CRM records, documents, emails, database rows.</li>
<li><strong>Reasoning</strong> — a language model plans the next best action, weighing what it knows against the goal it was given.</li>
<li><strong>Action</strong> — the agent executes: calling APIs, updating records, drafting replies, triggering workflows, escalating to humans.</li>
</ol>
<p>This loop — perceive, reason, act — repeats until the goal is met or a human takes over.</p>

<h2>Agents vs. chatbots vs. automation</h2>
<p>A chatbot answers. A traditional automation repeats a fixed sequence of steps. An agent does neither: it decides <em>which</em> steps to take based on the situation, and adapts when reality does not match the plan.</p>
<p>That is why agents pair so well with workflow platforms like n8n, Make or Zapier — the platform handles deterministic plumbing, while the agent handles judgment calls.</p>

<h2>Where agents create value first</h2>
<ul>
<li><strong>Customer support</strong> — resolving tier-1 tickets end-to-end, escalating only genuine exceptions.</li>
<li><strong>Sales operations</strong> — qualifying inbound leads, enriching records, drafting personalised follow-ups.</li>
<li><strong>Back-office processing</strong> — reading invoices, extracting fields, reconciling documents against systems.</li>
<li><strong>Research &amp; monitoring</strong> — tracking competitors, summarising reports, briefing teams automatically.</li>
</ul>

<h2>What separates a demo from production</h2>
<p>A working prototype is days of work. A production agent needs guardrails, evaluation sets, human escalation paths, observability and clear ownership. That gap — not the model — is where most AI projects stall.</p>

<h2>The bottom line</h2>
<p>An AI agent is not magic; it is a well-scoped loop with good tooling and guardrails. Businesses that start with one high-volume, well-defined workflow typically see payback within weeks — then compound from there.</p>
`,
  },
  {
    slug: 'ai-automation-vs-traditional-automation',
    title: "AI Automation vs. Traditional Automation: What's Actually Different?",
    excerpt:
      'Rules break when reality changes. AI automation bends instead. A practical comparison of when to use rules, when to use models — and when to combine both.',
    author: 'The Edge Agent Team',
    authorRole: 'AI-Native Agency',
    publishedAt: '2026-07-28',
    readingTime: '5 min read',
    tags: ['AI Automation', 'Operations'],
    content: `
<p>If your business already runs automations, you have felt their ceiling: the moment input data looks even slightly different from what you expected, the whole chain breaks. That is the fundamental difference between traditional and AI automation.</p>

<h2>Traditional automation: perfect for predictable work</h2>
<p>Rule-based automation — if-this-then-that logic in Zapier, Make, n8n or a script — is fast, cheap and deterministic. It excels when:</p>
<ul>
<li>Inputs arrive in fixed formats</li>
<li>The correct action is always unambiguous</li>
<li>Exceptions can simply be rejected</li>
</ul>
<p>Payroll runs, webhook relays, scheduled reports — keep these rule-based forever.</p>

<h2>AI automation: built for messy reality</h2>
<p>Real business inputs are messy. Emails are written by humans. Invoices come in forty layouts. Customers describe the same problem ten different ways. This is where AI automation wins:</p>
<ul>
<li><strong>Understanding</strong> — extracting meaning from free text, images, PDFs and voice.</li>
<li><strong>Judgment</strong> — classifying, prioritising and routing without brittle keyword rules.</li>
<li><strong>Generation</strong> — drafting replies, summaries and documents in your brand voice.</li>
</ul>

<h2>The winning pattern: hybrid pipelines</h2>
<p>Mature stacks do not choose one or the other. They use AI for perception and judgment, then hand off to deterministic automation for execution. Example flow:</p>
<ol>
<li>Inbound email arrives (unstructured)</li>
<li>AI classifies intent, extracts entities, assigns priority</li>
<li>Rules route it: refund requests to billing queue, VIPs flagged, spam dropped</li>
<li>An AI agent drafts the reply; a human approves high-value ones</li>
<li>CRM updates fire through standard webhooks</li>
</ol>

<h2>How to decide what to automate first</h2>
<p>Score each candidate workflow on volume, variance and cost of error. High volume + low variance + low error cost = automate immediately with rules. High volume + high variance = AI automation territory. Low volume = leave it human for now.</p>

<h2>The bottom line</h2>
<p>You are not replacing your automation stack — you are giving it a brain. Start with one broken, manual process that rules could never handle, and let AI absorb the variance.</p>
`,
  },
  {
    slug: 'signs-your-business-is-ready-for-ai-consulting',
    title: '5 Signs Your Business Is Ready for AI Consulting',
    excerpt:
      'Not every company needs an AI strategy on Monday. These five signals mean it is time to bring in outside expertise — and what a good engagement should look like.',
    author: 'The Edge Agent Team',
    authorRole: 'AI-Native Agency',
    publishedAt: '2026-08-04',
    readingTime: '4 min read',
    tags: ['AI Consulting', 'Strategy'],
    content: `
<p>AI consulting pays for itself only when the timing is right. Bring experts in too early and you buy slideware; too late and competitors compound their lead. Here are the five clearest signs the moment is now.</p>

<h2>1. Your team experiments but nothing ships</h2>
<p>If people are using ChatGPT in scattered ways but no workflow has actually changed, you have energy without direction. A consultant turns ad-hoc usage into a roadmap with owners and outcomes.</p>

<h2>2. The same manual tasks dominate your week</h2>
<p>Data entry, quote preparation, report assembly, inbox triage. When recurring low-judgment work eats hours daily, that backlog is your fastest ROI — usually measurable within the first month.</p>

<h2>3. You cannot evaluate vendor claims</h2>
<p>Every SaaS pitch now says "powered by AI." Without internal expertise, procurement becomes guesswork. Outside advisors translate marketing into architecture questions before you sign contracts.</p>

<h2>4. Data exists but decisions do not use it</h2>
<p>Your CRM, ERP and support desk hold answers nobody can retrieve quickly. AI readiness audits routinely find six-figure value sitting in already-collected, never-surfaced data.</p>

<h2>5. Leadership wants AI but staff fear it</h2>
<p>The adoption gap kills more AI initiatives than technology ever will. Good engagements include training and change management, not just technical delivery — because a tool nobody trusts is a tool nobody uses.</p>

<h2>What a good first engagement looks like</h2>
<p>Beware anyone selling an 18-month transformation before understanding your business. The right shape is: a short audit producing a ranked opportunity list, then one pilot build with measurable success criteria, then scale what worked. Weeks, not years, to first value.</p>
`,
  },
  {
    slug: 'building-a-custom-ai-agent-for-customer-support',
    title: 'Building a Custom AI Agent for Customer Support: A Field Guide',
    excerpt:
      'From knowledge base prep to escalation design — the concrete steps of shipping a support agent that customers actually like and your team actually trusts.',
    author: 'The Edge Agent Team',
    authorRole: 'AI-Native Agency',
    publishedAt: '2026-08-12',
    readingTime: '7 min read',
    tags: ['AI Agents', 'Customer Support'],
    content: `
<p>Support is the most common — and most measurable — first agent deployment. Done right, it resolves the majority of tier-1 conversations instantly and hands humans the cases that genuinely need them. Here is the build path we follow.</p>

<h2>Step 1: Fix the knowledge base first</h2>
<p>An agent is only as good as its sources. Before any code: consolidate help articles, macros, past-ticket resolutions and policy docs into one clean corpus. Kill duplicates, update stale pages, write down the unwritten rules that live in your team's heads.</p>

<h2>Step 2: Define resolution boundaries explicitly</h2>
<p>List what the agent may resolve autonomously (order status, password resets, plan questions), what it drafts for approval (refunds above a threshold, contract wording), and what goes straight to humans (complaints with legal exposure, churn-risk accounts). Ambiguity here becomes bad customer experiences later.</p>

<h2>Step 3: Wire the tools, not just the chat</h2>
<p>A support agent that can only talk is a FAQ page. Real resolution requires actions: looking up orders, checking subscription state, issuing replacements, updating tickets. Each tool gets strict parameter validation and permission scopes.</p>

<h2>Step 4: Design escalation as a feature</h2>
<p>Customers forgive a handoff; they resent a dead end. Escalation must carry full conversation context so customers never repeat themselves, and route by topic and urgency — not just drop everything into one queue.</p>

<h2>Step 5: Evaluate before launch, monitor after</h2>
<p>Build a test set of 100+ real historical tickets. Measure resolution accuracy, tone and escalation correctness against human answers. After launch, review sampled conversations weekly, feed failures back into prompts and knowledge, and track deflection rate alongside CSAT — both must move together.</p>

<h2>What results look like</h2>
<p>Typical first-generation deployments resolve 40–70% of tier-1 volume, cut first-response time from hours to seconds, and — counterintuitively — raise team satisfaction, because humans finally work only on problems worthy of them.</p>
`,
  },
  {
    slug: 'ai-marketing-how-ai-is-changing-digital-campaigns',
    title: 'AI Marketing: How AI Is Quietly Rewriting Digital Campaigns',
    excerpt:
      'Creative generation is the visible tip. Underneath, AI has changed targeting, testing velocity, personalisation and reporting. What actually matters for marketers now.',
    author: 'The Edge Agent Team',
    authorRole: 'AI-Native Agency',
    publishedAt: '2026-08-18',
    readingTime: '5 min read',
    tags: ['AI Marketing', 'Growth'],
    content: `
<p>The loud part of AI marketing is generative — copy variations, image concepts, video scripts. But the deeper shift is structural: the entire campaign loop has compressed from weeks to days.</p>

<h2>Testing velocity is the new moat</h2>
<p>Marketing used to be constrained by production: one creative concept per sprint, one landing page per quarter. AI collapses that constraint. Teams that generate and test twenty angles per week learn things teams testing two per quarter cannot. Speed of learning, not size of budget, now decides winners.</p>

<h2>Personalisation stopped being a segment exercise</h2>
<p>"Small business vs enterprise" messaging was personalisation's old ceiling. Now the same campaign system can tailor copy to industry, funnel stage, past behaviour and stated pain points — dynamically, per visitor. The mechanics: structured audience data plus generation templates plus automated QA.</p>

<h2>Where AI fits across the funnel</h2>
<ul>
<li><strong>Acquisition</strong> — creative variation at volume, audience research synthesis, SERP and competitor analysis.</li>
<li><strong>Activation</strong> — dynamic landing copy, intelligent form flows, onboarding email variants.</li>
<li><strong>Retention</strong> — behavioural triggers drafted by agents, churn-risk detection, win-back sequences tuned per cohort.</li>
<li><strong>Reporting</strong> — cross-channel narratives generated from raw metrics, anomaly explanations in plain English.</li>
</ul>

<h2>The trap: generic output at scale</h2>
<p>Unedited AI content converges toward the same bland average everyone else publishes. The fix is feeding models your positioning, voice guidelines and real customer language — then keeping humans as editors, not typists. Brand distinctiveness is the asset; AI is the amplifier.</p>

<h2>Getting started pragmatically</h2>
<p>Pick one funnel stage drowning in manual work — usually creative iteration or reporting. Automate it fully, measure lift, document the playbook, then move to the next stage. Compounding beats revolution.</p>
`,
  },
  {
    slug: 'the-edge-agent-process-from-audit-to-production',
    title: 'Our Process: From Audit to Production AI in Weeks, Not Years',
    excerpt:
      'A transparent walkthrough of how The Edge Agent takes businesses from first conversation to running production AI — the six stages, deliverables and timelines.',
    author: 'The Edge Agent Team',
    authorRole: 'AI-Native Agency',
    publishedAt: '2026-08-24',
    readingTime: '4 min read',
    tags: ['Process', 'The Edge Agent'],
    content: `
<p>Most AI projects fail between the workshop and production. Our entire method is engineered around closing that gap. Here is exactly how an engagement runs.</p>

<h2>Stage 1: Discover (week 1)</h2>
<p>We audit workflows, data readiness, tooling and team capability. Output: an opportunity map scored by ROI and effort, with quick wins separated from strategic bets. No charge for surprises — if AI is not your best investment right now, we say so.</p>

<h2>Stage 2: Design (week 1–2)</h2>
<p>For the chosen pilot: success metrics defined up front, architecture sketched, guardrails specified, escalation paths agreed. You see exactly what will be built and how it will be measured before we build it.</p>

<h2>Stage 3: Build (weeks 2–4)</h2>
<p>Sprint-based development with weekly demos on real data — not sanitized demos. Integrations connect to your actual stack: CRM, ticketing, email, databases, wherever the work lives.</p>

<h2>Stage 4: Validate (week 4–5)</h2>
<p>Evaluation sets built from your historical cases. Accuracy, safety and edge behaviour measured systematically. Humans shadow the system before it earns autonomy.</p>

<h2>Stage 5: Launch (week 5–6)</h2>
<p>Phased rollout: internal first, then limited external scope, then full traffic. Monitoring dashboards live from day one. Your team trained on operation, not just usage.</p>

<h2>Stage 6: Scale</h2>
<p>Retainer mode: we iterate on performance data, expand to adjacent workflows, and transfer increasing ownership to your team. The goal is your independence — not permanent dependency.</p>

<h2>Why weeks matter</h2>
<p>Speed is not vanity. Every week in production generates real usage data that no strategy document can replicate. Small, fast, measured deployments beat grand transformations — every time we have seen it tried.</p>
<p>Ready to map your first opportunity? <a href="/#demo">Book a discovery call</a> — thirty minutes, zero obligation.</p>
`,
  },
]

export function getPostBySlug(slug: string | undefined): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
