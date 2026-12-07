import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Why from './components/Why'
import About from './components/About'
import { Contact, Faq, Footer, Process, Services } from './components/Sections'
import { contact } from './content'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen">
        <a
          href="#contact"
          className="block bg-neutral px-4 py-2.5 text-center text-[13.5px] font-semibold text-neutral-content underline-offset-4 hover:underline"
        >
          Free homepage preview for Winnipeg businesses. Text {contact.phoneDisplay}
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
