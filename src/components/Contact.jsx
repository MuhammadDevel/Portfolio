"use client"
import { PROFILE_DATA } from "../utils/data"
import { IoMdMail } from "react-icons/io"
import { IoLogoWhatsapp, IoPhonePortraitOutline } from "react-icons/io5"
import emailjs from "emailjs-com";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";


const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

const Contact = () => {

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => {
        setStatus(''); // Hide the status after 3 seconds
      }, 3000);

      // Cleanup the timer
      return () => clearTimeout(timer);
    }
  }, [status])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    // Debugging: Log form data
    console.log("Data being sent:", formData);

    // Handle missing data
    const dataToSend = {
      name: formData.name || "No Name Provided",
      email: formData.email || "no-reply@example.com",
      message: formData.message || "No Message Provided",
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        dataToSend,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        (response) => {
          console.log("Email sent successfully:", response);
          setStatus("Email sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("Error sending email:", error);
          setStatus("Failed to send email. Please try again.");
        }
      );
  };


  return (
    <motion.section
      className="max-w-screen-xl mx-auto px-6 pb-20"
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h5
        className="text-primary text-2xl md:text-4xl font-semibold pb-8 md:pb-14 text-center"
        variants={fadeInUp}
      >
        Contact
      </motion.h5>

      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-16">
        <motion.div variants={fadeInUp} custom={0.2}>
          <ContactInfoCard icon={<IoMdMail />} text={PROFILE_DATA.email} />
          <ContactInfoCard icon={<IoPhonePortraitOutline />} text={PROFILE_DATA.phone} />
          <ContactInfoCard icon={<IoLogoWhatsapp />} text={PROFILE_DATA.whatsapp} />
        </motion.div>

        <motion.div variants={fadeInUp} custom={0.4}>
          <h5 className="md:hidden text-cyan-300 text-lg font-medium mt-4 pb-5">Contact Form</h5>

          <form onSubmit={handleSubmit} className="flex flex-col">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="input-box"
              autoComplete="off"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="input-box"
              autoComplete="off"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="input-box"
              autoComplete="off"
              rows="3"
              required
            ></textarea>
            <button type="submit" className="primary-btn">
              SUBMIT
            </button>
          </form>
          {status && (
            <p className="mt-4 text-center text-sm text-gray-700">{status}</p>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
};

const ContactInfoCard = ({ icon, text }) => {
  return (
    <div className="flex items-center gap-5 bg-gradient-to-br from-blue-950 to-slate-900 rounded border border-blue-800/40 px-4 py-3 mb-5">
      <div className="w-10 h-10 text-xl text-cyan-300 flex items-center justify-center bg-sky-950 rounded border-cyan-700">
        {icon}
      </div>
      <p className="text-cyan-100 text-xs md:text-sm">{text}</p>
    </div>
  );
};

export default Contact
