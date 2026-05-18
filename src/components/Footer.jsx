import { FaGithub, FaLinkedin} from "react-icons/fa6";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { FaRegFileAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow dark:bg-gray-900 md:mx-4"
    >
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link
            to="hero"
            smooth
            spy
            offset={-80}
            className="flex items-center max-md:justify-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse cursor-pointer"
          >
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Muhammad</span>
          </Link>
          <ul className="flex flex-wrap gap-8 items-center max-md:justify-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
            <li>
              <Link to="about" smooth spy offset={-80} className="menu-item">About Me</Link>
            </li>
            {/* <li>
              <Link to="projects" smooth spy offset={-80} className="menu-item">Projects</Link>
            </li> */}
            <li>
              <Link to="contact" smooth spy offset={-80} className="menu-item">Contact</Link>
            </li>
          </ul>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        
        <div className="flex justify-center space-x-6 mb-4">
          <a
            href="https://github.com/MuhammadDevel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            {/* <i className="fab fa-github text-xl"></i> */}
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-devel/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            {/* <i className="fab fa-linkedin text-xl"></i> */}
            <FaLinkedin />
          </a>
          {/* <Link href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
            <i className="fab fa-twitter text-xl"></i>
            <FaXTwitter />
          </Link> */}
        </div>

        {/* Resume Link */}
        <div className="text-center mb-4">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 text-sm text-white hover:text-blue-400 transition"
          >
            <FaRegFileAlt className="text-base" /> Download Resume
          </a>
        </div>

        <span className="block text-sm text-gray-500 text-center dark:text-gray-400">
          © 2026 <Link className="hover:underline" to="hero" smooth spy offset={-80}>Muhammad_Devel™</Link>. All Rights Reserved.
        </span>
      </div>
    </motion.footer>
  );
};

export default Footer;
