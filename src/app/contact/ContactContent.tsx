"use client";

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import './page.css';
import BookingLink from '@/components/BookingLink';
import { LocationIcon } from '@/components/Icons';
import { submitToFormspree } from '@/lib/formspree';
import { INQUIRY_OPTIONS, INSTAGRAM_URL, LINKEDIN_URL } from '@/lib/site';

/** Reads ?inquiry= from the URL. Kept separate so the rest of the page is still prerendered. */
function InquiryFromUrl({ onSelect }: { onSelect: (inquiry: string) => void }) {
    const inquiry = useSearchParams().get('inquiry');
    useEffect(() => {
        if (inquiry && INQUIRY_OPTIONS.some(({ value }) => value === inquiry)) onSelect(inquiry);
    }, [inquiry, onSelect]);
    return null;
}

export default function ContactContent() {
    const [activeTab, setActiveTab] = useState<'message' | 'call'>('message');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        inquiry: '',
        message: ''
    });

    const selectInquiry = useCallback((inquiry: string) => {
        setFormData(prev => ({ ...prev, inquiry }));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setHasError(false);
        setIsSending(true);
        const sent = await submitToFormspree(formData);
        setIsSending(false);
        if (sent) {
            setIsSubmitted(true);
            setFormData({ firstName: '', lastName: '', email: '', inquiry: '', message: '' });
        } else {
            setHasError(true);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    return (
        <>
            <Suspense fallback={null}>
                <InquiryFromUrl onSelect={selectInquiry} />
            </Suspense>

            <section className="contact-hero">
                <div className="container max-w-md mx-auto text-center">
                    <h1 className="heading-lg mb-2">Get in Touch</h1>
                    <p className="hero-subtitle">
                        Book a discovery call, enquire about corporate consulting, or leave a message.
                    </p>
                </div>
            </section>

            <section className="section bg-surface">
                <div className="container">
                    <div className="contact-grid">

                        {/* Contact Information */}
                        <div className="contact-info">
                            <h2 className="heading-md mb-2">Connect with Us</h2>
                            <p className="info-desc">
                                Whether you need bespoke corporate consulting, a career breakthrough, or a keynote speaker, Performance and Learning Academy is here to partner with you.
                            </p>

                            <ul className="info-list">
                                <li>
                                    <span className="info-icon">
                                        <LocationIcon />
                                    </span>
                                    <div>
                                        <strong>Yamunanagar and Online</strong>
                                        <span>Consulting, coaching and training.</span>
                                    </div>
                                </li>
                            </ul>

                            <div className="social-links mt-3">
                                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn</a>
                                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Instagram</a>
                            </div>
                        </div>

                        {/* Contact Form / Calendly */}
                        <div id="contact-form" className="contact-action">
                            <div className="action-tabs">
                                <button
                                    className={`tab ${activeTab === 'message' ? 'active' : 'inactive'}`}
                                    onClick={() => setActiveTab('message')}
                                >
                                    Send a Message
                                </button>
                                <button
                                    className={`tab ${activeTab === 'call' ? 'active' : 'inactive'}`}
                                    onClick={() => setActiveTab('call')}
                                >
                                    Book a Call
                                </button>
                            </div>

                            <div className="form-container" style={{ display: activeTab === 'message' ? 'block' : 'none' }}>
                                {isSubmitted ? (
                                    <div className="submission-success text-center">
                                        <div className="success-icon">✓</div>
                                        <h3 className="heading-sm mb-1">Message Sent Successfully</h3>
                                        <p className="mb-2">Thank you for reaching out. Saurabh or a member of our team will get back to you within 24-48 hours.</p>
                                        <button className="btn btn-secondary" onClick={() => setIsSubmitted(false)}>Send Another Message</button>
                                    </div>
                                ) : (
                                    <form className="contact-form" onSubmit={handleSubmit}>
                                        <div className="form-group grid-2">
                                            <div>
                                                <label htmlFor="firstName">First Name</label>
                                                <input
                                                    type="text"
                                                    id="firstName"
                                                    className="form-control"
                                                    value={formData.firstName}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="lastName">Last Name</label>
                                                <input
                                                    type="text"
                                                    id="lastName"
                                                    className="form-control"
                                                    value={formData.lastName}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">Email</label>
                                            <input
                                                type="email"
                                                id="email"
                                                className="form-control"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="inquiry">Inquiry Type</label>
                                            <select
                                                id="inquiry"
                                                className="form-control"
                                                value={formData.inquiry}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select an option</option>
                                                {INQUIRY_OPTIONS.map(({ value, label }) => (
                                                    <option key={value} value={value}>{label}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="message">Message</label>
                                            <textarea
                                                id="message"
                                                rows={5}
                                                className="form-control"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            ></textarea>
                                        </div>

                                        {hasError && (
                                            <p className="form-error" role="alert">
                                                Sorry, your message could not be sent. Your details are still here, so please check your connection and try again, or <BookingLink className="inline-link">book a call</BookingLink> instead.
                                            </p>
                                        )}
                                        <button type="submit" className="btn btn-primary w-full btn-lg" disabled={isSending}>{isSending ? 'Sending...' : 'Send Message'}</button>
                                    </form>
                                )}
                            </div>

                            <div className="calendly-container" style={{ display: activeTab === 'call' ? 'block' : 'none' }}>
                                <div className="calendly-placeholder">
                                    <div className="icon">📅</div>
                                    <h3 className="heading-sm mb-1">Schedule a 30-Minute Call</h3>
                                    <p className="mb-2">Choose a time that works for you on Calendly. It opens in a new tab.</p>
                                    <BookingLink className="btn btn-secondary mt-2">Open Calendly Calendar</BookingLink>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
