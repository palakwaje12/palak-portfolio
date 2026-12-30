
import { motion } from 'motion/react'
import { GraduationCap, Users } from 'lucide-react'


const experiences = [
  {
    icon: GraduationCap,
    type: 'EDUCATION',
    period: '2025 — 2029',
    title: 'B.Tech in Computer Engineering',
    organization: 'VIT Pune',
    description:
      'Building a strong foundation in programming, data structures, algorithms and software engineering.',
    detail: 'Current CGPA: 9.18',
  },
  {
    icon: Users,
    type: 'LEADERSHIP',
    period: 'STUDENT ACTIVITIES',
    title: 'Outreach Coordinator',
    organization: 'I2IAOC · VIT Pune',
    description:
      'Contributing to outreach initiatives, promoting student events and connecting students with opportunities.',
    detail: 'Student Leadership',
  },
]

const Experience = () => {
  return (
    <section
      id="experience"
      data-constellation-theme="warm"
      className="py-28 px-6 md:px-16 lg:px-24 bg-transparent"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-[#5EEAD4] tracking-[0.25em] text-sm mb-4">
          MY JOURNEY
        </p>

        <h2 className="text-4xl md:text-6xl font-bold
          font-['Space_Grotesk'] mb-14">
          Experience & <span className="text-[#A78BFA]">Education.</span>
        </h2>

        
<div className="relative ml-3 border-l border-white/15 pl-8 md:ml-6 md:pl-12 space-y-12">
  {experiences.map((item, index) => {
    const Icon = item.icon

    return (
      <motion.div
        key={item.title}
        initial={{ opacity: 0, x: 25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 }}
        className="relative"
      >
        <div className="absolute -left-[41px] md:-left-[57px] top-1
          w-5 h-5 rounded-full bg-[#BD6652]
          border-4 border-[#0B0D17] shadow-[0_0_15px_#BD6652]" />

        <div className="flex flex-col sm:flex-row sm:items-center
          sm:justify-between gap-3 mb-4">
          <span className="text-[#5EEAD4] text-xs tracking-[0.2em]">
            {item.type}
          </span>

          <span className="text-sm text-[#94A3B8]">
            {item.period}
          </span>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-[#A78BFA]/10 shrink-0">
            <Icon size={23} className="text-[#A78BFA]" />
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white
              font-['Space_Grotesk'] mb-2">
              {item.title}
            </h3>

            <p className="text-[#A78BFA] mb-4">
              {item.organization}
            </p>

            <p className="text-[#94A3B8] leading-relaxed max-w-2xl">
              {item.description}
            </p>

            {item.detail && (
              <p className="text-sm text-[#5EEAD4] mt-4">
                {item.detail}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    )
  })}
</div>
      </div>
    </section>
  )
}

export default Experience
