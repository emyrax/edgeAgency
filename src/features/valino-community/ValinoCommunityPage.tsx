import { useCallback, useEffect, useRef } from 'react'
import { PageMeta } from '../../lib/seo'
import { SITE_URL } from '../../data/edgeagen'
import { COURSE } from './data/courseData'
import { ValinoNav } from './components/ValinoNav'
import { ValinoHero } from './components/ValinoHero'
import { ToolsTicker } from './components/ToolsTicker'
import { Pillars } from './components/Pillars'
import { CurriculumModules } from './components/CurriculumModules'
import { InstructorSection } from './components/InstructorSection'
import { PricingTiers } from './components/PricingTiers'
import { ClassDetails } from './components/ClassDetails'
import { FaqSection } from './components/FaqSection'
import { FinalCta } from './components/FinalCta'
import { ValinoFooter } from './components/ValinoFooter'
import { MobileEnrollBar } from './components/MobileEnrollBar'
import { goToRegistration } from './lib/registrationForm'
import { ValinoMotion } from './components/ValinoMotion'
import './valino.css'

const PAGE_PATH = '/community/valino-comdies'
const PAGE_DESCRIPTION =
  'Learn content creation and video editing with Valino Comedies. A practical, phone-first class covering ideas, filming, CapCut editing, posting and monetization.'

const socialProfiles = COURSE.instructor.audience.channels.flatMap((channel) =>
  channel.href ? [channel.href] : [],
)

function instructorJsonLd(): Record<string, unknown> {
  return {
    '@type': 'Person',
    name: COURSE.instructor.name,
    jobTitle: COURSE.instructor.titleLine,
    description: COURSE.instructor.about.join(' '),
    url: `${SITE_URL}${PAGE_PATH}`,
    sameAs: socialProfiles,
    knowsAbout: COURSE.instructor.skills.map((skill) => skill.title),
  }
}

function courseJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: COURSE.title,
    description: PAGE_DESCRIPTION,
    image: `${SITE_URL}/valino/flyer.jpg`,
    inLanguage: 'en',
    instructor: instructorJsonLd(),
    provider: {
      '@type': 'Organization',
      name: 'Valino Comedies',
      telephone: COURSE.phones.callHref.replace('tel:', ''),
      url: COURSE.phones.whatsappHref,
      sameAs: socialProfiles,
    },
    offers: COURSE.tiers.map((tier) => ({
      '@type': 'Offer',
      name: tier.name,
      price: tier.price,
      priceCurrency: 'NGN',
      description: tier.note,
      availability: 'https://schema.org/InStock',
    })),
  }
}

function faqJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: COURSE.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export default function ValinoCommunityPage() {
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    document.body.classList.add('valino-body')
    return () => document.body.classList.remove('valino-body')
  }, [])

  const openEnrollment = useCallback(() => {
    goToRegistration()
  }, [])

  return (
    <div ref={rootRef} className="valino-root">
      <PageMeta
        title="Content Creation & Video Editing Class — Valino Comedies"
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
        ogImage={`${SITE_URL}/valino/flyer.jpg`}
        siteName="Valino Comedies"
        jsonLd={[courseJsonLd(), faqJsonLd()]}
      />

      <ValinoMotion root={rootRef} />
      <ValinoNav onEnroll={openEnrollment} />

      <main>
        <ValinoHero onEnroll={openEnrollment} />
        <ToolsTicker />
        <Pillars />
        <CurriculumModules modules={COURSE.modules} onEnroll={openEnrollment} />
        <InstructorSection onEnroll={openEnrollment} />
        <PricingTiers tiers={COURSE.tiers} onEnroll={openEnrollment} />
        <ClassDetails />
        <FaqSection />
        <FinalCta onEnroll={openEnrollment} />
      </main>

      <ValinoFooter />
      <MobileEnrollBar onEnroll={openEnrollment} />
    </div>
  )
}
