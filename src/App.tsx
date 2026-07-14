import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustSection from './components/TrustSection'
import About from './components/About'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import TokenSection from './components/TokenSection'
import Tokenomics from './components/Tokenomics'
import Roadmap from './components/Roadmap'
import Stats from './components/Stats'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#050505' }}>
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <About />
        <Features />
        <HowItWorks />
        <Stats />
        <TokenSection />
        <Tokenomics />
        <Roadmap />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
