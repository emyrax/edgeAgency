import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EdgeAIChat from '../components/EdgeAIChat'

export default function BlogLayout() {
  return (
    <div className="relative min-h-screen bg-base">
      <Navbar />
      <Outlet />
      <Footer />
      <EdgeAIChat />
    </div>
  )
}
