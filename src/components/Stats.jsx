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
    return (
        <section style={styles.section}>
            <div className="container">
                <div style={styles.header}>
                    <h2 style={styles.title}>
                        Flexibility, Reliability and Scale <br />
                        <span style={styles.highlight}>The Answer is LogiTech</span>
                    </h2>
                    <div style={styles.underline}></div>
                </div>

                <div style={styles.timeline}>
                    <div style={styles.line}></div>
                    {statsData.map((stat, index) => (
                        <div key={index} style={styles.item}>
                            <div style={styles.iconBox}>
                                <span style={styles.icon}>{stat.icon}</span>
                            </div>
                            <h3 style={styles.value}>{stat.value}</h3>
                            <p style={styles.label}>{stat.label}</p>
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
        background: '#fff',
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
        display: 'none', // Hidden on mobile, shown on desktop via media query if needed, but for now simple flex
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
