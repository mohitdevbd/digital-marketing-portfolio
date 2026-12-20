'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, X, ArrowRight, BarChart, Target, Globe } from 'lucide-react';
import Image from 'next/image';

interface Project {
  title: string;
  category: string;
  result: string;
  image: string;
  description: string;
  metrics: { label: string; value: string }[];
  liveLink?: string;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'Eco-Friendly E-commerce',
      category: 'Digital Strategy & SEO',
      result: '+150% Organic Traffic',
      image: 'https://picsum.photos/seed/project1/800/600',
      description: 'A complete digital overhaul for a sustainable lifestyle brand. We focused on technical SEO, content marketing, and conversion rate optimization to drive high-quality organic traffic.',
      metrics: [
        { label: 'Organic Growth', value: '150%' },
        { label: 'Conversion Rate', value: '+2.4%' },
        { label: 'Avg. Order Value', value: '+15%' },
      ],
      liveLink: 'https://example.com',
    },
    {
      title: 'Tech SaaS Launch',
      category: 'Performance Marketing',
      result: '5k+ Leads in 30 Days',
      image: 'https://picsum.photos/seed/project2/800/600',
      description: 'Strategic lead generation campaign for a B2B SaaS platform. Utilized targeted LinkedIn and Google Ads with high-converting landing pages to capture qualified leads.',
      metrics: [
        { label: 'Total Leads', value: '5,240' },
        { label: 'Cost Per Lead', value: '$12.50' },
        { label: 'Sales Pipeline', value: '$1.2M' },
      ],
      liveLink: 'https://example.com',
    },
    {
      title: 'Luxury Real Estate',
      category: 'Web Design & Branding',
      result: 'Premium Brand Positioning',
      image: 'https://picsum.photos/seed/project3/800/600',
      description: 'Developed a high-end web experience for a luxury real estate agency. The focus was on visual storytelling, immersive property tours, and a seamless user interface.',
      metrics: [
        { label: 'User Engagement', value: '+45%' },
        { label: 'Inquiry Volume', value: '+30%' },
        { label: 'Page Load Speed', value: '0.8s' },
      ],
      liveLink: 'https://example.com',
    },
    {
      title: 'Fitness App Growth',
      category: 'Social Media Ads',
      result: '$4.20 ROAS',
      image: 'https://picsum.photos/seed/project4/800/600',
      description: 'Scaling a fitness subscription app through Meta and TikTok ads. We implemented creative testing and audience segmentation to achieve a high return on ad spend.',
      metrics: [
        { label: 'ROAS', value: '4.2x' },
        { label: 'App Installs', value: '25k+' },
        { label: 'Retention Rate', value: '+12%' },
      ],
      liveLink: 'https://example.com',
    },
    {
      title: 'B2B Logistics Platform',
      category: 'SEO & Content Strategy',
      result: 'Top 3 for Key Terms',
      image: 'https://picsum.photos/seed/project5/800/600',
      description: 'Dominating the logistics industry search results through a robust content strategy and backlink building. We positioned the brand as a thought leader in the space.',
      metrics: [
        { label: 'Keyword Rankings', value: 'Top 3' },
        { label: 'Domain Authority', value: '+20' },
        { label: 'Organic Leads', value: '+85%' },
      ],
      liveLink: 'https://example.com',
    },
    {
      title: 'Fashion Retail Chain',
      category: 'Omnichannel Marketing',
      result: '25% Increase in Sales',
      image: 'https://picsum.photos/seed/project6/800/600',
      description: 'Bridging the gap between online and offline sales for a major fashion retailer. Implemented personalized email marketing and location-based mobile ads.',
      metrics: [
        { label: 'Total Sales', value: '+25%' },
        { label: 'Email ROI', value: '32x' },
        { label: 'Store Visits', value: '+18%' },
      ],
      liveLink: 'https://example.com',
    },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
              Selected <span className="text-gradient-teal">Works</span>
            </h3>
          </div>
          <p className="max-w-md text-gray-400">
            A showcase of successful campaigns and digital products that delivered 
            tangible business growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-3xl overflow-hidden glass cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-2 block">
                      {project.category}
                    </span>
                    <h4 className="text-2xl font-display font-bold text-white mb-2">{project.title}</h4>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold">
                      Result: {project.result}
                    </div>
                  </div>
                  <div className="p-3 rounded-full bg-teal-500 text-white glow-teal">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl glass rounded-[40px] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full glass text-white hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-video lg:aspect-auto lg:h-full min-h-[300px]">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
                </div>

                <div className="p-8 md:p-12">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-4 block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                    {selectedProject.title}
                  </h3>
                  
                  <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                    {selectedProject.metrics.map((metric) => (
                      <div key={metric.label} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="text-2xl font-display font-bold text-white mb-1">{metric.value}</div>
                        <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {selectedProject.liveLink && (
                      <a
                        href={selectedProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 rounded-full bg-gradient-teal text-white font-bold glow-teal flex items-center gap-2"
                      >
                        <Globe size={18} /> Visit Live Project
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="px-8 py-4 rounded-full glass text-white font-bold hover:bg-white/10 transition-colors"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
