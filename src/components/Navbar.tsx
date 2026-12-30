
import { motion } from 'motion/react'

const Navbar = () => {
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50
      flex items-center justify-between gap-5
      w-[94%] max-w-5xl px-5 md:px-7 py-4
      rounded-full border border-white/10
      bg-[#151A2B]/85 backdrop-blur-xl shadow-lg"
    >
      {/* Logo */}
      <a href="#home" className="shrink-0">
        <h1 className="text-xl font-bold text-white
          font-['Space_Grotesk']">
          Palak<span className="text-[#A78BFA]">.</span>
        </h1>
      </a>

      {/* Navigation links */}
      <div className="hidden md:flex items-center gap-5 lg:gap-7
        text-sm text-gray-300">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="relative hover:text-[#A78BFA]
            transition-colors duration-300
            after:absolute after:left-0 after:-bottom-1
            after:w-0 after:h-[2px] after:bg-[#A78BFA]
            hover:after:w-full after:transition-all"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Social links */}
      <div className="flex items-center gap-3 md:gap-5 text-xs md:text-sm
        shrink-0">
        <a
          href="https://github.com/palakwaje12"
          target="_blank"
          rel="noreferrer"
          className="text-gray-300 hover:text-[#A78BFA]
          transition-colors"
        >
          GitHub ↗
        </a>

        <a
          href="https://www.linkedin.com/in/palak-waje-031107370/"
          target="_blank"
          rel="noreferrer"
          className="text-gray-300 hover:text-[#A78BFA]
          transition-colors"
        >
          LinkedIn ↗
        </a>
      </div>
    </motion.nav>
  )
}

export default Navbar
