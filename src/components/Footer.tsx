"use client";

import Link from 'next/link';
import { useState } from 'react';
import { submitToFormspree } from '@/lib/formspree';
import { INSTAGRAM_URL, LINKEDIN_URL } from '@/lib/site';
import './Footer.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [hasError, setHasError] = useState(false);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setHasError(false);
            if (await submitToFormspree({ email, inquiry: 'Newsletter Subscription' })) {
                setIsSubscribed(true);
                setEmail('');
                setTimeout(() => setIsSubscribed(false), 5000);
            } else {
                setHasError(true);
            }
        }
    };

    return (
        <footer className="footer bg-primary">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand & Summary */}
                    <div className="footer-section">
                        <h3 className="footer-brand">Performance and Learning Academy</h3>
                        <p className="footer-desc">
                            Helping you perform better at work. Communication, interview and career skills, plus training and learning design. Yamunanagar and online.
                        </p>
                        <div className="footer-social">
                            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
                            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link href="/about">About the Founder</Link></li>
                            <li><Link href="/programs">Our Programs</Link></li>
                            <li><Link href="/consulting">Corporate Consulting</Link></li>
                            <li><Link href="/courses">Online Courses</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Subscription */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Stay Updated</h4>
                        <p className="footer-desc mb-1">Get the latest performance strategies in your inbox.</p>
                        {isSubscribed ? (
                            <div className="subscribe-success">
                                <span className="icon">✓</span> Thanks for subscribing!
                            </div>
                        ) : (
                            <form className="footer-subscribe" onSubmit={handleSubscribe}>
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    aria-label="Your email address"
                                    className="subscribe-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <button type="submit" className="subscribe-btn">Join</button>
                            </form>
                        )}
                        {hasError && <p className="subscribe-error" role="alert">Sorry, your sign-up did not go through. Please try again.</p>}
                        <div className="footer-cta mt-2">
                            <Link href="/contact" className="btn btn-outline-light">Get in Touch</Link>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p>&copy; {currentYear} Performance and Learning Academy. All rights reserved.</p>
                    <div className="footer-policy-links">
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
