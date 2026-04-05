import React from 'react';
import { Mail, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      background: 'var(--text-primary)',
      color: 'white',
      padding: '4rem 0 2rem'
    }}>
      <div className="container">
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Company Info */}
          <div>
            <div style={{ 
              fontSize: '1.5rem', 
              fontWeight: 600,
              marginBottom: '1rem',
              fontFamily: "'SF Mono', monospace"
            }}>
              WriteAI
            </div>
            <p style={{ 
              fontSize: '0.875rem', 
              lineHeight: 1.6,
              opacity: 0.8,
              marginBottom: '1.5rem'
            }}>
              Your AI-powered writing companion that transforms ideas into polished content in seconds.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <div style={{ 
              fontSize: '0.875rem', 
              fontWeight: 500,
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontFamily: "'SF Mono', monospace"
            }}>
              Product
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {['Features', 'Pricing', 'API', 'Integrations', 'Changelog', 'Roadmap'].map((item) => (
                <li key={item} style={{ marginBottom: '0.75rem' }}>
                  <a
                    href="#"
                    style={{
                      fontSize: '0.875rem',
                      color: 'white',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <div style={{ 
              fontSize: '0.875rem', 
              fontWeight: 500,
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontFamily: "'SF Mono', monospace"
            }}>
              Company
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {['About', 'Blog', 'Careers', 'Press', 'Partners', 'Contact'].map((item) => (
                <li key={item} style={{ marginBottom: '0.75rem' }}>
                  <a
                    href="#"
                    style={{
                      fontSize: '0.875rem',
                      color: 'white',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <div style={{ 
              fontSize: '0.875rem', 
              fontWeight: 500,
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontFamily: "'SF Mono', monospace"
            }}>
              Support
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {['Help Center', 'Documentation', 'API Reference', 'Community', 'Status', 'Terms', 'Privacy'].map((item) => (
                <li key={item} style={{ marginBottom: '0.75rem' }}>
                  <a
                    href="#"
                    style={{
                      fontSize: '0.875rem',
                      color: 'white',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div style={{
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '1rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                Stay Updated
              </div>
              <p style={{ fontSize: '0.875rem', opacity: 0.7, margin: 0 }}>
                Get the latest updates on features, tips, and AI writing trends
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  borderRadius: '2rem',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '0.875rem',
                  fontFamily: 'inherit'
                }}
              />
              <button
                style={{
                  padding: '0.75rem 1.5rem',
                  borderRadius: '2rem',
                  background: 'white',
                  color: 'var(--text-primary)',
                  border: 'none',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: "'SF Mono', monospace",
                  textTransform: 'uppercase',
                  letterSpacing: '0.025em',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ fontSize: '0.875rem', opacity: 0.6 }}>
            © {currentYear} WriteAI. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem' }}>
            <a
              href="#"
              style={{ color: 'white', opacity: 0.6, textDecoration: 'none', transition: 'opacity 0.2s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
            >
              Terms of Service
            </a>
            <a
              href="#"
              style={{ color: 'white', opacity: 0.6, textDecoration: 'none', transition: 'opacity 0.2s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              style={{ color: 'white', opacity: 0.6, textDecoration: 'none', transition: 'opacity 0.2s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
