"use client";

import { resumeData } from "@/src/lib/data";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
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

export default function About() {
  const { profile } = resumeData;

  return (
    <section 
      id="about" 
      className="py-20 bg-white dark:bg-gray-900"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8">
              About <span className="text-blue-600">Me</span>
            </h2>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-indigo-600 mx-auto mb-12"></div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              {profile}
            </p>
          </motion.div>

          {/* Personal Touch */}
          <motion.div 
            className="mt-12 grid md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            <motion.div 
              className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Passionate Developer</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                I am passionate about creating innovative solutions and beautiful user experiences.
              </p>
            </motion.div>

            <motion.div 
              className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Problem Solver</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                I thrive on solving complex problems and turning ideas into reality.
              </p>
            </motion.div>

            <motion.div 
              className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Continuous Learner</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                I am committed to continuous learning and staying updated with the latest technologies.
              </p>
            </motion.div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            className="mt-12"
            variants={itemVariants}
          >
            <motion.a
              href="#projects"
              className="inline-block bg-linear-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}