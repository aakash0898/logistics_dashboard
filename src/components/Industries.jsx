import React, { useEffect, useRef } from 'react';

const Industries = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);

    const slides = [
        {
            title: "E-commerce",
            image: "https://webandcrafts.com/_next/image?url=https%3A%2F%2Fadmin.wac.co%2Fuploads%2FWhat_is_E_commerce_and_What_are_its_Applications_2_d2eb0d4402.jpg&w=4500&q=90",
            description: "Streamlined logistics for online retailers with fast delivery, easy returns, and inventory management solutions.",
            features: ["Same-day Delivery", "Returns Management", "Inventory Tracking"]
        },
        {
            title: "Healthcare",
            image: "https://www.opentext.com/assets/images/products-solutions/solution-industry-category/opentext-image-ov-healthcare-en.jpg",
            description: "Temperature-controlled logistics for pharmaceuticals, medical devices, and healthcare supplies with compliance assurance.",
            features: ["Cold Chain", "Compliance", "Urgent Delivery"]
        },
        {
            title: "Automotive",
            image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            description: "Just-in-time delivery for automotive parts, components, and finished vehicles with specialized handling.",
            features: ["JIT Delivery", "Parts Logistics", "Special Handling"]
        },
        {
            title: "Manufacturing",
            image: "https://mitsloan.mit.edu/sites/default/files/styles/og_image/public/2023-06/ai-manufacturing.jpg?h=7691f918&itok=F0fheaHA",
            description: "End-to-end supply chain solutions for raw materials, components, and finished goods with production synchronization.",
            features: ["Raw Materials", "Production Sync", "Global Sourcing"]
        },
        {
            title: "FMCG",
            image: "https://thumbs.dreamstime.com/b/fmcg-products-shelf-colorful-packaging-showing-easy-to-make-eat-health-foods-more-made-companies-like-gurgaon-delhi-217919029.jpg",
            description: "Rapid distribution for fast-moving consumer goods with optimized routes and retail compliance.",
            features: ["Rapid Distribution", "Shelf-life Management", "Retail Compliance"]
        }
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !trackRef.current) return;

            const section = sectionRef.current;
            const track = trackRef.current;

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const viewportHeight = window.innerHeight;
            const scrollTop = window.scrollY;

            // Calculate progress
            const start = sectionTop;
            const end = sectionTop + sectionHeight - viewportHeight;

            let progress = (scrollTop - start) / (end - start);

            // Clamp progress between 0 and 1
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;

            // Calculate horizontal move
            const trackWidth = track.scrollWidth;
            const containerWidth = track.parentElement.clientWidth;
            const maxTranslate = trackWidth - containerWidth;

            if (maxTranslate > 0) {
                const translateX = progress * maxTranslate;
                track.style.transform = `translateX(-${translateX}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    return (
        <section className="inf_section" ref={sectionRef}>
            <div className="inf_sticky_wrapper">
                <div className="inf_pinned_box">
                    <div className="inf_animation_box">
                        <div className="inf_header">
                            <h2 className="inf_title">Industries We Serve</h2>
                            <p className="inf_subtitle">Tailored logistics solutions for diverse industries.</p>
                        </div>

                        <div className="inf_track_container">
                            <div className="inf_track" ref={trackRef}>
                                {slides.map((slide, index) => (
                                    <div className="inf_card empower_card" key={index}>
                                        <div className="empower_content_wrapper">
                                            <div className="empower_card_content">
                                                <h4>{slide.title}</h4>
                                                <p>{slide.description}</p>
                                                <a href="#" className="empower_link">
                                                    Know More
                                                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjYiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAyNiAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEuNTc5NjUgOUgyMy40MjA0IiBzdHJva2U9IiMwNTAyMEEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGQ9Ik0xNi40MjA0IDFMMjQuNDIwNCA5TDE2LjQyMDQgMTciIHN0cm9rZT0iIzA1MDIwQSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==" alt="arrow-right-dark" />
                                                </a>
                                            </div>
                                            <div className="empower_image_container">
                                                <img src={slide.image} alt={slide.title} className="empower_image" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="inf_logo_box">
                            <div className="logo-placeholder" style={{ color: '#000', fontSize: '1.5rem' }}>
                                <i className="fas fa-cube"></i> OneMyl
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Industries;
