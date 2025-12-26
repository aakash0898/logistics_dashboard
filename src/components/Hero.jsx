import React, { useState } from 'react';

const Hero = () => {
    const [activeTab, setActiveTab] = useState('AWB');

    return (
        <section style={styles.hero}>
            <div style={styles.bgOverlay}></div>
            <div className="container" style={styles.container}>
                <div style={styles.content}>
                    <h1 style={styles.title}>
                        Smarter Logistics for a <br />
                        <span style={{ color: 'linear-gradient(90deg, rgba(255, 204, 0, 1) 0%, rgba(212, 5, 17, 1) 100%)' }}>Connected World</span>
                    </h1>
                    <span style={{ fontSize: '1.5rem', fontFamily: "Arial", }}>Streamline your supply chain with our intelligent logistics solutions that connect your business globally.</span>
                    <div style={styles.tags}>
                        <span style={styles.tag}>Express Parcel</span>
                        <span style={styles.tagDot}>■</span>
                        <span style={styles.tag}>PTL</span>
                        <span style={styles.tagDot}>■</span>
                        <span style={styles.tag}>FTL</span>
                        <span style={styles.tagDot}>■</span>
                        <span style={styles.tag}>Cross Border</span>
                        <span style={styles.tagDot}>■</span>
                        <span style={styles.tag}>Supply Chain</span>
                    </div>
                    <div class="home_hero_buttons">
                        <a href="#" class="home_hero_btn home_hero_btn_track">
                            <i class="fas fa-shipping-fast me-2"></i> Track Shipment
                        </a>
                        <a href="#" class="home_hero_btn home_hero_btn_quote">
                            <i class="fas fa-file-alt me-2"></i> Request a Quote
                        </a>
                    </div>
                </div>

                <div style={styles.trackingCard}>
                    <div style={{ ...styles.tabs, position: 'relative' }}>
                        {['Track order', 'Ship order'].map(tab => (
                            <div
                                key={tab}
                                style={{
                                    ...styles.mainTab,
                                    borderBottom: tab === 'Track order' ? '2px solid var(--color-accent)' : 'none',
                                    fontWeight: tab === 'Track order' ? '700' : '400'
                                }}
                            >
                                {tab}
                            </div>
                        ))}
                        {/* <div className="truck-animation">
                            <img src="https://img.icons8.com/?size=100&id=etRqsBHtSyMZ&format=png&color=000000" alt="Truck" style={{ height: '30px', transform: 'scaleX(1)' }} />
                        </div> */}
                    </div>

                    <div style={styles.cardContent}>
                        <h3 style={styles.cardTitle}>Track <span style={{ fontWeight: '400' }}>your order through</span></h3>

                        <div style={styles.subTabs}>
                            {['AWB', 'Order Id', 'LRN'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    style={{
                                        ...styles.subTab,
                                        backgroundColor: activeTab === tab ? '#0a0e17' : '#fff',
                                        color: activeTab === tab ? '#fff' : '#64748b',
                                        borderColor: activeTab === tab ? '#0a0e17' : '#e2e8f0'
                                    }}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <input
                            type="text"
                            placeholder={`Enter your ${activeTab.toLowerCase()}`}
                            style={styles.input}
                        />

                        <button style={styles.trackBtn}>
                            {activeTab === 'Mobile' ? 'Get OTP' : 'Track'}
                        </button>

                        {/* <div style={styles.appLinks}>
                            <p style={styles.appText}>Live tracking updates & extra support on our App</p>
                            <div style={styles.stores}>
                                <span style={styles.storeBtn}>Google Play</span>
                                <span style={styles.storeBtn}>App Store</span>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </section >
    );
};

const styles = {
    hero: {
        position: 'relative',
        minHeight: '85vh', // Slightly shorter to show stats below
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
        // backgroundColor: '#000', // Pure black/dark background
        overflow: 'hidden',
        fontFamily: 'Arial, Helvetica, sans-serif',
    },
    bgOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(255, 255, 255, 1)',
        // background: 'linear-gradient(90deg, rgba(255, 204, 0, 0.9) 0%, rgba(255, 204, 0, 0.5) 100%)',
        // backgroundColor: 'rgba(25, 77, 199, 1)',
        // background: 'linear-gradient(135deg, #f8fdff 0%, #e6f7ff 100%)',
        // background: 'linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%), url("https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")', // Placeholder image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -1,
    },
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        flexWrap: 'wrap',
        gap: '40px',
    },
    content: {
        flex: 1,
        maxWidth: '650px',
        // color: '#fff',
        color: '#000',
    },
    title: {
        fontSize: '3.5rem',
        fontFamily: 'Arial',
        lineHeight: '1.2',
        fontWeight: 'bold',
        marginBottom: '10px',
        letterSpacing: '-0.5px',
    },
    tags: {
        display: 'flex',
        alignItems: 'center',
        fontFamily: 'Arial',
        gap: '12px',
        flexWrap: 'wrap',
        fontSize: '1.1rem',
        color: '#000',
        marginTop: '12px',
    },
    tagDot: {
        color: 'rgb(212, 5, 17)',
        fontSize: '0.6rem',
    },
    trackingCard: {
        background: '#fff',
        borderRadius: '20px',
        width: '450px',
        maxWidth: '100%',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        overflow: 'hidden',
    },
    tabs: {
        display: 'flex',
        borderBottom: '1px solid #e2e8f0',
    },
    mainTab: {
        flex: 1,
        textAlign: 'center',
        padding: '16px',
        cursor: 'pointer',
        fontSize: '1rem',
        color: '#0f172a',
    },
    cardContent: {
        padding: '32px',
    },
    cardTitle: {
        fontSize: '1.5rem',
        marginBottom: '24px',
        color: '#0f172a',
        fontWeight: '700',
    },
    subTabs: {
        display: 'flex',
        gap: '0',
        marginBottom: '20px',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        overflow: 'hidden',
    },
    subTab: {
        flex: 1,
        padding: '10px',
        border: 'none',
        borderRight: '1px solid #e2e8f0',
        cursor: 'pointer',
        fontSize: '0.9rem',
        fontWeight: '500',
        transition: 'all 0.2s',
    },
    input: {
        width: '100%',
        padding: '14px 16px',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        fontSize: '1rem',
        marginBottom: '20px',
        outline: 'none',
    },
    trackBtn: {
        width: '100%',
        padding: '14px',
        background: '#0a0e17',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '1rem',
        fontWeight: '700',
        cursor: 'pointer',
    },
    appLinks: {
        marginTop: '24px',
        textAlign: 'center',
        borderTop: '1px solid #f1f5f9',
        paddingTop: '20px',
    },
    appText: {
        fontSize: '0.8rem',
        color: '#64748b',
        marginBottom: '12px',
    },
    stores: {
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
    },
    storeBtn: {
        fontSize: '0.8rem',
        fontWeight: '600',
        color: '#0f172a',
        cursor: 'pointer',
    }
};

export default Hero;
