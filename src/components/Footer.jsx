import React from 'react';
import footerBg from '../assets/heart-bg3.png';

const Footer = () => {
    return (
        <footer className="ft_section">
            <div className="ft_background_circle"></div>
            <div className="ft_grid_pattern"></div>

            <div className="ft_container">
                <div className="ft_main">
                    {/* Company Info */}
                    <div className="ft_company_info">
                        <a href="#" className="ft_logo">OneMyl</a>
                        <p className="ft_description">
                            We deliver intelligent logistics solutions that drive efficiency and create
                            competitive advantages for modern businesses worldwide.
                        </p>
                        <div className="ft_social">
                            <a href="#" className="ft_social_link">
                                <i className="fab fa-linkedin-in"></i>
                            </a>
                            <a href="#" className="ft_social_link">
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#" className="ft_social_link">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" className="ft_social_link">
                                <i className="fab fa-instagram"></i>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="ft_links_column">
                        <h4 className="ft_column_title">Quick Links</h4>
                        <ul className="ft_links">
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    About Us
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Careers
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    News & Blog
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Case Studies
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Investor Relations
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="ft_links_column">
                        <h4 className="ft_column_title">Our Services</h4>
                        <ul className="ft_links">
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Domestic Shipping
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    International Freight
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Warehousing
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Supply Chain
                                </a>
                            </li>
                            <li className="ft_link_item">
                                <a href="#" className="ft_link">
                                    <i className="fas fa-chevron-right ft_link_icon"></i>
                                    Customs Brokerage
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="ft_contact_column">
                        <h4 className="ft_column_title">Contact Info</h4>
                        <ul className="ft_contact_info">
                            <li className="ft_contact_item">
                                <div className="ft_contact_icon">
                                    <i className="fas fa-phone"></i>
                                </div>
                                <div className="ft_contact_text">
                                    <div className="ft_contact_label">Phone</div>
                                    <div className="ft_contact_value">+91 9876543210</div>
                                </div>
                            </li>
                            <li className="ft_contact_item">
                                <div className="ft_contact_icon">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                <div className="ft_contact_text">
                                    <div className="ft_contact_label">Email</div>
                                    <div className="ft_contact_value">support@onemyl.com    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="ft_bottom">
                    {/* <img src={footerBg} alt="Footer Background" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px' }} /> */}
                    <div className="ft_copyright">
                        © 2025 One Myl. All rights reserved.
                    </div>
                    <div className="ft_legal">
                        <img src={footerBg} alt="Footer Decoration" style={{ maxWidth: '150px', height: 'auto', display: 'block' }} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
