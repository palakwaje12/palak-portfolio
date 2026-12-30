

import { motion } from 'motion/react'

const skills = [
  'react',
  'js',
  'python',
  'cpp',
  'java',
  'html',
  'css',
  'mysql',
  'fastapi',
  'postgres',
  'git',
  'github',
  'docker',
  'ts',
  'c',
]

const Skills = () => {
  return (
    <section
      id="skills"
      data-constellation-theme="dark"
      className="relative py-28 px-6 bg-transparent overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold
            font-['Space_Grotesk'] text-white mb-6">
            Tech <span className="text-transparent bg-clip-text
              bg-gradient-to-r from-[#38BDF8] to-[#A78BFA]">
              Arsenal
            </span>
          </h2>

          <p className="text-[#94A3B8] text-base md:text-xl">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Technology logos */}
        <div className="flex flex-wrap justify-center gap-7 md:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="w-24 h-24 md:w-28 md:h-28
                flex items-center justify-center
                rounded-2xl border border-white/10
                bg-[#151821] hover:border-[#38BDF8]/50
                transition-colors duration-300"
            >
              <img
                src={`https://skillicons.dev/icons?i=${skill}`}
                alt={skill}
                className="w-12 h-12 md:w-16 md:h-16 object-contain"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
