import { Link } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'

const MobileNavbar = ({ isOpen, setIsMenuOpen }) => {
  const handleScroll = (sectionId) => {
    if (isOpen) setIsMenuOpen(false)
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' })
  }

  const links = [
    { to: 'hero', label: 'Home' },
    { to: 'skills', label: 'Skills' },
    // { to: 'experience', label: 'Work Experience' },
    { to: 'projects', label: 'Projects' },
    { to: 'about', label: 'About Me' },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-1/2 h-screen fixed top-0 left-0 bg-background z-30 flex flex-col p-8"
          >
            <div className="ui-circle -ml-20 -mt-10"></div>
            <ul>
              {links.map((item) => (
                <li className="mb-5" key={item.to}>
                  <Link
                    to={item.to}
                    smooth
                    spy
                    offset={-80}
                    className="menu-item"
                    onClick={() => handleScroll(item.to)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="h-10 bg-primary text-white text-xs md:text-sm px-6 rounded hover:bg-blue-200 hover:text-primary"
              onClick={() => handleScroll('contact')}
            >
              Contact Me
            </motion.button>
          </motion.div>

          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-screen h-screen bg-overlayBg fixed top-0 left-0 z-20"
            onClick={() => setIsMenuOpen(false)}
          ></motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileNavbar
