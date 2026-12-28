import { useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import GroupIntro from './components/GroupIntro'
import StatsBand from './components/StatsBand'
import CategoryShowcase from './components/CategoryShowcase'
import CompanyGrid from './components/CompanyGrid'
import WhyPraya from './components/WhyPraya'
import Headquarters from './components/Headquarters'
import ClosingCTA from './components/ClosingCTA'
import Footer from './components/Footer'
import StoryDrawer from './components/StoryDrawer'
import InquiryModal from './components/InquiryModal'

export default function App() {
  // Opening a category reveals its story; its CTA filters the portfolio.
  const [activeCategory, setActiveCategory] = useState(null)
  const [storyOpen, setStoryOpen] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)

  const openInquiry = () => setInquiryOpen(true)

  return (
    <>
      <Preloader />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-violet focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onEnquire={openInquiry} />

      <main id="main" className="relative z-10 bg-ink">
        <Hero />
        <GroupIntro onReadStory={() => setStoryOpen(true)} />
        <StatsBand />
        <CategoryShowcase
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
        <CompanyGrid
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          onEnquire={openInquiry}
        />
        <WhyPraya />
        <Headquarters />
        <ClosingCTA onEnquire={openInquiry} />
      </main>

      <Footer />

      <StoryDrawer open={storyOpen} onClose={() => setStoryOpen(false)} />
      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </>
  )
}
