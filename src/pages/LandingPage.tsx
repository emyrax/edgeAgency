import { motion, useScroll } from 'framer-motion'
import FixedFilm from '../components/FixedFilm'
import LoadingOverlay from '../components/LoadingOverlay'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Storytelling from '../components/Storytelling'
import ServicesGrid from '../components/ServicesGrid'
import DashboardDemo from '../components/DashboardDemo'
import ProcessTimeline from '../components/ProcessTimeline'
import BentoCompare from '../components/BentoCompare'
import Integrations from '../components/Integrations'
import Verticals from '../components/Verticals'
import SecurityShield from '../components/SecurityShield'
import Engagements from '../components/Engagements'
import DemoCTA from '../components/DemoCTA'
import Footer from '../components/Footer'
import EdgeAIChat from '../components/EdgeAIChat'
import { PageMeta, organizationJsonLd } from '../lib/seo'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-frost via-mid to-primary"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

export default function LandingPage() {
  return (
    <div id="top" className="relative min-h-screen">
      <PageMeta
        title="The Edge Agent — Build the AI-Native Business"
        description="The AI-native agency taking businesses from experimenting with AI to operating with it: AI consulting, agents, automation, marketing and custom development."
        path="/"
        jsonLd={organizationJsonLd()}
      />
      <LoadingOverlay />
      <FixedFilm />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Storytelling />
        <ServicesGrid />
        <DashboardDemo />
        <ProcessTimeline />
        <BentoCompare />
        <Integrations />
        <Verticals />
        <SecurityShield />
        <Engagements />
        <DemoCTA />
      </main>
      <Footer />
      <EdgeAIChat />
    </div>
  )
}
