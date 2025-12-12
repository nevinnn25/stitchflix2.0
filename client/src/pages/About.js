import React from 'react';
import './About.css';

function About() {
    return (
        <div className="about-container">
            <div className="about-header">
                <h1>About StitchFlix 2.0</h1>
                <p>Your one-stop destination for fashion, electronics, and more.</p>
            </div>

            <section className="about-section">
                <h2>Who We Are</h2>
                <p>
                    StitchFlix 2.0 is a premier e-commerce platform dedicated to providing high-quality products
                    across a wide range of categories. From the latest fashion trends to cutting-edge electronics,
                    we strive to offer the best shopping experience for our customers. Our mission is to make
                    online shopping seamless, affordable, and enjoyable.
                </p>
            </section>

            <section className="about-section">
                <h2>Rules and Regulations</h2>
                <div className="rules-content">
                    <h3>Terms of Service</h3>
                    <p>
                        By using our website, you agree to our terms. We ensure secure transactions and protect
                        your data. Please respect our community guidelines and use our platform responsibly.
                    </p>
                    <h3>Privacy Policy</h3>
                    <p>
                        We value your privacy. Your personal information is used solely for processing orders
                        and improving your experience. We do not share your data with third parties without consent.
                    </p>
                    <h3>Return Policy</h3>
                    <p>
                        Not satisfied with your purchase? You can return eligible items within 30 days of receipt
                        for a full refund or exchange. Items must be in original condition.
                    </p>
                </div>
            </section>

            <section className="about-section help-center">
                <h2>Help Center</h2>
                <p>Need assistance? We're here to help!</p>
                <div className="contact-info">
                    <p>
                        For any inquiries, support, or feedback, please reach out to our support team via email:
                    </p>
                    <a href="mailto:support@stitchflix.com" className="email-link">
                        support@stitchflix.com
                    </a>
                    <p className="response-time">
                        (We typically respond within 24 hours)
                    </p>
                </div>
            </section>
        </div>
    );
}

export default About;
