import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCode, FaUser } from 'react-icons/fa';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      year: '2018 - 2022',
      gpa: '3.8/4.0',
    },
  ];

  const personalInfo = [
    { icon: FaUser, label: 'Name', value: 'Shafiq Ur Rehman' },
    { icon: FaGraduationCap, label: 'Degree', value: 'B.S. Computer Science' },
    { icon: FaCode, label: 'Experience', value: '2+ Years' },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          >
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Personal Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              I'm a passionate frontend developer with a keen eye for design and a love for creating 
              exceptional user experiences. With a strong foundation in modern web technologies, 
              I transform ideas into beautiful, functional, and responsive web applications.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              My journey in web development started during my college years, and since then, 
              I've been constantly learning and expanding my skill set. I believe in writing 
              clean, maintainable code and staying up-to-date with the latest industry trends.
            </motion.p>

            {/* Personal Info Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
            >
              {personalInfo.map((info, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-center"
                >
                  <info.icon className="text-primary-500 text-2xl mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">{info.label}</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{info.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Education & Skills Overview */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-8"
          >
            {/* Education Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <FaGraduationCap className="mr-3 text-primary-500" />
                Education
              </h3>
              {education.map((edu, index) => (
                <div key={index} className="space-y-2">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    {edu.degree}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">{edu.school}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">{edu.year}</p>
                  <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                    GPA: {edu.gpa}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Key Strengths */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Key Strengths
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Problem Solving',
                  'Creative Design',
                  'Team Collaboration',
                  'Attention to Detail',
                  'Fast Learning',
                  'Time Management',
                ].map((strength, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span className="text-gray-700 dark:text-gray-300">{strength}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
