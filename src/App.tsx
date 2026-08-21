import { motion, useScroll } from 'framer-motion'
import FixedFilm from './components/FixedFilm'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Storytelling from './components/Storytelling'
import DashboardDemo from './components/DashboardDemo'
import BentoCompare from './components/BentoCompare'
import Integrations from './components/Integrations'
import SecurityShield from './components/SecurityShield'
import DemoCTA from './components/DemoCTA'
import Footer from './components/Footer'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-frost via-mid to-primary"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

export default function App() {
  return (
    <div id="top" className="relative min-h-screen">
      <FixedFilm />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Storytelling />
        <DashboardDemo />
        <BentoCompare />
        <Integrations />
        <SecurityShield />
        <DemoCTA />
      </main>
      <Footer />
    </div>
  )
}