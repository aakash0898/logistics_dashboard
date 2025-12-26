import React from 'react';

const services = [
  {
    title: 'D2C Brands',
    desc: 'We provide an integrated logistics solution built on Express Parcel, Cross Border, Warehousing, Freight and Software value added services.',
    icon: '🇮🇳'
  },
  {
    title: 'Personal Courier',
    desc: 'India\'s only online courier solution for all your personal shipping needs. Send from your location to anywhere in the country.',
    icon: '👤'
  },
  {
    title: 'B2B Enterprises',
    desc: 'We provide customised solutions to serve your factory to retailer supply chain end-to-end using our integrated warehousing and technology.',
    icon: '🏭'
  }
];

const Services = () => {
  return (
    <section style={styles.section}>
      <div className="container">
        <div style={styles.header}>
          <h2 style={styles.title}>
            OneMyl's <span style={{ fontWeight: '700' }}>suite of solutions for</span>
          </h2>
          <div style={styles.underline}></div>
        </div>

        <div style={styles.grid}>
          {services.map((service, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.icon}>{service.icon}</div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDesc}>{service.desc}</p>
              <a href="#" style={styles.link}>Know More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '100px 0',
    background: '#0a0e17', // Dark background for this section as per reference 3
    color: '#fff',
    borderRadius: '20px',
  },
  header: {
    marginBottom: '60px',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '16px',
    fontWeight: '400',
    color: '#fff',
  },
  underline: {
    width: '60px',
    height: '4px',
    background: 'var(--color-accent)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '60px',
  },
  card: {
    padding: '0',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '24px',
    display: 'block',
  },
  cardTitle: {
    fontSize: '1.5rem',
    marginBottom: '16px',
    fontWeight: '600',
    color: '#fff',
  },
  cardDesc: {
    color: 'var(--color-text-muted)',
    marginBottom: '24px',
    fontSize: '1rem',
    lineHeight: '1.6',
  },
  link: {
    color: 'var(--color-accent)',
    fontWeight: '600',
    fontSize: '0.9rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    textDecoration: 'none',
  }
};

export default Services;
