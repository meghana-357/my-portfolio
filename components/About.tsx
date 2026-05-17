'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Code, Sparkles } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI & Machine Learning',
      description: 'Specialized in developing intelligent systems using deep learning and neural networks',
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'NLP Expertise',
      description: 'Building natural language processing solutions for real-world applications',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Computer Vision',
      description: 'Creating advanced object detection and image recognition systems',
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-2xl">
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                I am a passionate Computer Science & Engineering student at St. Ann's College Of Engineering & Technology, 
                specializing in Artificial Intelligence and Natural Language Processing. With a strong foundation in deep 
                learning and computer vision, I focus on building intelligent systems that solve real-world problems.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                My journey in AI has led me to work on diverse projects ranging from mental health support systems to 
                vehicle anomaly detection, always pushing the boundaries of what's possible with machine learning.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Currently maintaining a CGPA of 8.6, I am dedicated to continuous learning and staying at the forefront 
                of AI innovation. I believe in creating technology that makes a positive impact on society.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="glass p-6 rounded-xl hover:glow-blue transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-blue-400 mt-1">{feature.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                    <p className="text-slate-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
