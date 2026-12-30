
import { motion } from 'motion/react'
import { ArrowUpRight, Mail } from 'lucide-react'

const Contact = () => {
  return (
    <section
      id="contact"
      data-constellation-theme="dark"
      className="py-28 px-6 md:px-16 lg:px-24 bg-transparent"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10
          bg-[#151A2B]/90 p-8 md:p-16 relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute -top-24 -right-20
            w-72 h-72 bg-[#A78BFA]/10 rounded-full blur-[100px]" />

          <div className="relative z-10">

            <p className="text-[#5EEAD4] tracking-[0.25em]
              text-sm mb-6">
              GET IN TOUCH
            </p>

            <h2 className="text-4xl md:text-6xl lg:text-7xl
              font-bold font-['Space_Grotesk']
              text-white leading-tight mb-7">
              Have an idea?
              <br />
              <span className="font-['Playfair_Display'] italic
                font-medium text-transparent bg-clip-text
                bg-gradient-to-r from-[#A78BFA] to-[#BD6652]
                Let's make it happen.
              </span>
            </h2>

            <p className="text-[#94A3B8] text-base md:text-lg
              leading-relaxed max-w-xl mb-10">
              I'm always excited to connect with developers,
              collaborate on meaningful projects, and explore
              opportunities to learn and grow together.
            </p>

            <a
              href="mailto:palakwaje1@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4
              rounded-full bg-[#A78BFA] text-[#0B0D17]
              font-semibold hover:bg-[#C4B5FD]
              hover:-translate-y-1 transition-all duration-300"
            >
              <Mail size={18} />
              Say Hello
              <ArrowUpRight size={18} />
            </a>

            <div className="flex flex-wrap gap-8 mt-14 pt-8
              border-t border-white/10">

              <a
                href="https://github.com/palakwaje12"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2
                text-[#94A3B8] hover:text-[#A78BFA]
                transition-colors"
              >
                <span className="font-bold text-lg">GH</span>
                GitHub <ArrowUpRight size={15} />
              </a>

              <a
                href="https://www.linkedin.com/in/palak-waje-031107370/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2
                text-[#94A3B8] hover:text-[#A78BFA]
                transition-colors"
              >
                <span className="font-bold text-lg">in</span>
                LinkedIn <ArrowUpRight size={15} />
              </a>

            </div>
          </div>
        </motion.div>

        <p className="text-center text-[#64748B]
          text-sm mt-12">
          © 2026 Palak. Built with React & lots of curiosity.
        </p>

      </div>
    </section>
  )
}

export default Contact
