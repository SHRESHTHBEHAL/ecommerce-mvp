'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SiteHeaderAppRouter() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(path) || false;
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header-content">
        <div className="site-brand">
          <Link href="/" className="brand-link">
            E-commerce Store
          </Link>
        </div>
        
        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="hamburger-icon"></span>
          <span className="hamburger-icon"></span>
          <span className="hamburger-icon"></span>
        </button>

        <nav className={`site-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link 
            href="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Home
          </Link>
          <Link 
            href="/dashboard" 
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Dashboard
          </Link>
          <Link 
            href="/admin" 
            className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Admin
          </Link>
          <Link 
            href="/recommendations" 
            className={`nav-link ${isActive('/recommendations') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Recommendations
          </Link>
        </nav>
      </div>
    </header>
  );
}
