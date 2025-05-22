import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
import Circles from "../../components/Circles";
import emailjs from "@emailjs/browser";
import Head from "next/head";

// Icons
import { FaWhatsapp, FaEnvelope, FaUser, FaPhone } from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";
import { PiReadCvLogoDuotone } from "react-icons/pi";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Map the form field names to state property names
    const stateFieldMap = {
      user_name: "name",
      user_email: "email",
      message: "message",
    };

    const stateField = stateFieldMap[name] || name;

    setFormData({
      ...formData,
      [stateField]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Replace these with your actual EmailJS service ID, template ID, and public key
    const serviceId = "service_dxhj1ga";
    const templateId = "template_w0av6rf";
    const publicKey = "uEJ4A8kSn_96SwA-j";

    emailjs
      .sendForm(serviceId, templateId, form.current, publicKey)
      .then((result) => {
        console.log("Email successfully sent!", result.text);
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 3000);
      })
      .catch((error) => {
        console.error("Failed to send email:", error.text);
        setIsSubmitting(false);
        setError("Failed to send your message. Please try again later.");
      });
  };

  return (
    <>
      <Head>
        <title>{"Let's Connect"}</title>
        <meta
          name="description"
          content="Welcome to my portfolio website, where creativity meets technology. Explore my projects and discover how I can help you bring your ideas to life."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <div className="bg-primary/30 min-h-screen py-32 text-center xl:text-left">
        <Circles />

        <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
          {/* Text and Info */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.h2
              variants={fadeIn("right", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-4"
            >
              {"Let's"} <span className="text-yellow-400">Connect</span>
            </motion.h2>

            <motion.p
              variants={fadeIn("right", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
            >
              {"Have a project in mind or want to collaborate? I'd love to hear from you. Fill out the form or reach out directly through any of the contact methods below."}
            </motion.p>

            {/* Contact Info */}
            <motion.div
              variants={fadeIn("right", 0.6)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex flex-col gap-y-4 max-w-[500px] mx-auto xl:mx-0 mb-12"
            >
              {/* Name */}
              <div className="flex items-center gap-x-4">
                <div className="flex justify-center items-center w-12 h-12 bg-yellow-400/10 rounded-full text-yellow-400">
                  <FaUser size={20} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">Pamudu Chandeepa</h4>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-x-4">
                <div className="flex justify-center items-center w-12 h-12 bg-yellow-400/10 rounded-full text-yellow-400">
                  <FaEnvelope size={20} />
                </div>
                <a
                  href="mailto:pclokuhewa@gmail.com"
                  className="text-white/80 hover:text-yellow-400 transition-colors"
                >
                  pclokuhewa@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-x-4">
                <div className="flex justify-center items-center w-12 h-12 bg-yellow-400/10 rounded-full text-yellow-400">
                  <FaPhone size={20} />
                </div>
                <a
                  href="tel:+94718823065"
                  className="text-white/80 hover:text-yellow-400 transition-colors"
                >
                  +94 71 882 3065
                </a>
              </div>

              {/* CV */}
              <div className="flex items-center gap-x-4">
                <div className="flex justify-center items-center w-12 h-12 bg-yellow-400/10 rounded-full text-yellow-400">
                  <PiReadCvLogoDuotone size={20} />
                </div>
                <a
                  href="https://drive.google.com/uc?export=download&id=1ku69aAtzYfhHO_TZMr794rEhyYsGAODc"
                  className="text-white/80 hover:text-yellow-400 transition-colors"
                >
                  <span className="text-yellow-400 hover:text-white/80">Click here</span> to download my CV
                </a>
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/94718823065"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-x-2 w-full md:w-auto bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full mt-4 transition-colors"
              >
                <FaWhatsapp size={20} />
                <span>Message on WhatsApp</span>
              </a>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            variants={fadeIn("left", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-col w-full xl:max-w-[48%]"
          >
            <form
              ref={form}
              onSubmit={handleSubmit}
              className="flex flex-col gap-y-6 bg-black/20 backdrop-blur-sm p-8 rounded-2xl"
            >
              {error && (
                <div className="bg-red-600/20 border border-red-600 text-white p-4 rounded-lg">
                  {error}
                </div>
              )}

              <div className="relative">
                <input
                  type="text"
                  name="user_name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-14 bg-black/30 text-white rounded-lg px-6 outline-none border border-white/10 focus:border-yellow-400 transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div className="relative">
                <input
                  type="email"
                  name="user_email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-14 bg-black/30 text-white rounded-lg px-6 outline-none border border-white/10 focus:border-yellow-400 transition-colors"
                  placeholder="Your Email"
                />
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full h-48 bg-black/30 text-white rounded-lg p-6 outline-none border border-white/10 focus:border-yellow-400 transition-colors resize-none"
                  placeholder="Your Message"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex items-center justify-center gap-x-2 h-14 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-lg transition-colors ${
                  isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : isSubmitted ? (
                  <span>Message Sent!</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <HiPaperAirplane className="text-xl rotate-90" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center xl:text-left mt-6 text-white/50 text-sm pb-10">
              {"* Your message will be sent directly to my email inbox. I'll get back to you as soon as possible."}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Contact;
