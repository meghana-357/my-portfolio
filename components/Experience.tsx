'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experience = {
    role: 'AI Intern',
    company: 'AIMERS',
    period: '2024',
    location: 'Remote',
    achievements: [
      'Developed and optimized an object detection model using deep learning to enhance real-time multi-object identification',
      'Created a Telegram bot with AI responses to automate queries and improve user engagement',
      'Built a voice AI chatbot leveraging NLP for natural language understanding and conversational interactions',
    ],
  };

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/4 left-1/4 animate-float"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass p-8 md:p-10 rounded-2xl hover:glow-blue transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className="text-blue-400" size={24} />
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{experience.role}</h3>
                </div>
                <p className="text-xl text-purple-400 font-semibold mb-2">{experience.company}</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar size={18} />
                  <span>{experience.period}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin size={18} />
                  <span>{experience.location}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-blue-300 mb-4">Key Achievements:</h4>
              {experience.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <CheckCircle className="text-green-400 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <p className="text-slate-300 leading-relaxed">{achievement}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8 pt-6 border-t border-slate-700"
            >
              <div className="flex flex-wrap gap-2">
                {['Deep Learning', 'Object Detection', 'Telegram Bot', 'NLP', 'Voice AI', 'Chatbot Development'].map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 rounded-full text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
