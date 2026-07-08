import { PROFILE_DATA } from '../utils/data';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.6, ease: "easeOut" },
  }),
};

const Hero = () => {
  const {
    name,
    tagline,
    jobTitle,
    location,
    email,
    skills,
  } = PROFILE_DATA;

  return (
    <section className="max-w-screen-xl flex items-center flex-col gap-14 lg:flex-row lg:item-center pt-16 lg:pt-48 pb-20 px-6 mx-auto" id="hero">

      {/* LEFT: TEXT SIDE */}
      <motion.div
        className="flex-1 text-center lg:text-left z-[1]"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
      >
        <span className="text-sm lg:text-lg text-blue-200 font-thin">Data Analyst • AI Student</span>
        <motion.h2
          className="text-3xl mt-3 lg:text-5xl lg:mt-5"
          variants={fadeUp}
          custom={2}
        >
          {name}
        </motion.h2>
        <motion.p
          className="w-full text-xs font-light text-neutral-50 leading-5 my-6 xl:w-[30vw] lg:text-sm lg:leading-6 lg:my-8"
          variants={fadeUp}
          custom={3}
        >
          {tagline}
        </motion.p>
        <motion.div variants={fadeUp} custom={4}>
          <Link to="contact" smooth spy offset={-80}>
            <button className="primary-btn">Contact Me</button>
          </Link>
        </motion.div>
      </motion.div>

      {/* RIGHT: PROFILE CARD */}
      <motion.div
        className="flex gap-2 justify-center lg:gap-3 xl:gap-5 z-[1]"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={2}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="w-full max-w-[403px] bg-gradient-to-br from-blue-950 to-slate-900 rounded-lg border border-blue-950 p-6 mx-auto lg:w-[403px]"
        >
          <div className="flex items-center justify-center">
            <img
              loading="lazy"
              src="/profile-pic-1.png"
              className="hero-img w-24 h-24 rounded-full lg:w-28 lg:h-28"
              alt="img-one"
            />
          </div>

          <div className="bg-cardbg rounded-md text-center mt-3 p-4">
            <h5 className="text-sm lg:text-base text-white">{name}</h5>
            <p className="text-slate-500 text-xs lg:text-sm font-medium mt-1">{jobTitle}</p>
            <div className="flex items-center justify-center gap-2 text-slate-500 text-xs mt-1">
              <HiOutlineLocationMarker />
              <p className="font-medium">{location}</p>
            </div>
          </div>

          <InfoTitle
            icon={<FiMail size={20} className="text-sky-400" />}
            text={email}
          />
          {/* <InfoTitle
            icon={<MdOutlineBadge size={20} className="text-sky-400" />}
            text={${yearsOfExperience} years of Experience}
          /> */}
          <div className="flex items-center gap-2 flex-wrap my-3">
            {skills.map((item) => (
              <div
                key={item}
                className="text-[11px] bg-blue-800/30 rounded lg:text-xs px-3 py-1"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 justify-center flex-wrap">
            <div className="bg-blue-800/30 p-2 rounded">
              <FaGithub className="text-lg lg:text-xl" />
            </div>
            <div className="bg-blue-800/30 p-2 rounded">
              <FaLinkedin className="text-lg lg:text-xl" />
            </div>
            {/* <div className="bg-blue-800/30 p-2 rounded">
              <FaXTwitter className="text-lg lg:text-xl" />
            </div> */}
          </div>
        </motion.div>
      </motion.div>

      <div className="ui-circle absolute top-6 lg:top-10 -left-10 lg:left-0"></div>
    </section>
  );
};

const InfoTitle = ({ icon, text }) => {
  return (
    <motion.div
      className="flex items-center gap-4 bg-cardbg p-4 mt-3 rounded-md"
      variants={fadeUp}
      custom={5}
    >
      {icon}
      <p className="text-xs lg:text-sm font-normal">{text}</p>
    </motion.div>
  );
};

export default Hero;
