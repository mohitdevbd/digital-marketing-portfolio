'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechFlow',
      content: 'Working with this team was a game-changer for our SaaS launch. The ROI we saw in the first 3 months was incredible.',
      avatar: 'https://picsum.photos/seed/user1/100/100',
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director, EcoStyle',
      content: 'The SEO strategy provided was thorough and effective. We saw a 150% increase in organic traffic within months.',
      avatar: 'https://picsum.photos/seed/user2/100/100',
    },
    {
      name: 'Emma Williams',
      role: 'Founder, Bloom Retail',
      content: 'The website design is not only beautiful but also converts like crazy. Highly recommend for any serious brand.',
      avatar: 'https://picsum.photos/seed/user3/100/100',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            What My <span className="text-gradient-teal">Clients Say</span>
          </h3>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass p-10 md:p-16 rounded-[40px] text-center relative"
            >
              <Quote className="text-teal-500/20 absolute top-10 left-10" size={80} />
              
              <p className="text-xl md:text-2xl text-gray-300 italic mb-10 leading-relaxed relative z-10">
                &quot;{testimonials[currentIndex].content}&quot;
              </p>
              
              <div className="flex flex-col items-center">
                <div className="relative w-16 h-16 mb-4">
                  <Image
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    fill
                    className="rounded-full border-2 border-teal-500 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-lg font-bold text-white">{testimonials[currentIndex].name}</h4>
                <p className="text-sm text-gray-500">{testimonials[currentIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="p-3 rounded-full glass hover:bg-white/10 transition-colors text-white"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="p-3 rounded-full glass hover:bg-white/10 transition-colors text-white"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
