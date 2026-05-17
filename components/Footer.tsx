'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-slate-400 flex items-center justify-center gap-2 flex-wrap">
            <span>© {currentYear} Pasumarthi Meghana.</span>
            <span className="flex items-center gap-1">
              Built with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> using Next.js & Framer Motion
            </span>
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Designed & Developed with passion for AI and innovation
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
