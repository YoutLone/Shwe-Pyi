import Header from './components/Header'
import HeroSection from './components/HeroSection'
import MenuSection from './components/MenuSection'
import StorySection from './components/StorySection'
import ReviewsSection from './components/ReviewsSection'
import VisitSection from './components/VisitSection'

function App() {
  return (
    <main className="min-h-screen bg-parchment text-ink">
      <Header />
      <HeroSection />
      <MenuSection />
      <StorySection />
      <ReviewsSection />
      <VisitSection />
    </main>
  )
}

export default App
