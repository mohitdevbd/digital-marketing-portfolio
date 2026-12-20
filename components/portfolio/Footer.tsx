'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-display font-bold tracking-tighter">
          <span className="text-gradient-teal">DM</span>.Expert
        </div>
        
        <div className="flex gap-8 text-sm text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
        
        <div className="text-sm text-gray-500">
          © {new Date().getFullYear()} DM Expert. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
