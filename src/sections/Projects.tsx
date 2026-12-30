
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'PayFlow',
    category: 'Payroll Management System',
    status: 'In Progress',
    description:
      'A payroll management application designed to simplify employee management, salary processing and payroll operations.',
    tech: ['Python', 'FastAPI', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/palakwaje12/PayFlow',
    image: '/projects/payflow-dashboard.png',
  },
  {
    number: '02',
    title: 'PostgreSQL + FastAPI',
    category: 'Backend Development',
    status: 'Practice Project',
    description:
      'Exploring REST APIs, database integration and SQLAlchemy through a backend practice application.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    github: 'https://github.com/palakwaje12/postgre_fastapi.git',
    image: '/projects/fastapi-preview.png',
  },
]

const Projects = () => {
  return (
    <section
      id="projects"
      data-constellation-theme="dark"
      className="py-28 px-6 md:px-16 lg:px-24 bg-transparent"
    >
      <div className="max-w-6xl mx-auto">

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#5EEAD4] tracking-[0.25em] text-sm mb-4"
        >
          SELECTED WORK
        </motion.p>

        <h2 className="text-4xl md:text-6xl font-bold
          font-['Space_Grotesk'] mb-5 text-white">
          Things I've <span className="text-[#A78BFA]">built.</span>
        </h2>

        <p className="text-[#94A3B8] max-w-2xl mb-14">
          A collection of projects where I turn ideas into practical
          applications and explore new technologies.
        </p>

        <div className="flex flex-col gap-7">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              className="group flex flex-col md:flex-row
              items-center gap-7 md:gap-9 p-5 md:p-7
              rounded-3xl border border-white/10
              bg-[#151A2B]/90
              hover:border-[#A78BFA]/50
              transition-all duration-300"
            >

              {/* Project image */}
              <div className="w-full md:w-[42%] shrink-0">
                <div className="overflow-hidden rounded-2xl
                  border border-white/10">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="w-full aspect-[4/3] object-cover
                    group-hover:scale-105
                    transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Project information */}
              <div className="flex-1 min-w-0 w-full">

                <div className="flex flex-wrap justify-between
                  items-center gap-3 mb-5">
                  <span className="text-[#5EEAD4] font-mono text-sm">
                    / PROJECT {project.number}
                  </span>

                  <span className="text-xs px-3 py-1.5
                    rounded-full border border-[#A78BFA]/30
                    text-[#C4B5FD]">
                    {project.status}
                  </span>
                </div>

                <p className="text-[#A78BFA] text-sm mb-2">
                  {project.category}
                </p>

                <h3 className="text-2xl md:text-3xl font-bold
                  font-['Space_Grotesk'] text-white mb-4
                  group-hover:text-[#A78BFA] transition-colors">
                  {project.title}
                </h3>

                <p className="text-[#94A3B8] leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 rounded-full text-xs
                      bg-[#252B40] text-[#CBD5E1]
                      border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2
                  text-sm text-white hover:text-[#A78BFA]
                  transition-colors"
                >
                  View Code <ArrowUpRight size={17} />
                </a>

              </div>
            </motion.article>
          ))}

        </div>

        <p className="text-center text-[#94A3B8] mt-12">
          More projects coming soon... ✨
        </p>

      </div>
    </section>
  )
}

export default Projects
