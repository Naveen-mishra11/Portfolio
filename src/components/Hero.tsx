"use client";

import { resumeData } from "@/src/lib/data";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      damping: 12,
      stiffness: 100,
    },
  },
};

export default function Hero() {
  const { name, title, profile, contact } = resumeData;

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Side - Text Content */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <div className="space-y-4">
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white"
                variants={itemVariants}
              >
                Hi, I am{" "}
                <span className="bg-linear-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
                  {name}
                </span>
              </motion.h1>
              <motion.p
                className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 font-medium"
                variants={itemVariants}
              >
                {title}
              </motion.p>
            </div>

            <motion.p
              className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-lg"
              variants={itemVariants}
            >
              {profile}
            </motion.p>

            {/* Contact Info */}
            <motion.div
              className="flex flex-wrap gap-6"
              variants={itemVariants}
            >
              <motion.a
                href={`mailto:${contact.email}`}
              className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5 text-blue-600 group-hover:text-blue-700" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {contact.email}
                </span>
              </motion.a>
              <motion.a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-5 h-5 text-blue-600 group-hover:text-blue-700" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {contact.phone}
                </span>
              </motion.a>
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {contact.location}
                </span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.a
                href="#contact"
                className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </motion.a>
              <motion.a
                href="#projects"
                className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 transition-all duration-300 transform hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-4"
              variants={itemVariants}
            >
              <motion.a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors" />
              </motion.a>
              <motion.a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedin className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Image/Visual */}
          <motion.div
            className="flex justify-center lg:justify-end"
            variants={itemVariants}
          >
            <div className="relative">
              {/* Main Profile Image/Circle */}
              <motion.div
                className="w-80 h-80 lg:w-96 lg:h-96 bg-linear-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Profile Photo */}
                <div className="absolute inset-4 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
                  <Image
                    src="/images/Naveen_Photo.jpeg"
                    alt="Naveen Mishra"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 left-4 w-16 h-16 bg-white/20 rounded-full animate-bounce"></div>
                <div className="absolute top-16 right-8 w-12 h-12 bg-white/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-8 left-8 w-20 h-20 bg-white/25 rounded-full animate-bounce delay-500"></div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-sm">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </motion.a>
      </motion.div>
    </section>
  );
}