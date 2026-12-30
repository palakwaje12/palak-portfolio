
import Navbar from './components/Navbar'
import ConstellationBackground from './components/ConstellationBackground'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

function App() {
  return (
    <main className="relative min-h-screen bg-[#0B0D17]">
      <ConstellationBackground />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </main>
  )
}

export default App
