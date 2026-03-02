"use client";

import { resumeData } from "@/src/lib/data";
import { motion } from "framer-motion";
import { Education as EducationType } from "@/src/lib/types";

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

export default function Education() {
  const { education } = resumeData;

  return (
    <section 
      id="education" 
      className="py-20 bg-gray-50 dark:bg-gray-800"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Education
            </h2>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-indigo-600 mx-auto mb-16"></div>
          </motion.div>

          <div className="space-y-8">
            {education.map((edu: EducationType, index: number) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                variants={itemVariants}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-lg text-blue-600 font-semibold">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="bg-blue-100 dark:bg-gray-800 text-blue-800 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium">
                      {edu.year}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {edu.details}
                </p>
                
                {/* Academic Achievement */}
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Academic Achievement</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Consistently maintaining strong academic performance with a CGPA of 7.2
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Summary */}
          <motion.div 
            className="mt-16 text-center"
            variants={itemVariants}
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Academic Foundation
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Currently pursuing a Bachelor&apos;s degree in Computer Science & Engineering with a focus on 
                Artificial Intelligence and Machine Learning. Building a strong foundation in software 
                engineering principles and modern development practices.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}