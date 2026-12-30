
import { motion } from 'motion/react'
import { Code2, GraduationCap, Rocket } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Development',
      description: 'Building practical applications and exploring backend and frontend technologies.',
    },
    {
      icon: GraduationCap,
      title: 'Learning',
      description: 'Strengthening my programming fundamentals, DSA and software engineering skills.',
    },
    {
      icon: Rocket,
      title: 'Growth',
      description: 'Exploring new technologies and working towards becoming a better software engineer.',
    },
  ]

  return (
    <section id="about" data-constellation-theme="warm" className="relative py-28 px-6 md:px-16 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#5EEAD4] tracking-[0.25em] text-sm mb-4"
        >
          GET TO KNOW ME
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold font-['Space_Grotesk'] mb-10"
        >
          More than just <span className="text-[#A78BFA]">code.</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          <p className="text-[#94A3B8] text-lg leading-relaxed">
            I'm Palak, a Software Engineering student at VIT Pune
            with a strong interest in software development.
            I enjoy turning ideas into practical applications,
            understanding how systems work, and continuously
            improving my problem-solving skills.

            <br /><br />

            From working with backend technologies to exploring
            frontend development, I'm building my foundation
            one project at a time.
          </p>

          <div className="grid gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="flex gap-4 p-5 rounded-2xl
                  border border-white/10 bg-[#151A2B]
                  hover:border-[#A78BFA]/50 transition-colors"
                >
                  <div className="p-3 h-fit rounded-xl bg-[#A78BFA]/10">
                    <Icon size={22} className="text-[#A78BFA]" />
                  </div>

                  <div>
                    <h3 className="text-white text-lg font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
