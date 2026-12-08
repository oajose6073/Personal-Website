import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Why from './components/Why'
import CustomCursor from './components/CustomCursor'
import { Contact, Faq, Footer, Process, Services } from './components/Sections'
import { banner } from './content'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <div className="min-h-screen bg-paper">
        <a href="#contact" className="block bg-ink px-5 py-2.5 text-center text-[13.5px] font-medium tracking-[.01em] text-cream hover:text-cream">
          {banner} <span className="text-accent">→</span>
        </a>
        <Nav />
        <main>
          <Hero />
          <Work />
          <About />
          <Why />
          <Process />
          <Services />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
