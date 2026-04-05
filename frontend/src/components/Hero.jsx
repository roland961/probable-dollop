import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { mockData } from '../mock';

const Hero = () => {
  const { hero } = mockData;

  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      style={{
        background: 'var(--gradient-hero-warm)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '8rem 1.5rem 4rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(152, 125, 156, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '8%',
        width: '250px',
        height: '250px',
        background: 'radial-gradient(circle, rgba(118, 133, 151, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ maxWidth: '1000px', position: 'relative', zIndex: 2 }}>
        {/* Announcement Badge */}
        <div className="fade-in" style={{ marginBottom: '2rem', display: 'inline-flex' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(255, 255, 255, 0.5)',
            borderRadius: '2rem',
            padding: '0.5rem 1.25rem',
            fontFamily: "'SF Mono', monospace",
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.025em',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: 'var(--text-primary)',
            fontWeight: 500
          }}>
            <span style={{ fontSize: '1rem' }}>✨</span>
            {hero.announcement.replace('🚀 ', '')}
          </div>
        </div>

        {/* Hero Title */}
        <h1 className="heading-hero fade-in" style={{ 
          marginBottom: '1.5rem',
          animationDelay: '0.1s'
        }}>
          {hero.title}
        </h1>

        {/* Hero Subtitle */}
        <p className="body-large fade-in" style={{
          marginBottom: '2.5rem',
          maxWidth: '700px',
          marginLeft: 'auto',
          marginRight: 'auto',
          color: 'var(--text-secondary)',
          animationDelay: '0.2s'
        }}>
          {hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="fade-in" style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          animationDelay: '0.3s'
        }}>
          <button 
            onClick={scrollToPricing}
            className="btn-primary hover-scale"
            style={{ 
              padding: '1rem 2rem',
              minHeight: '3.25rem',
              fontSize: '0.9375rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            {hero.cta.primary}
            <ArrowRight size={18} />
          </button>
          <button 
            onClick={scrollToDemo}
            className="btn-secondary hover-scale"
            style={{ 
              padding: '1rem 2rem',
              minHeight: '3.25rem',
              fontSize: '0.9375rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Play size={18} />
            {hero.cta.secondary}
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="fade-in" style={{
          marginTop: '4rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '3rem',
          flexWrap: 'wrap',
          animationDelay: '0.4s'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              fontSize: '1.875rem', 
              fontWeight: 600, 
              color: 'var(--text-primary)',
              marginBottom: '0.25rem'
            }}>
              50K+
            </div>
            <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Active Users
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              fontSize: '1.875rem', 
              fontWeight: 600, 
              color: 'var(--text-primary)',
              marginBottom: '0.25rem'
            }}>
              10M+
            </div>
            <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Words Generated
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              fontSize: '1.875rem', 
              fontWeight: 600, 
              color: 'var(--text-primary)',
              marginBottom: '0.25rem'
            }}>
              4.9/5
            </div>
            <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              User Rating
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
