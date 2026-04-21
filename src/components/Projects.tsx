import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaCode, FaMobile, FaPalette } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  category: 'web' | 'mobile' | 'design';
  featured: boolean;
}

const Projects: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'design'>('all');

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

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform with user authentication, payment integration, and admin dashboard. Features include product catalog, shopping cart, order management, and real-time inventory tracking.',
      image: 'https://via.placeholder.com/400x250/3b82f6/ffffff?text=E-Commerce',
      techStack: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT', 'Tailwind CSS'],
      liveUrl: 'https://ecommerce-demo.example.com',
      githubUrl: 'https://github.com/johndoe/ecommerce-platform',
      category: 'web',
      featured: true,
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and comprehensive analytics dashboard.',
      image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Task+Manager',
      techStack: ['React', 'TypeScript', 'Firebase', 'Material-UI', 'Redux'],
      liveUrl: 'https://taskapp-demo.example.com',
      githubUrl: 'https://github.com/johndoe/task-management',
      category: 'web',
      featured: true,
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A responsive weather dashboard with location-based forecasts, interactive maps, historical data visualization, and severe weather alerts.',
      image: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Weather',
      techStack: ['Vue.js', 'OpenWeather API', 'Chart.js', 'Geolocation API', 'CSS3'],
      liveUrl: 'https://weather-demo.example.com',
      githubUrl: 'https://github.com/johndoe/weather-dashboard',
      category: 'web',
      featured: false,
    },
    {
      id: 4,
      title: 'Mobile Banking App',
      description: 'A mobile-first banking application with secure transactions, biometric authentication, budget tracking, and personalized financial insights.',
      image: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Banking',
      techStack: ['React Native', 'Node.js', 'PostgreSQL', 'JWT', 'Redux'],
      liveUrl: 'https://banking-demo.example.com',
      githubUrl: 'https://github.com/johndoe/mobile-banking',
      category: 'mobile',
      featured: true,
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'A modern portfolio website with smooth animations, dark mode support, responsive design, and optimized performance for showcasing creative work.',
      image: 'https://via.placeholder.com/400x250/ec4899/ffffff?text=Portfolio',
      techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'TypeScript', 'Vercel'],
      liveUrl: 'https://portfolio-demo.example.com',
      githubUrl: 'https://github.com/johndoe/portfolio-website',
      category: 'design',
      featured: false,
    },
    {
      id: 6,
      title: 'Social Media Dashboard',
      description: 'A comprehensive social media management dashboard with analytics, scheduling tools, multi-platform integration, and engagement tracking.',
      image: 'https://via.placeholder.com/400x250/06b6d4/ffffff?text=Social',
      techStack: ['Next.js', 'Prisma', 'PostgreSQL', 'Chart.js', 'REST APIs'],
      liveUrl: 'https://social-demo.example.com',
      githubUrl: 'https://github.com/johndoe/social-dashboard',
      category: 'web',
      featured: false,
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web':
        return <FaCode className="text-blue-500" />;
      case 'mobile':
        return <FaMobile className="text-green-500" />;
      case 'design':
        return <FaPalette className="text-purple-500" />;
      default:
        return <FaCode className="text-gray-500" />;
    }
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-dark-900">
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
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto"
          />
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Explore my recent work and side projects. Each project represents a unique 
            challenge and learning opportunity in web development.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {['all', 'web', 'mobile', 'design'].map((category) => (
            <motion.button
              key={category}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category as any)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  {getCategoryIcon(project.category)}
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-md text-xs font-medium">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                  >
                    <FaExternalLinkAlt size={14} />
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-800 dark:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
                  >
                    <FaGithub size={14} />
                    Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        {filteredProjects.length > 0 && (
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-center mt-12"
          >
            <motion.a
              href="https://github.com/johndoe"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              View More Projects on GitHub
            </motion.a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
