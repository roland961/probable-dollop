import React from 'react';
import { Check, X } from 'lucide-react';
import { mockData } from '../mock';

const Pricing = () => {
  const { pricingTiers } = mockData;

  const getAccentClass = (accent) => {
    return `card-accent-${accent}`;
  };

  return (
    <section id="pricing" style={{ 
      padding: '6rem 0',
      background: 'var(--bg-page)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Simple, Transparent Pricing
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Choose the perfect plan for your writing needs. All paid plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {pricingTiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`card-base ${getAccentClass(tier.accent)}`}
              style={{
                position: 'relative',
                cursor: 'default',
                padding: '2rem 1.5rem',
                border: tier.popular ? '2px solid var(--accent-purple-400)' : 'none',
                transform: tier.popular ? 'scale(1.05)' : 'scale(1)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '20px',
                  background: 'var(--text-primary)',
                  color: 'white',
                  padding: '0.375rem 1rem',
                  borderRadius: '2rem',
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.025em',
                  fontFamily: "'SF Mono', monospace"
                }}>
                  Most Popular
                </div>
              )}

              {/* Plan Name */}
              <div className="heading-3" style={{ marginBottom: '0.5rem' }}>
                {tier.name}
              </div>

              {/* Price */}
              <div style={{ marginBottom: '1rem' }}>
                {tier.price === 'Custom' ? (
                  <div style={{ 
                    fontSize: '2rem', 
                    fontWeight: 600,
                    color: 'var(--text-primary)'
                  }}>
                    Custom
                  </div>
                ) : (
                  <>
                    <span style={{ 
                      fontSize: '2.5rem', 
                      fontWeight: 600,
                      color: 'var(--text-primary)'
                    }}>
                      ${tier.price}
                    </span>
                    <span className="body-small" style={{ color: 'var(--text-muted)' }}>
                      /{tier.period}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="body-small" style={{ 
                marginBottom: '1.5rem',
                color: 'var(--text-secondary)',
                minHeight: '2.5rem'
              }}>
                {tier.description}
              </p>

              {/* CTA Button */}
              <button
                className={tier.popular ? 'btn-primary' : 'btn-secondary'}
                style={{ width: '100%', marginBottom: '1.5rem' }}
              >
                {tier.cta}
              </button>

              {/* Features List */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
                <div className="caption" style={{ 
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  fontWeight: 500
                }}>
                  What's Included:
                </div>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {tier.features.map((feature, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        marginBottom: '0.75rem'
                      }}
                    >
                      <Check 
                        size={16} 
                        color="var(--accent-green-200)" 
                        style={{ 
                          flexShrink: 0, 
                          marginTop: '0.125rem',
                          stroke: 'var(--text-primary)',
                          strokeWidth: 2.5
                        }} 
                      />
                      <span className="body-small">{feature}</span>
                    </li>
                  ))}
                  {tier.limitations.map((limitation, idx) => (
                    <li
                      key={`limit-${idx}`}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        marginBottom: '0.75rem',
                        opacity: 0.6
                      }}
                    >
                      <X 
                        size={16} 
                        color="var(--text-muted)" 
                        style={{ 
                          flexShrink: 0, 
                          marginTop: '0.125rem'
                        }} 
                      />
                      <span className="body-small">{limitation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div style={{ 
          marginTop: '3rem', 
          textAlign: 'center',
          maxWidth: '600px',
          margin: '3rem auto 0'
        }}>
          <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
            All plans include a <strong>30-day money-back guarantee</strong>. No questions asked. Cancel anytime with no commitments.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
