import React from 'react';

/**
 * GreetingCard - A simple React component for displaying greetings
 * @param {Object} props
 * @param {string} [props.name='World'] - Name to greet
 * @param {string} [props.variant='default'] - Style variant: 'default' | 'minimal' | 'highlight'
 */
export function GreetingCard({ name = 'World', variant = 'default' }) {
  const greeting = name ? `Hello, ${name}!` : 'Hello, World!';

  const styles = {
    default: {
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      backgroundColor: '#f0f9ff',
      border: '1px solid #0ea5e9',
      color: '#0369a1',
      fontFamily: 'system-ui, sans-serif',
    },
    minimal: {
      padding: '0.5rem',
      color: '#64748b',
      fontFamily: 'system-ui, sans-serif',
    },
    highlight: {
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontFamily: 'system-ui, sans-serif',
      fontWeight: 600,
    },
  };

  return (
    <div style={styles[variant] || styles.default} data-testid="greeting-card">
      {greeting}
    </div>
  );
}

export default GreetingCard;
