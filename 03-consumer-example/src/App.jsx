import React from 'react';
import { GreetingCard } from 'tutorial-awesome-utils';
import { MaskedInput } from '@VijayaprasathSekar/tutorial-private-utils';

/**
 * Consumer App - Renders components from both public and private packages
 *
 * For local development (before publishing):
 *   npm link ../01-public-package
 *   npm link ../02-private-package
 *
 * After publishing:
 *   npm install tutorial-awesome-utils
 *   npm install @VijayaprasathSekar/tutorial-private-utils
 *   (and add .npmrc for private package)
 */
function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h1 style={{ color: '#0f172a', margin: 0 }}>NPM Package Tutorial</h1>
      <p style={{ color: '#64748b', margin: 0 }}>
        Rendering components from public and private packages
      </p>

      <section>
        <h2 style={{ color: '#0369a1', fontSize: '1rem', marginBottom: '0.5rem' }}>
          Public Package: GreetingCard
        </h2>
        <GreetingCard name="Tutorial User" variant="default" />
        <GreetingCard name="Developer" variant="minimal" />
        <GreetingCard name="World" variant="highlight" />
      </section>

      <section>
        <h2 style={{ color: '#0369a1', fontSize: '1rem', marginBottom: '0.5rem' }}>
          Private Package: MaskedInput
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.875rem', color: '#475569' }}>
            Sensitive input (masks when blurred):
          </label>
          <MaskedInput placeholder="Enter credit card or SSN" visibleChars={4} />
        </div>
      </section>
    </div>
  );
}

export default App;
