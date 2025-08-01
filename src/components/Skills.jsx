import { SKILLS } from "../utils/data";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Skills = () => {
  return (
    <section className="max-w-screen-xl px-6 mx-auto pb-20 pt-8" id="skills">
      <motion.div
        className="bg-gradient-to-br from-blue-950 to-slate-900 rounded-lg border border-blue-800/40 p-4 md:p-8"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h5
          className="text-xl font-medium mb-5 text-center"
          variants={item}
        >
          Skills
        </motion.h5>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          variants={container}
        >
          {SKILLS.map((skill, index) => {
            const isLast = index === SKILLS.length - 1;
            const isLonely = SKILLS.length % 3 === 1;

            return (
              <SkillsCard
                key={skill.id}
                icon={skill.icon}
                iconProps={skill.iconProps}
                title={skill.title}
                comment={skill.comment}
                className={isLast && isLonely ? "md:col-start-2" : ""}
              />
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

const SkillsCard = ({ icon: Icon, iconProps, title, comment, className = '' }) => {
  return (
    <motion.div
      className={`bg-slate-900 rounded border border-blue-900 p-5 ${className}`}
      variants={item}
    >
      <div className="flex items-center justify-between mb-5">
        <p className="text-base">{title}</p>
        <Icon className="text-primary text-3xl" {...iconProps} />
      </div>
      <p className="text-xs font-light leading-5 opacity-80">{comment}</p>
    </motion.div>
  );
};

export default Skills;
