'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = [
    {
      degree: 'B.Tech in Computer Science',
      institution: "St. Ann's College Of Engineering & Technology",
      period: 'Class of 2026',
      score: 'CGPA: 8.6',
      icon: '🎓',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'Narayana Junior College, Chirala',
      period: '2020 - 2022',
      score: '64%',
      icon: '📚',
      color: 'from-purple-500 to-pink-500',
    },
    {
      degree: 'Class-10 (SSC)',
      institution: 'ZPGH School, Vetapalem',
      period: '2019 - 2020',
      score: '92%',
      icon: '🏫',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl bottom-1/4 right-1/4 animate-float"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass rounded-2xl overflow-hidden hover:glow-blue transition-all duration-300"
              whileHover={{ scale: 1.02 }}
            >
              <div className={`h-2 bg-gradient-to-r ${edu.color}`}></div>
              
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="text-5xl">{edu.icon}</div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                        <p className="text-lg text-purple-400 font-semibold mb-2">{edu.institution}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Calendar size={16} />
                          <span className="text-sm">{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-400">
                          <Award size={16} />
                          <span className="text-sm font-semibold">{edu.score}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="glass p-8 rounded-2xl max-w-2xl mx-auto">
            <GraduationCap className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4 gradient-text">Academic Excellence</h3>
            <p className="text-slate-300 leading-relaxed">
              Consistently maintaining strong academic performance while actively engaging in AI research and 
              practical projects. Focused on bridging theoretical knowledge with real-world applications in 
              artificial intelligence and machine learning.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
