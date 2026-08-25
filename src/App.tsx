import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import BlogLayout from './components/BlogLayout'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<BlogLayout />}>
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<BlogPost />} />
      </Route>
    </Routes>
  )
}
