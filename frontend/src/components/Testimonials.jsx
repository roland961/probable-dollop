import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockData } from '../mock';

const Testimonials = () => {
  const { testimonials } = mockData;
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerPage = 3;

  const nextTestimonials = () => {
    if (currentIndex + testimonialsPerPage < testimonials.length) {
      setCurrentIndex(currentIndex + testimonialsPerPage);
    }
  };

  const prevTestimonials = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - testimonialsPerPage);
    }
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + testimonialsPerPage);

  return (
    <section id="testimonials" style={{ 
      padding: '6rem 0',
      background: 'var(--bg-page)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Loved by Writers Worldwide
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Join 50,000+ satisfied writers who've transformed their content workflow
          </p>
        </div>

        {/* Testimonials Grid */}
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="card-base hover-lift"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'default'
                }}
              >
                {/* Rating */}
                <div style={{ 
                  display: 'flex', 
                  gap: '0.25rem', 
                  marginBottom: '1rem' 
                }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill="var(--accent-orange-400)" 
                      color="var(--accent-orange-400)" 
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="body-medium" style={{ 
                  marginBottom: '1.5rem',
                  flex: 1,
                  color: 'var(--text-primary)',
                  lineHeight: 1.7
                }}>
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <div className="body-small" style={{ fontWeight: 500, marginBottom: '0.125rem' }}>
                      {testimonial.name}
                    </div>
                    <div className="caption" style={{ color: 'var(--text-muted)' }}>
                      {testimonial.role}
                      {testimonial.company !== 'Independent' && `, ${testimonial.company}`}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            gap: '1rem'
          }}>
            <button
              onClick={prevTestimonials}
              disabled={currentIndex === 0}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid var(--border-primary)',
                background: currentIndex === 0 ? 'var(--bg-section)' : 'var(--bg-card)',
                cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                opacity: currentIndex === 0 ? 0.5 : 1
              }}
            >
              <ChevronLeft size={20} color="var(--text-primary)" />
            </button>

            <div className="caption" style={{ fontFamily: "'SF Mono', monospace" }}>
              {Math.floor(currentIndex / testimonialsPerPage) + 1} / {Math.ceil(testimonials.length / testimonialsPerPage)}
            </div>

            <button
              onClick={nextTestimonials}
              disabled={currentIndex + testimonialsPerPage >= testimonials.length}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid var(--border-primary)',
                background: currentIndex + testimonialsPerPage >= testimonials.length ? 'var(--bg-section)' : 'var(--bg-card)',
                cursor: currentIndex + testimonialsPerPage >= testimonials.length ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                opacity: currentIndex + testimonialsPerPage >= testimonials.length ? 0.5 : 1
              }}
            >
              <ChevronRight size={20} color="var(--text-primary)" />
            </button>
          </div>
        </div>

        {/* Social Proof Banner */}
        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'var(--accent-green-200)',
          borderRadius: '1rem',
          textAlign: 'center',
          maxWidth: '800px',
          margin: '4rem auto 0'
        }}>
          <div className="heading-3" style={{ marginBottom: '0.5rem' }}>
            Join the WriteAI Community
          </div>
          <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            50,000+ writers trust WriteAI for their content needs. Start your journey today.
          </p>
          <button className="btn-primary hover-scale">
            Get Started Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
