import React from 'react';

const TrustSection = () => {
    return (
        <section className="ab_sec">
            <center>
                <div className="ab_section">
                    <div className="ab_background_circle"></div>
                    <div className="ab_background_circle_2"></div>
                    <div className="ab_grid_pattern"></div>

                    <div className="ab_container">
                        <div className="ab_content">
                            <span className="ab_badge">Trusted Worldwide</span>
                            <h2 className="ab_title">Your Budget, Our Priority</h2>
                            <p className="ab_description">
                                “Flexible pricing plans to match your shipping needs — from small parcels to bulk freight."
                            </p>
                        </div>

                        <div className="ab_cta">
                            <a href="#" className="ab_read_more">
                                Know More Contact Us
                                <i className="fas fa-arrow-right ab_icon"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </center>
        </section>
    );
};

export default TrustSection;
