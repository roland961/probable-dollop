import React, { useState } from 'react';
import { FileText, Mail, Share2, BookOpen, Briefcase, Wand2, Loader2 } from 'lucide-react';
import { mockData } from '../mock';

const iconMap = {
  FileText,
  Mail,
  Share2,
  BookOpen,
  Briefcase
};

const LiveDemo = () => {
  const { writingCategories, demoResponses } = mockData;
  const [selectedCategory, setSelectedCategory] = useState('blog');
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');

  const handleGenerate = () => {
    if (!userPrompt.trim()) {
      alert('Please enter a writing prompt');
      return;
    }

    setIsGenerating(true);
    setGeneratedContent('');

    // Simulate AI generation
    setTimeout(() => {
      const response = demoResponses[selectedCategory];
      setGeneratedContent(response.response);
      setIsGenerating(false);
    }, 2000);
  };

  const handleTryExample = () => {
    const response = demoResponses[selectedCategory];
    setUserPrompt(response.prompt);
    handleGenerateWithPrompt(response.prompt);
  };

  const handleGenerateWithPrompt = (prompt) => {
    setUserPrompt(prompt);
    setIsGenerating(true);
    setGeneratedContent('');

    setTimeout(() => {
      const response = demoResponses[selectedCategory];
      setGeneratedContent(response.response);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <section id="demo" style={{ 
      padding: '6rem 0',
      background: 'var(--bg-section)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            See WriteAI in Action
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Try our live demo - no signup required. Experience the power of AI writing firsthand.
          </p>
        </div>

        {/* Demo Container */}
        <div style={{ 
          maxWidth: '1100px', 
          margin: '0 auto',
          background: 'var(--bg-card)',
          borderRadius: '1rem',
          padding: '2rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
        }}>
          {/* Category Tabs */}
          <div style={{ marginBottom: '2rem' }}>
            <div className="body-small" style={{ marginBottom: '1rem', fontWeight: 500 }}>
              Choose Writing Type:
            </div>
            <div style={{ 
              display: 'flex', 
              gap: '0.75rem', 
              flexWrap: 'wrap' 
            }}>
              {writingCategories.map((category) => {
                const IconComponent = iconMap[category.icon];
                return (
                  <button
                    key={category.id}
                    className={`btn-tag ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <IconComponent size={14} style={{ marginRight: '0.375rem' }} />
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Section */}
          <div style={{ marginBottom: '2rem' }}>
            <div className="body-small" style={{ marginBottom: '0.75rem', fontWeight: 500 }}>
              Describe what you want to write:
            </div>
            <textarea
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="E.g., Write a blog post about productivity tips for remote workers..."
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '1rem',
                borderRadius: '0.75rem',
                border: '1px solid var(--border-input)',
                fontFamily: 'inherit',
                fontSize: '0.9375rem',
                resize: 'vertical',
                transition: 'border-color 0.2s ease',
                background: 'var(--bg-page)'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-input-focus)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-input)'}
            />
          </div>

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            <button
              className="btn-primary hover-scale"
              onClick={handleGenerate}
              disabled={isGenerating}
              style={{
                opacity: isGenerating ? 0.7 : 1,
                cursor: isGenerating ? 'not-allowed' : 'pointer'
              }}
            >
              {isGenerating ? (
                <>
                  <Loader2 size={18} style={{ marginRight: '0.5rem', animation: 'spin 1s linear infinite' }} />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 size={18} style={{ marginRight: '0.5rem' }} />
                  Generate Content
                </>
              )}
            </button>
            <button
              className="btn-secondary hover-scale"
              onClick={handleTryExample}
              disabled={isGenerating}
            >
              Try Example Prompt
            </button>
          </div>

          {/* Generated Content */}
          {generatedContent && (
            <div style={{
              background: 'var(--bg-page)',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              border: '1px solid var(--border-light)',
              animation: 'fadeIn 0.5s ease-out'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <div className="body-small" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  Generated Content:
                </div>
                <button
                  className="btn-tag"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedContent);
                    alert('Content copied to clipboard!');
                  }}
                  style={{ fontSize: '0.6875rem', padding: '0.375rem 0.75rem' }}
                >
                  Copy
                </button>
              </div>
              <div style={{
                whiteSpace: 'pre-wrap',
                fontSize: '0.9375rem',
                lineHeight: 1.7,
                color: 'var(--text-primary)'
              }}>
                {generatedContent}
              </div>
            </div>
          )}

          {/* Initial State Message */}
          {!generatedContent && !isGenerating && (
            <div style={{
              background: 'var(--accent-purple-200)',
              borderRadius: '0.75rem',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <Wand2 size={32} color="var(--accent-purple-400)" style={{ marginBottom: '1rem' }} />
              <p className="body-medium" style={{ color: 'var(--text-primary)' }}>
                Enter your prompt and click "Generate Content" to see WriteAI in action!
              </p>
            </div>
          )}
        </div>

        {/* Trust Banner */}
        <div style={{
          marginTop: '3rem',
          textAlign: 'center',
          padding: '1.5rem',
          background: 'rgba(152, 125, 156, 0.1)',
          borderRadius: '0.75rem'
        }}>
          <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
            ✨ This is a live demo using mock responses. Sign up to experience full AI-powered generation with GPT-5, custom styles, and unlimited iterations.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default LiveDemo;
