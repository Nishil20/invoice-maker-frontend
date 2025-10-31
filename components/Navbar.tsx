'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const links = [
    { href: '/', label: 'Home', emoji: '🏠' },
    { href: '/analytics', label: 'Analytics', emoji: '📊' },
    { href: '/settings', label: 'Settings', emoji: '⚙️' },
  ];
  
  return (
    <nav className="retro-window-light print:hidden mb-4 mx-4 mt-4 rounded-lg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Window title bar */}
        <div className="h-10 flex items-center justify-between border-b-2 border-purple-300 dark:border-purple-500 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 dark:from-pink-900/50 dark:via-purple-900/50 dark:to-blue-900/50">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-3 h-3 rounded-full bg-red-400 border border-red-600"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-600"></div>
              <div className="w-3 h-3 rounded-full bg-green-400 border border-green-600"></div>
            </div>
            <span className="text-xs font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wide">
              Invoice Maker v1.0
            </span>
          </div>
          <ThemeToggle />
        </div>
        
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-4 sm:space-x-8">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💾</span>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Invoice Maker
              </span>
              <span className="text-2xl floating">✨</span>
            </div>
            <div className="hidden md:flex md:space-x-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg transition-all border-2 ${
                    pathname === link.href
                      ? 'bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 dark:from-pink-700 dark:via-purple-700 dark:to-blue-700 border-purple-500 shadow-lg'
                      : 'bg-white/70 dark:bg-purple-900/30 border-purple-300 dark:border-purple-600 hover:bg-gradient-to-r hover:from-pink-200 hover:via-purple-200 hover:to-blue-200 dark:hover:from-pink-800 dark:hover:via-purple-800 dark:hover:to-blue-800'
                  }`}
                >
                  <span>{link.emoji}</span>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gradient-to-r from-pink-300 to-purple-300 dark:from-pink-700 dark:to-purple-700 border-2 border-purple-400 dark:border-purple-500 transition-all hover:shadow-lg"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6 text-purple-800 dark:text-purple-100"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 border-t-2 border-purple-300 dark:border-purple-500 bg-white/50 dark:bg-purple-900/20">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg text-base font-bold transition-all border-2 ${
                pathname === link.href
                  ? 'bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 dark:from-pink-700 dark:via-purple-700 dark:to-blue-700 border-purple-500'
                  : 'bg-white/70 dark:bg-purple-900/30 border-purple-300 dark:border-purple-600 hover:bg-gradient-to-r hover:from-pink-200 hover:via-purple-200 hover:to-blue-200'
              }`}
            >
              <span className="text-xl">{link.emoji}</span>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

