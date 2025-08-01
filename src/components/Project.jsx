import { PROJECT_LIST } from '../utils/data';
import { motion } from 'framer-motion';

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

const Project = () => {
  return (
    <section id="projects" className="md:pb-16 md:pt-28 py-14">
      <motion.div
        className="container mx-auto px-6 lg:px-20 flex flex-col md:gap-16 gap-3"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Section Header */}
        <motion.h2
          className="text-primary text-2xl md:text-3xl font-semibold text-center pb-14 md:pb-4"
          variants={item}
        >
          Projects
        </motion.h2>

        {/* Project Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
        >
          {PROJECT_LIST.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300"
              variants={item}
              whileHover={{
                scale: 1.03,
                rotate: 0.5,
                boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.3)',
              }}
            >
              <img
                loading="lazy"
                src={project.image}
                alt={project.title}
                className="w-full max-h-60 object-contain mx-auto"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex space-x-4">
                  <a
                    href={project.liveLink}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    className="bg-gray-700 hover:bg-gray-600 text-white text-sm px-4 py-2 rounded"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Project;
