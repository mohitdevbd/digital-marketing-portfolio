'use client';

import React from 'react';
import { motion } from 'motion/react';

export default function Skills() {
  const skills = [
    { name: 'SEO & Content Strategy', level: 95 },
    { name: 'Facebook & Instagram Ads', level: 90 },
    { name: 'Google Ads (SEM)', level: 85 },
    { name: 'WordPress & Elementor', level: 92 },
    { name: 'Google Analytics & Data', level: 88 },
    { name: 'Email Marketing', level: 80 },
  ];

  return (
    <section className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-4">My Skills</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Mastering the <br />
              <span className="text-gradient-teal">Digital Landscape</span>
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              I combine creative thinking with technical proficiency to deliver 
              comprehensive marketing solutions. My skill set is constantly 
              evolving to stay ahead of industry trends.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Meta Ads', 'Google Ads', 'SEMRush', 'Ahrefs', 'Hotjar', 'Mailchimp', 'HubSpot'].map((tool) => (
                <span key={tool} className="px-4 py-2 rounded-xl glass text-xs font-semibold text-gray-300">
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-bold text-white uppercase tracking-wider">{skill.name}</span>
                  <span className="text-sm font-bold text-teal-400">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    className="h-full bg-gradient-teal glow-teal"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
