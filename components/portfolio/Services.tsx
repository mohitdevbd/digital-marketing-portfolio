'use client';

import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, Share2, Search, Layout } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Digital Marketing Strategy',
      description: 'Comprehensive growth roadmaps tailored to your business goals and target audience.',
      icon: <BarChart3 className="text-teal-400" size={32} />,
      gradient: 'from-teal-500/20 to-cyan-500/20',
    },
    {
      title: 'Social Media Marketing',
      description: 'Building brand authority and engagement across all major social platforms.',
      icon: <Share2 className="text-blue-400" size={32} />,
      gradient: 'from-blue-500/20 to-indigo-500/20',
    },
    {
      title: 'SEO & Performance Marketing',
      description: 'Data-driven campaigns that dominate search results and maximize conversion rates.',
      icon: <Search className="text-cyan-400" size={32} />,
      gradient: 'from-cyan-500/20 to-teal-500/20',
    },
    {
      title: 'Website Design',
      description: 'High-performance, conversion-optimized websites built with WordPress & Elementor.',
      icon: <Layout className="text-indigo-400" size={32} />,
      gradient: 'from-indigo-500/20 to-blue-500/20',
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-4"
          >
            My Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white"
          >
            Solutions for <span className="text-gradient-teal">Modern Brands</span>
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-3xl glass hover:bg-white/10 transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl`} />
              
              <div className="relative z-10">
                <div className="mb-6 p-3 rounded-2xl bg-white/5 w-fit group-hover:bg-white/10 transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-display font-bold text-white mb-4">{service.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
