import Link from 'next/link';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(
    'Terms of Service | PLA Academy',
    'Terms for using the Performance and Learning Academy website, contact form, course waitlists, newsletter and call bookings.',
    '/terms',
);

export default function TermsOfService() {
    return (
        <div className="container section legal-page">
            <h1 className="heading-md mb-2">Terms of Service</h1>
            <p className="mb-2">Last updated: December 2026</p>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">1. Acceptance of Terms</h2>
                <p>By accessing or using the Performance and Learning Academy website, you agree to be bound by these Terms of Service.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">2. What This Website Does</h2>
                <p>This website describes our consulting, career programs and training. You can use it to send us a message, join a course waitlist, sign up for the newsletter or open our Calendly page to book a call. No payments are taken on this website.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">3. Messages, Waitlists and Bookings</h2>
                <p>Sending a message, joining a waitlist or booking a call does not enrol you in a program or create an agreement for paid services. Bookings are made on Calendly and are also subject to Calendly&apos;s own terms.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">4. Intellectual Property</h2>
                <p>All content on this website, including text, graphics, and logos, is the property of Performance and Learning Academy and protected by international copyright laws.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">5. Limitation of Liability</h2>
                <p>Performance and Learning Academy shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use of our services.</p>
            </section>

            <section className="mb-3">
                <h2 className="heading-sm mb-1">6. Contact</h2>
                <p>Questions about these terms can be sent using the <Link href="/contact" className="inline-link">contact form</Link>.</p>
            </section>
        </div>
    );
}
