import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt, 
  FaFigma,
  FaDatabase,
  FaBootstrap,
  FaSass
} from 'react-icons/fa';

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skills = [
    {
      name: 'HTML5',
      icon: FaHtml5,
      level: 95,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500',
    },
    {
      name: 'CSS3',
      icon: FaCss3Alt,
      level: 90,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
    {
      name: 'JavaScript',
      icon: FaJs,
      level: 85,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400',
    },
    {
      name: 'React',
      icon: FaReact,
      level: 88,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500',
    },
    {
      name: 'Node.js',
      icon: FaNodeJs,
      level: 75,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
    },
    {
      name: 'Git',
      icon: FaGitAlt,
      level: 82,
      color: 'text-red-500',
      bgColor: 'bg-red-500',
    },
    {
      name: 'Figma',
      icon: FaFigma,
      level: 70,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500',
    },
    {
      name: 'Database',
      icon: FaDatabase,
      level: 65,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500',
    },
    {
      name: 'Bootstrap',
      icon: FaBootstrap,
      level: 80,
      color: 'text-purple-600',
      bgColor: 'bg-purple-600',
    },
    {
      name: 'Sass',
      icon: FaSass,
      level: 78,
      color: 'text-pink-500',
      bgColor: 'bg-pink-500',
    },
  ];

  const categories = [
    {
      title: 'Frontend Development',
      skills: skills.filter(skill => 
        ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'Sass'].includes(skill.name)
      ),
    },
    {
      title: 'Backend & Tools',
      skills: skills.filter(skill => 
        ['Node.js', 'Git', 'Figma', 'Database'].includes(skill.name)
      ),
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-dark-800">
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
            Technical <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto"
          />
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            A comprehensive overview of my technical expertise and proficiency levels 
            in various web development technologies and tools.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-6"
            >
              <motion.h3
                variants={itemVariants}
                className="text-2xl font-bold text-gray-900 dark:text-white mb-6"
              >
                {category.title}
              </motion.h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 bg-gray-100 dark:bg-gray-700 rounded-lg`}>
                          <skill.icon className={`text-2xl ${skill.color}`} />
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {skill.name}
                        </h4>
                      </div>
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="relative">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ 
                            duration: 1.5, 
                            delay: index * 0.1,
                            ease: 'easeOut'
                          }}
                          className={`${skill.bgColor} h-3 rounded-full relative overflow-hidden`}
                        >
                          <motion.div
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatType: 'loop',
                              ease: 'linear',
                            }}
                            className="absolute inset-0 bg-white opacity-20"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-16 text-center"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-gray-900 dark:text-white mb-8"
          >
            Other Technologies
          </motion.h3>
          
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3"
          >
            {[
              'TypeScript', 'Vue.js', 'Next.js', 'Tailwind CSS', 'MongoDB',
              'PostgreSQL', 'Docker', 'AWS', 'GraphQL', 'REST APIs',
              'Jest', 'Webpack', 'CI/CD', 'Agile', 'Scrum'
            ].map((tech, index) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full shadow-md border border-gray-200 dark:border-gray-700"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
