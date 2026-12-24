import Link from 'next/link';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(
    'Privacy Policy | PLA Academy',
    'How Performance and Learning Academy handles information from the contact form, newsletter sign-up and Calendly bookings.',
    '/privacy',
);

export default function PrivacyPolicy() {
    return (
        <div className="container section legal-page">
            <h1 className="heading-md mb-2">Privacy Policy</h1>
            <p className="mb-2">Last updated: December 2026</p>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">1. Information We Collect</h2>
                <ul>
                    <li><strong>Contact form and course waitlists:</strong> your first name, last name, email address, inquiry type and message.</li>
                    <li><strong>Newsletter sign-up:</strong> your email address.</li>
                    <li><strong>Call bookings:</strong> booking buttons open Calendly in a new tab. The details you enter there are collected by Calendly and shared with us so the call can take place.</li>
                </ul>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">2. How We Use Information</h2>
                <p>We use it to reply to your message, hold calls you book, tell you about a course whose waitlist you joined, and send newsletter updates if you signed up for them.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">3. Services That Process Information</h2>
                <ul>
                    <li><strong>Formspree</strong> receives contact form and newsletter submissions and passes them to us.</li>
                    <li><strong>Calendly</strong> handles call bookings.</li>
                    <li><strong>GitHub Pages</strong> hosts this website, and <strong>Google Fonts</strong> supplies its typeface. Both receive technical details such as your IP address when a page loads.</li>
                </ul>
                <p>Each service handles information under its own privacy policy. We do not otherwise share your personal information, except as required by law.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">4. Cookies and Analytics</h2>
                <p>We have not added analytics, advertising or tracking cookies to this website. Calendly, LinkedIn and Instagram may use cookies when you open their sites.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">5. Your Choices and Contact</h2>
                <p>To ask about your information, have it corrected or deleted, or stop newsletter emails, send us a message using the <Link href="/contact" className="inline-link">contact form</Link>.</p>
            </section>
        </div>
    );
}
