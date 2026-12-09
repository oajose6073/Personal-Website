import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Why from './components/Why'
import { Contact, Faq, Footer, Process, Services } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper">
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
