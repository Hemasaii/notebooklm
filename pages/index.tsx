import React from 'react';

type Feature = {
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    title: '🔒 Local-First Architecture',
    description: 'Your data stays with you. No cloud dependency, full privacy.',
  },
  {
    title: '🧠 AI-Powered Structuring',
    description: 'Automatically organize and summarize PDFs for faster insights.',
  },
  {
    title: '📄 Seamless PDF Exploration',
    description: 'Search, annotate, and navigate documents with intuitive tools.',
  },
  {
    title: '⚡ Google-Free Alternative',
    description: 'All the power of NotebookLM, without the cloud or compromise.',
  },
];

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    fontFamily: 'Inter, sans-serif',
    backgroundColor: '#0f0f0f',
    color: '#ffffff',
    minHeight: '100vh',
    padding: '2rem',
  },
  header: {
    textAlign: 'center',
    padding: '3rem 1rem',
    background: 'linear-gradient(90deg, #1f1f1f, #2c2c2c)',
    borderRadius: '12px',
  },
  title: {
    fontSize: '3rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#bbbbbb',
  },
  button: {
    marginTop: '1.5rem',
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#00bfa6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  features: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '3rem',
    gap: '1.5rem',
  },
  featureCard: {
    backgroundColor: '#1e1e1e',
    padding: '2rem',
    borderRadius: '12px',
    flex: '1 1 300px',
    boxShadow: '0 0 10px rgba(0, 191, 166, 0.2)',
  },
  featureTitle: {
    color: '#00bfa6',
    marginBottom: '0.5rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: '4rem',
    padding: '2rem',
    color: '#888',
    borderTop: '1px solid #222',
  },
};

const LandingPage: React.FC = () => {
  const handleCTA = (): void => {
    alert('NotebookLM Local is launching soon. Stay tuned!');
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>NotebookLM Local</h1>
        <p style={styles.subtitle}>
          AI-Powered PDF Structuring & Exploration — Locally Yours
        </p>
        <button style={styles.button} onClick={handleCTA}>
          Get Started
        </button>
      </header>

      <section style={styles.features}>
        {features.map((feature, index) => (
          <div key={index} style={styles.featureCard}>
            <h3 style={styles.featureTitle}>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </section>

      <footer style={styles.footer}>
        &copy; 2025 NotebookLM Local. Built for privacy, powered by intelligence.
      </footer>
    </div>
  );
};

export default LandingPage;