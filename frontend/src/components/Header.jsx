import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        height: '80px',
        background: isScrolled ? 'var(--bg-overlay)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        transition: 'all 0.3s ease',
        borderBottom: isScrolled ? '1px solid var(--border-light)' : 'none'
      }}
    >
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            fontSize: '1.5rem', 
            fontWeight: 600, 
            color: 'var(--text-primary)',
            fontFamily: "'SF Mono', monospace"
          }}>
            WriteAI
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <button onClick={() => scrollToSection('features')} className="nav-link">Features</button>
          <button onClick={() => scrollToSection('demo')} className="nav-link">Demo</button>
          <button onClick={() => scrollToSection('pricing')} className="nav-link">Pricing</button>
          <button onClick={() => scrollToSection('comparison')} className="nav-link">Compare</button>
          <button onClick={() => scrollToSection('testimonials')} className="nav-link">Reviews</button>
        </nav>

        {/* Desktop CTA */}
        <div style={{ display: 'none', gap: '1rem', alignItems: 'center' }} className="desktop-nav">
          <button className="btn-secondary" style={{ padding: '0.625rem 1.25rem', minHeight: '2.5rem' }}>
            Sign In
          </button>
          <button className="btn-primary" style={{ padding: '0.625rem 1.25rem', minHeight: '2.5rem' }}>
            Start Free
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="mobile-menu-btn"
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            color: 'var(--text-primary)'
          }}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="mobile-menu"
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            right: 0,
            background: 'var(--bg-overlay)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--border-light)',
            padding: '1.5rem',
            display: 'none',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          <button onClick={() => scrollToSection('features')} className="mobile-nav-link">Features</button>
          <button onClick={() => scrollToSection('demo')} className="mobile-nav-link">Demo</button>
          <button onClick={() => scrollToSection('pricing')} className="mobile-nav-link">Pricing</button>
          <button onClick={() => scrollToSection('comparison')} className="mobile-nav-link">Compare</button>
          <button onClick={() => scrollToSection('testimonials')} className="mobile-nav-link">Reviews</button>
          <div style={{ height: '1px', background: 'var(--border-light)', margin: '0.5rem 0' }} />
          <button className="btn-secondary" style={{ width: '100%' }}>Sign In</button>
          <button className="btn-primary" style={{ width: '100%' }}>Start Free</button>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }

        @media (max-width: 767px) {
          .mobile-menu-btn {
            display: block !important;
          }
          .mobile-menu {
            display: ${isMobileMenuOpen ? 'flex' : 'none'} !important;
          }
        }

        .nav-link, .mobile-nav-link {
          background: transparent;
          border: none;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          transition: color 0.2s ease;
          font-family: 'SF Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.025em;
          padding: 0;
        }

        .nav-link:hover, .mobile-nav-link:hover {
          color: var(--text-primary);
        }

        .mobile-nav-link {
          text-align: left;
          padding: 0.5rem 0;
          font-size: 1rem;
        }
      `}</style>
    </header>
  );
};

export default Header;
