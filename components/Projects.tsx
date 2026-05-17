'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Calendar, Cpu } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import Link from 'next/link';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      slug: 'mental-health-bot',
      title: 'Mental Health Support Bot',
      period: '07/2025 - 09/2025',
      tech: ['Python', 'Flask', 'NLP', 'Cohere API'],
      description: 'Developed an AI-based mental health support system that analyzes user text to detect emotions like stress, anxiety, and depression. Implemented sentiment analysis to understand psychological states and provide empathetic responses.',
      features: [
        'Real-time emotion detection from text input',
        'Sentiment analysis for psychological state assessment',
        'Empathetic AI-powered response generation',
        'Flask-based web interface for easy access',
      ],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      slug: 'vehicle-anomaly-detection',
      title: 'Vehicle Anomaly Detection using Deep Learning & AI',
      period: '12/2025',
      tech: ['Python', 'YOLO', 'Computer Vision', 'OpenCV'],
      description: 'Built a real-time traffic monitoring system that tracks vehicles and identifies abnormal behaviors like lane violations and wrong-direction movement. Generated automated alerts to improve road safety.',
      features: [
        'Real-time vehicle tracking and monitoring',
        'Anomaly detection for traffic violations',
        'Lane violation and wrong-direction detection',
        'Automated alert system for safety',
      ],
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                glareEnable={true}
                glareMaxOpacity={0.3}
                glareColor="lightblue"
                glarePosition="all"
                scale={1.02}
                transitionSpeed={2000}
              >
                <Link href={`/projects/${project.slug}`}>
                  <div className="glass rounded-2xl overflow-hidden hover:glow-blue transition-all duration-300 group cursor-pointer h-full">
                    <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                    
                    <div className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <Cpu className="text-purple-400 flex-shrink-0" size={24} />
                      </div>

                      <div className="flex items-center gap-2 text-slate-400 mb-4">
                        <Calendar size={16} />
                        <span className="text-sm">{project.period}</span>
                      </div>

                      <p className="text-slate-300 leading-relaxed mb-6">
                        {project.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-blue-300 mb-3">Key Features:</h4>
                        <ul className="space-y-2">
                          {project.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start gap-2 text-sm text-slate-400">
                              <span className="text-green-400 mt-1">▸</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                        >
                          <ExternalLink size={16} />
                          View Case Study
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </Link>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
