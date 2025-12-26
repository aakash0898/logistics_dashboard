import React from 'react';

const statsData = [
    {
        value: '3.4 Bn+',
        label: 'Parcels shipped since inception',
        icon: '📦'
    },
    {
        value: '99.5%',
        label: 'Indian population covered',
        icon: '🏢'
    },
    {
        value: '33K+',
        label: 'Businesses served',
        icon: '👥'
    },
    {
        value: '6.1 Mn+',
        label: 'Tonnes Freight shipped',
        icon: '🚛'
    },
    {
        value: '20 Mn+',
        label: 'Square feet logistics infrastructure covered',
        icon: '🏭'
    }
];

const Stats = () => {
    React.useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        }, { threshold: 0.1 });

        const cards = document.querySelectorAll('.stats-card');
        cards.forEach(card => observer.observe(card));

        return () => observer.disconnect();
    }, []);

    return (
        <section style={styles.section}>
            <div className="container">
                <div style={styles.header}>
                    <h2 style={styles.title}>
                        Flexibility, Reliability and Scale <br />
                        <span style={styles.highlight}>The Answer is OneMyl</span>
                    </h2>
                    <div style={styles.underline}></div>
                </div>

                <div className="stats-grid">
                    {statsData.map((stat, index) => (
                        <div key={index} className="stats-card fade-up" style={{ transitionDelay: `${index * 200}ms` }}>
                            <div className="stats-icon-box">
                                <span className="stats-icon">{stat.icon}</span>
                            </div>
                            <div className="stats-content">
                                <h3 className="stats-value">{stat.value}</h3>
                                <p className="stats-label">{stat.label}</p>
                            </div>
                            <div className="stats-arrow">
                                <i className="fas fa-arrow-right"></i>
                            </div>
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
        borderRadius: '20px',
        background: '#fff',
        // background: 'rgb(212, 5, 17',
        // background: 'linear-gradient(90deg, rgb(255, 204, 0, 1) 0%, rgba(212, 5, 17, 1) 100%)',
        // boxShadow: '0 25px 40px rgba(0,0,0,0.9)',
    },
    header: {
        marginBottom: '80px',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '400',
        color: '#0f172a',
        lineHeight: '1.3',
        marginBottom: '16px',
    },
    highlight: {
        fontWeight: '700',
        color: '#0f172a',
    },
    underline: {
        width: '80px',
        height: '4px',
        background: 'var(--color-accent)',
    },
    timeline: {
        display: 'flex',
        justifyContent: 'space-between',
        position: 'relative',
        paddingTop: '40px',
        flexWrap: 'wrap',
        gap: '40px',
    },
    line: {
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '2px',
        background: '#e2e8f0',
        zIndex: 0,
        display: 'none',
    },
    item: {
        flex: 1,
        minWidth: '200px',
        position: 'relative',
        zIndex: 1,
    },
    iconBox: {
        width: '60px',
        height: '60px',
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    },
    icon: {
        fontSize: '1.5rem',
    },
    value: {
        fontSize: '1.8rem',
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: '8px',
    },
    label: {
        fontSize: '0.9rem',
        color: '#64748b',
        lineHeight: '1.5',
    }
};

export default Stats;
