'use client';

import React from 'react';
import { motion } from 'motion/react';

import Image from 'next/image';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '8+' },
    { label: 'Projects Completed', value: '150+' },
    { label: 'Avg. ROI Increase', value: '240%' },
    { label: 'Ad Spend Managed', value: '$2M+' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-4">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              Driving Growth Through <br />
              <span className="text-gradient-teal">Digital Excellence</span>
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              I am a Digital Marketing Expert and Web Strategist with a passion for 
              transforming businesses through innovative digital solutions. With over 
              8 years of experience, I specialize in bridging the gap between 
              creative marketing and technical execution.
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              My approach is simple: data-driven strategies that deliver measurable 
              results. Whether it&apos;s scaling a brand through performance marketing 
               or building high-performance websites, I focus on ROI and long-term 
              growth.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass p-2">
              <div className="w-full h-full rounded-2xl bg-[#111] relative overflow-hidden">
                {/* Placeholder for professional photo */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-blue-500/20" />
                <Image 
                  src="https://picsum.photos/seed/marketing/800/800" 
                  alt="Professional Portrait" 
                  fill
                  className="w-full h-full object-cover opacity-80 mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-teal-500/20 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-500/20 rounded-full blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
