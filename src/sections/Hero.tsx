
import { motion } from 'motion/react'
import { useState, useEffect } from 'react'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'

const Hero = () => {
  const roles = [
    'Software Developer',
    'Backend Developer',
    'Problem Solver',
  ]

  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2200)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      data-constellation-theme="dark"
      className="relative min-h-screen w-full overflow-hidden
      bg-transparent px-6 flex items-center justify-center"
    >
      {/* Background glows */}
      <div className="absolute top-10 right-10 w-80 h-80
        bg-[#A78BFA]/10 rounded-full blur-[120px]" />

      <div className="absolute bottom-10 left-10 w-72 h-72
        bg-[#BD6652]/10 rounded-full blur-[120px]" />

      {/* Centered Hero Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto
        flex flex-col items-center justify-center text-center py-32">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-2
          rounded-full border border-white/10 bg-white/5 mb-8"
        >
          <Sparkles size={15} className="text-[#BD6652]" />
          <span className="text-sm text-[#CBD5E1]">
            SOFTWARE ENGINEERING STUDENT
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full font-['Space_Grotesk']
          text-5xl sm:text-6xl md:text-7xl lg:text-8xl
          font-bold leading-[1.1] tracking-tight text-white"
        >
          Hi, I'm Palak.
          <br />
          I build
          <br />
          <span className="font-['Playfair_Display'] italic
            font-medium text-transparent bg-clip-text
            bg-gradient-to-r from-[#A78BFA] to-[#BD6652]">
            digital experiences.
          </span>
        </motion.h1>

        <motion.p
          key={roleIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 text-xl md:text-2xl text-[#5EEAD4]"
        >
          {roles[roleIndex]}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-5 max-w-xl text-[#94A3B8]
          text-base md:text-lg leading-relaxed"
        >
          A software engineering student passionate about
          building practical applications, solving problems,
          and exploring technologies that turn ideas into reality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mt-9"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 px-7 py-4
            rounded-full bg-[#A78BFA] text-[#0B0D17]
            font-semibold hover:bg-[#C4B5FD] transition-colors"
          >
            Explore Projects <ArrowUpRight size={18} />
          </a>

          <a
            href="#contact"
            className="px-7 py-4 rounded-full border
            border-white/20 text-white hover:border-[#BD6652]
            hover:text-[#BD6652] transition-colors"
          >
            Let's Connect
          </a>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2
        flex items-center gap-2 text-[#94A3B8] text-xs
        tracking-widest hover:text-[#BD6652] transition-colors"
      >
        SCROLL TO EXPLORE <ArrowDown size={15} />
      </a>
    </section>
  )
}

export default Hero
