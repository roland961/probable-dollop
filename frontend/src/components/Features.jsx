import React from 'react';
import { FileText, Mail, Sparkles, Zap, Languages, RefreshCw } from 'lucide-react';
import { mockData } from '../mock';

const iconMap = {
  FileText,
  Mail,
  Sparkles,
  Zap,
  Languages,
  RefreshCw
};

const Features = () => {
  const { features } = mockData;

  return (
    <section id="features" style={{ 
      padding: '6rem 0',
      background: 'var(--bg-page)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Everything You Need to Write Better
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Powerful AI features that transform your writing workflow from ideation to publication
          </p>
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div
                key={feature.id}
                className="card-base hover-lift"
                style={{
                  cursor: 'default',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Icon */}
                <div style={{
                  width: '3.5rem',
                  height: '3.5rem',
                  borderRadius: '50%',
                  background: 'var(--accent-purple-200)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  <IconComponent size={24} color="var(--accent-purple-400)" />
                </div>

                {/* Title */}
                <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '4rem',
          padding: '2.5rem',
          background: 'var(--bg-section)',
          borderRadius: '1rem',
          maxWidth: '800px',
          margin: '4rem auto 0'
        }}>
          <h3 className="heading-2" style={{ marginBottom: '1rem' }}>
            Ready to Transform Your Writing?
          </h3>
          <p className="body-medium" style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
            Join 50,000+ writers who've already upgraded their content game
          </p>
          <button 
            className="btn-primary hover-scale"
            onClick={() => {
              const element = document.getElementById('demo');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Try Live Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
