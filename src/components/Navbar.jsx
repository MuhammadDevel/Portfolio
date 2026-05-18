import { useState } from 'react'
import { Link } from 'react-scroll'
import { RiCloseFill } from 'react-icons/ri'
import { CgMenuMotion } from 'react-icons/cg'
import MobileNavbar from './MobileNavbar'
import { motion } from 'framer-motion'

const menuLinks = [
  { to: 'hero', label: 'Home' },
  { to: 'skills', label: 'Skills' },
  // { to: 'experience', label: 'Work Experience' },
  // { to: 'projects', label: 'Projects' },
  { to: 'about', label: 'About Me' },
  { to: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <>
      {/* Mobile Navbar Overlay */}
      {isMenuOpen && (
        <MobileNavbar isOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      )}

      {/* Main Navbar with Animation */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-screen hidden md:flex items-center justify-center py-4 fixed top-0 z-10"
      >
        <nav className="max-w-screen-xl bg-navbg rounded-xl shadow-lg shadow-sky-600/10 mx-auto py-3 px-6">
          <ul className="flex items-center gap-14">
            {menuLinks.map((item, index) => (
              <motion.li
                key={item.to}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <Link
                  to={item.to}
                  smooth
                  spy
                  offset={-80}
                  className="menu-item"
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
      </motion.div>

      {/* Hamburger Button */}
      <div className="p-3 fixed top-0 z-50">
        <button
          onClick={toggleMenu}
          className="w-11 h-11 text-2xl text-sky-300 bg-blue-800/40 border border-sky-900/80 backdrop-blur-lg flex items-center justify-center rounded md:hidden z-50 ml-auto"
        >
          {isMenuOpen ? <RiCloseFill /> : <CgMenuMotion />}
        </button>
      </div>
    </>
  )
}

export default Navbar
