import { ABOUT_ME_DATA } from '../utils/data'
import { motion } from "framer-motion"

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const AboutMe = () => {
  return (
    <motion.section
      className="max-w-screen-xl px-6 mx-auto !pt-12 py-10 md:py-24"
      id="about"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      <motion.h5
        className="text-primary text-2xl md:text-4xl font-semibold text-center pb-10 md:pb-14"
        variants={fadeInUp}
      >
        About Me
      </motion.h5>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 md:gap-4"
        variants={fadeInUp}
        transition={{ delay: 0.1 }}
      >
        <motion.img
          className="w-full h-auto object-cover object-top rounded-lg mb-4 md:mb-0"
          loading="lazy"
          src="/profile-pic-2.png"
          alt="profile pic"
          whileHover={{ scale: 1.03 }}
        />

        <motion.div
          className="col-span-2 bg-gradient-to-br from-blue-950 to-slate-900 rounded-lg border border-blue-800/40 p-6 flex flex-col justify-center items-center text-center"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
        >
          <p className="text-blue-50 text-xs md:text-[13px] font-normal text-justify leading-6">
            {ABOUT_ME_DATA.introduction} {ABOUT_ME_DATA.background}{" "}
            {ABOUT_ME_DATA.interests}
          </p>
          <br />
          <p className="text-blue-50 text-xs md:text-[13px] font-normal text-justify leading-6">
            {ABOUT_ME_DATA.skills} {ABOUT_ME_DATA.careerGoals}
          </p>
        </motion.div>
      </motion.div>

      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        <InfoCard count={ABOUT_ME_DATA.stats.yearsOfExperience} label="Years of Experience" />
        <InfoCard count={ABOUT_ME_DATA.stats.numberOfProjects} label="Projects Completed SuccessFully" />
        <InfoCard count={ABOUT_ME_DATA.stats.certificationsEarned} label="Certification Earned" />
      </div> */}
    </motion.section>
  )
}
// const InfoCard = ({ label, count }) => {
//   return (
//     <div className="bg-gradient-to-br from-blue-950 to-slate-900 rounded-lg border border-blue-800/40 px-4 md:px-6 py-3">
//       <h6 className="text-primary text-xl md:text-2xl font-semibold">{count}</h6>
//       <span className="text-blue-300 text-xs md:text-sm font-normal">{label}</span>
//     </div>
//   )
// }
export default AboutMe
