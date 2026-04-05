import React from 'react';
import { Check, X } from 'lucide-react';
import { mockData } from '../mock';

const CompetitorComparison = () => {
  const { competitorComparison } = mockData;

  const renderValue = (value, isHighlight) => {
    if (value === '✓' || value.startsWith('✓')) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem' }}>
          <Check size={16} color={isHighlight ? 'var(--accent-purple-400)' : 'var(--text-primary)'} strokeWidth={2.5} />
          {value.length > 1 && <span>{value.slice(2)}</span>}
        </div>
      );
    } else if (value === '✗') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <X size={16} color="var(--text-muted)" />
        </div>
      );
    }
    return value;
  };

  return (
    <section id="comparison" style={{ 
      padding: '6rem 0',
      background: 'var(--bg-section)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            How We Stack Up
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            See how WriteAI compares to other leading AI writing tools in the market
          </p>
        </div>

        {/* Comparison Table */}
        <div style={{ maxWidth: '1100px', margin: '0 auto', overflowX: 'auto' }}>
          <div style={{
            background: 'var(--bg-card)',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
            minWidth: '800px'
          }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
              <thead>
                <tr>
                  <th style={{
                    textAlign: 'left',
                    padding: '1rem',
                    borderBottom: '2px solid var(--border-light)',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)'
                  }}>
                    Feature
                  </th>
                  {competitorComparison.competitors.map((competitor, idx) => (
                    <th
                      key={idx}
                      style={{
                        textAlign: 'center',
                        padding: '1rem',
                        borderBottom: '2px solid var(--border-light)',
                        fontWeight: competitor.highlight ? 600 : 500,
                        fontSize: '0.875rem',
                        color: 'var(--text-primary)',
                        background: competitor.highlight ? 'var(--accent-purple-200)' : 'transparent',
                        position: 'relative'
                      }}
                    >
                      {competitor.name}
                      {competitor.highlight && (
                        <div style={{
                          position: 'absolute',
                          top: '-12px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: 'var(--accent-purple-400)',
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '2rem',
                          fontSize: '0.625rem',
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          whiteSpace: 'nowrap',
                          fontFamily: "'SF Mono', monospace"
                        }}>
                          That's Us!
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competitorComparison.features.map((feature, featureIdx) => (
                  <tr key={featureIdx}>
                    <td style={{
                      padding: '1rem',
                      borderBottom: featureIdx === competitorComparison.features.length - 1 ? 'none' : '1px solid var(--border-light)',
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      fontWeight: 400
                    }}>
                      {feature}
                    </td>
                    {competitorComparison.competitors.map((competitor, compIdx) => (
                      <td
                        key={compIdx}
                        style={{
                          textAlign: 'center',
                          padding: '1rem',
                          borderBottom: featureIdx === competitorComparison.features.length - 1 ? 'none' : '1px solid var(--border-light)',
                          background: competitor.highlight ? 'var(--accent-purple-200)' : 'transparent',
                          fontSize: '0.875rem',
                          color: 'var(--text-primary)',
                          fontWeight: competitor.highlight ? 500 : 400
                        }}
                      >
                        {renderValue(competitor.values[featureIdx], competitor.highlight)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ 
          marginTop: '3rem',
          textAlign: 'center',
          padding: '2rem',
          background: 'var(--bg-card)',
          borderRadius: '1rem',
          maxWidth: '700px',
          margin: '3rem auto 0'
        }}>
          <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
            More features. Better value. Guaranteed.
          </h3>
          <p className="body-small" style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
            Try WriteAI risk-free with our 30-day money-back guarantee
          </p>
          <button className="btn-primary hover-scale">
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
};

export default CompetitorComparison;
