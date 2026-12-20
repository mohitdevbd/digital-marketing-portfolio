'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-4">Contact</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Let’s Grow Your <br />
              <span className="text-gradient-teal">Business Together</span>
            </h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Ready to take your digital presence to the next level? Fill out the 
              form or reach out directly via email or social media.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl glass text-teal-400">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Me</div>
                  <div className="text-white font-medium">sample@example.invalid</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl glass text-blue-400">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Call Me</div>
                  <div className="text-white font-medium">202-555-0142</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl glass text-cyan-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Location</div>
                  <div className="text-white font-medium">New York, NY (Available Globally)</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-3 rounded-xl glass text-gray-400 hover:text-teal-400 hover:glow-teal transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-10 rounded-[40px]"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
                  <input
                    type="email"
                    placeholder="sample@example.invalid"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-teal-500/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-teal text-white font-bold glow-teal hover:glow-teal-strong transition-all flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
