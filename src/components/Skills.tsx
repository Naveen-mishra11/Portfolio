"use client";

import { resumeData } from "@/src/lib/data";
import { motion } from "framer-motion";
import { Skill } from "@/src/lib/types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

const SkillCategory = ({ category, skills }: { category: string; skills: Skill[] }) => {
  const filteredSkills = skills.filter(skill => skill.category === category);
  
  if (filteredSkills.length === 0) return null;

  return (
    <motion.div variants={itemVariants}>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 capitalize">
        {category}
      </h3>
      <div className="space-y-4">
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {skill.name}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {skill.level}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-linear-to-r from-blue-600 to-indigo-600 rounded-full relative"
                initial={{ width: "0%" }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
              >
                <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default function Skills() {
  const { skills } = resumeData;

  return (
    <section 
      id="skills" 
      className="py-20 bg-gray-50 dark:bg-gray-800"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              My <span className="text-blue-600">Skills</span>
            </h2>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-indigo-600 mx-auto mb-16"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <SkillCategory category="Frontend" skills={skills} />
            <SkillCategory category="Backend" skills={skills} />
            <SkillCategory category="Database" skills={skills} />
            <SkillCategory category="Tools" skills={skills} />
          </div>

          {/* Skills Summary */}
          <motion.div 
            className="mt-16 text-center"
            variants={itemVariants}
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Technical Proficiency
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                With expertise in modern web technologies and a passion for clean, efficient code, 
                I bring ideas to life through innovative solutions that deliver exceptional user experiences.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}