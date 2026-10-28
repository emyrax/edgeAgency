import { Link } from 'react-router-dom'
import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { Eyebrow, Reveal } from '../components/edgeagen/Brand'

const sections = [
  {
    id: 'privacy',
    title: 'Privacy policy',
    body: [
      'edgeagen collects the information you choose to provide when you request a demo, contact us, or use the platform. This typically includes your name, work email, company, and details about your request.',
      'We use this information to respond to your request, provide the service, improve the product, and communicate about relevant updates. We do not sell personal information.',
      'When you connect a product catalog or other business systems, the data remains yours. We process it to provide the service and apply the access, retention, and security controls described in your agreement.',
      'You can request access, correction, or deletion of your personal information by contacting our team through the contact page.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms of service',
    body: [
      'These terms govern access to the edgeagen website and platform. By using the service, you agree to use it lawfully and in accordance with your subscription or enterprise agreement.',
      'You are responsible for the accuracy of the data you connect, the instructions you provide to your AI assistant, and the permissions you grant to your team.',
      'edgeagen is provided on an as-available basis. Enterprise plans may include additional service levels, security commitments, and support terms defined in a separate agreement.',
      'We may update these terms as the product evolves. Material changes will be communicated through the website or your account contact.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    body: [
      'The edgeagen website may use essential cookies to support navigation and basic functionality. Analytics, where enabled, is used to understand aggregate site performance and improve the experience.',
      'We aim to keep tracking minimal and avoid using third-party advertising cookies on this site.',
    ],
  },
]

export default function LegalPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Legal — edgeagen"
        description="edgeagen privacy policy, terms of service, and data practices."
        path="/legal"
      />
      <section className="border-b border-white/[0.07]">
        <div className="ea-container py-16 sm:py-20">
          <Reveal>
            <Eyebrow>Legal</Eyebrow>
            <h1 className="ea-h1 mt-6 max-w-3xl text-white">Clear terms for a serious product.</h1>
            <p className="mt-5 max-w-xl text-[14px] leading-7 text-white/48">
              The short version: your data stays yours, we use it to provide the service, and we aim to be specific about how the platform works.
            </p>
            <p className="mt-4 text-[11px] text-white/28">Last updated: May 1, 2026</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 pt-4 sm:pb-28">
        <div className="ea-container grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">On this page</p>
            <nav className="mt-4 space-y-2">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="block text-[13px] text-white/48 transition-colors hover:text-white">
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="max-w-3xl">
            {sections.map((section, index) => (
              <Reveal key={section.id} delay={index * 50}>
                <article id={section.id} className="scroll-mt-28 border-t border-white/[0.08] py-8 first:border-t-0 first:pt-0">
                  <h2 className="font-ea-display text-[30px] tracking-[-0.04em] text-white">{section.title}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[14px] leading-7 text-white/48">
                      {paragraph}
                    </p>
                  ))}
                </article>
              </Reveal>
            ))}
            <div className="mt-8 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6">
              <h2 className="text-sm font-semibold text-white">Questions about these terms?</h2>
              <p className="mt-2 text-[13px] leading-6 text-white/44">
                Our team can help. <Link to="/contact-us" className="text-ea-orange underline underline-offset-4">Contact us</Link> and we will route your question to the right person.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
