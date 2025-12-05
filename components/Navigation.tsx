'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-neon-blue/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold neon-text text-neon-blue">SOULTECH</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-neon-blue transition-colors duration-300">
              Home
            </Link>
            <Link href="/about" className="text-white hover:text-neon-blue transition-colors duration-300">
              About Us
            </Link>
            <Link href="/contact" className="text-white hover:text-neon-blue transition-colors duration-300">
              Contact
            </Link>
            <Link href="/privacy" className="text-white hover:text-neon-blue transition-colors duration-300">
              Privacy
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block text-white hover:text-neon-blue transition-colors" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="block text-white hover:text-neon-blue transition-colors" onClick={() => setIsOpen(false)}>
              About Us
            </Link>
            <Link href="/contact" className="block text-white hover:text-neon-blue transition-colors" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
            <Link href="/privacy" className="block text-white hover:text-neon-blue transition-colors" onClick={() => setIsOpen(false)}>
              Privacy
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}




