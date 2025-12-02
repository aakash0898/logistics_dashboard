import React from 'react';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div className="container" style={styles.container}>
                <div style={styles.top}>
                    <div style={styles.brand}>
                        <div style={styles.logo}>
                            <span style={styles.logoText}>LOGI</span>
                            <span style={{ color: 'var(--color-primary)' }}>TECH</span>
                        </div>
                        <p style={styles.desc}>
                            Revolutionizing logistics with AI-driven solutions for a faster, smarter world.
                        </p>
                    </div>

                    <div style={styles.links}>
                        <div style={styles.col}>
                            <h4 style={styles.colTitle}>Company</h4>
                            <a href="#" style={styles.link}>About Us</a>
                            <a href="#" style={styles.link}>Careers</a>
                            <a href="#" style={styles.link}>News</a>
                        </div>
                        <div style={styles.col}>
                            <h4 style={styles.colTitle}>Services</h4>
                            <a href="#" style={styles.link}>Express</a>
                            <a href="#" style={styles.link}>Freight</a>
                            <a href="#" style={styles.link}>Warehousing</a>
                        </div>
                        <div style={styles.col}>
                            <h4 style={styles.colTitle}>Support</h4>
                            <a href="#" style={styles.link}>Help Center</a>
                            <a href="#" style={styles.link}>Contact Us</a>
                            <a href="#" style={styles.link}>Track Package</a>
                        </div>
                    </div>
                </div>

                <div style={styles.bottom}>
                    <p style={styles.copyright}>© 2024 LogiTech Inc. All rights reserved.</p>
                    <div style={styles.socials}>
                        <a href="#" style={styles.socialLink}>Twitter</a>
                        <a href="#" style={styles.socialLink}>LinkedIn</a>
                        <a href="#" style={styles.socialLink}>Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        background: '#f1f5f9',
        padding: '80px 0 40px',
        borderTop: '1px solid rgba(0, 0, 0, 0.05)',
    },
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '60px',
    },
    top: {
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '40px',
    },
    brand: {
        maxWidth: '300px',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '800',
        letterSpacing: '1px',
        color: 'var(--color-text)',
        marginBottom: '20px',
    },
    logoText: {
        color: 'var(--color-text)',
    },
    desc: {
        color: 'var(--color-text-muted)',
        fontSize: '0.95rem',
        lineHeight: '1.6',
    },
    links: {
        display: 'flex',
        gap: '60px',
        flexWrap: 'wrap',
    },
    col: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    colTitle: {
        color: 'var(--color-text)',
        fontSize: '1rem',
        fontWeight: '600',
        marginBottom: '8px',
    },
    link: {
        color: 'var(--color-text-muted)',
        fontSize: '0.9rem',
        transition: 'color 0.2s',
    },
    bottom: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '40px',
        borderTop: '1px solid rgba(0, 0, 0, 0.05)',
        flexWrap: 'wrap',
        gap: '20px',
    },
    copyright: {
        color: 'var(--color-text-muted)',
        fontSize: '0.85rem',
    },
    socials: {
        display: 'flex',
        gap: '24px',
    },
    socialLink: {
        color: 'var(--color-text-muted)',
        fontSize: '0.85rem',
        transition: 'color 0.2s',
    }
};

export default Footer;
