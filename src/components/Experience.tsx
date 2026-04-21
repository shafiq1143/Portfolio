import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

interface TimelineItem {
  id: number;
  type: 'work' | 'education';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string[];
  current?: boolean;
}

const Experience: React.FC = () => {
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

  const timelineItems: TimelineItem[] = [
    {
      id: 1,
      type: 'work',
      title: 'Frontend Developer',
      organization: 'Tech Solutions Inc.',
      location: 'Kohat',
      period: '2022 - Present',
      current: true,
      description: [
        'Developed and maintained responsive web applications using React and TypeScript',
        'Collaborated with UX/UI designers to implement pixel-perfect designs',
        'Optimized application performance, resulting in 40% faster load times',
        'Mentored junior developers and conducted code reviews',
        'Implemented CI/CD pipelines and automated testing workflows',
      ],
    },
    {
      id: 2,
      type: 'work',
      title: 'Junior Frontend Developer',
      organization: 'Digital Agency Pro',
      location: 'Kohat',
      period: '2021 - 2022',
      description: [
        'Built client websites using modern frontend technologies',
        'Participated in agile development processes and daily standups',
        'Created reusable component libraries and design systems',
        'Worked closely with backend teams to integrate RESTful APIs',
        'Contributed to cross-browser compatibility and accessibility improvements',
      ],
    },
    {
      id: 3,
      type: 'work',
      title: 'Frontend Development Intern',
      organization: 'Startup Hub',
      location: 'Kohat',
      period: '2020 - 2021',
      description: [
        'Assisted in developing features for the company\'s main product',
        'Learned and implemented React best practices and design patterns',
        'Participated in code reviews and team meetings',
        'Created responsive layouts using CSS Grid and Flexbox',
        'Gained experience with version control and collaborative development',
      ],
    },
    {
      id: 4,
      type: 'education',
      title: 'Bachelor of Science in Computer Science',
      organization: 'University of Technology',
      location: 'Kohat',
      period: '2018 - 2022',
      description: [
        'Graduated Summa Cum Laude with 3.8 GPA',
        'Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems',
        'Dean\'s List for all semesters',
        'Member of Computer Science Club and Web Development Team',
        'Completed senior project: E-commerce platform with React and Node.js',
      ],
    },
    {
      id: 5,
      type: 'education',
      title: 'Full Stack Web Development Bootcamp',
      organization: 'Code Academy',
      location: 'Online',
      period: '2020',
      description: [
        'Intensive 12-week program covering modern web development',
        'Technologies: React, Node.js, MongoDB, Express.js',
        'Built 5 full-stack projects including a social media application',
        'Received certificate of excellence and top 5% completion',
      ],
    },
  ];

  const getIcon = (type: string) => {
    return type === 'work' ? (
      <FaBriefcase className="text-primary-500" />
    ) : (
      <FaGraduationCap className="text-green-500" />
    );
  };

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-dark-800">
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
            Experience & <span className="gradient-text">Education</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto"
          />
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            My professional journey and educational background, showcasing the experiences 
            that have shaped my skills and expertise in web development.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-500 to-primary-300 hidden md:block" />

          <div className="space-y-12">
            {timelineItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full border-4 border-primary-500 flex items-center justify-center z-10 hidden md:flex">
                  {getIcon(item.type)}
                </div>

                {/* Mobile Timeline Dot */}
                <div className="absolute left-8 w-8 h-8 bg-white dark:bg-gray-800 rounded-full border-4 border-primary-500 flex items-center justify-center z-10 md:hidden">
                  {getIcon(item.type)}
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                  } ml-16 md:ml-0`}
                >
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-semibold mb-1">
                        {item.organization}
                      </p>
                      <div className={`flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 ${
                        index % 2 === 0 ? 'md:justify-end' : ''
                      }`}>
                        <div className="flex items-center gap-1">
                          <FaCalendar size={12} />
                          <span>{item.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaMapMarkerAlt size={12} />
                          <span>{item.location}</span>
                        </div>
                      </div>
                      {item.current && (
                        <span className="inline-block mt-2 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-xs font-semibold">
                          Currently Working
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <ul className="space-y-2">
                      {item.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="text-gray-700 dark:text-gray-300 text-sm flex items-start gap-2"
                        >
                          <span className="text-primary-500 mt-1">{'\u2022'}</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-20 text-center"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-gray-900 dark:text-white mb-8"
          >
            Key Achievements
          </motion.h3>
          
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                number: '3+',
                label: 'Years of Experience',
                description: 'Professional web development',
              },
              {
                number: '20+',
                label: 'Projects Completed',
                description: 'Across various technologies',
              },
              {
                number: '5+',
                label: 'Technologies Mastered',
                description: 'Modern frontend frameworks',
              },
            ].map((achievement, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
              >
                <div className="text-4xl font-bold gradient-text mb-2">
                  {achievement.number}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {achievement.label}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
