import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
// import WorkExperience from './components/WorkExperience'
import AboutMe from './components/AboutMe'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Project from './components/Project'

const App = () => {
  return (
    <motion.div
      className='bg-background'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div
        style={{
          backgroundImage:
            'radial-gradient(rgba(229, 231, 235, 0.5) 0.2px, transparent 1px)',
          backgroundSize: '25px 25px',
          backgroundPosition: '50% 50%',
          backgroundRepeat: 'repeat',
          opacity: '2',
        }}
      >
        <Navbar />
        <Hero />
      </div>
      <Skills />
      {/* <WorkExperience /> */}
      {/* <Project /> */}
      <AboutMe />
      <Contact />
      <Footer />
    </motion.div>
  )
}

export default App
