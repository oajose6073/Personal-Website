import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Why from './components/Why'
import { Contact, Faq, Footer, Process, Services } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen">
        {/* Page-wide glow, fixed so it moves with the reader. */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-0">
          <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-ember/20 blur-[140px]" />
          <div className="absolute -right-40 top-20 h-[620px] w-[620px] rounded-full bg-violet/25 blur-[150px]" />
          <div className="absolute bottom-[-200px] left-1/3 h-[520px] w-[520px] rounded-full bg-rose/10 blur-[150px]" />
        </div>
        <div className="relative z-10">
          <a href="#contact" className="block bg-grad px-4 py-2.5 text-center text-[13.5px] font-semibold">
            Free homepage preview for Winnipeg businesses. Text {`(431) 335-7253`}
          </a>
          <Nav />
          <main>
            <Hero />
            <Work />
            <Why />
            <Process />
            <Services />
            <Faq />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  )
}
