import { pageMetadata } from '@/lib/site';
import ContactContent from './ContactContent';

export const metadata = pageMetadata(
    'Contact | PLA Academy',
    'Book a 30-minute call or send a message to Performance and Learning Academy about consulting, programs, courses or speaking.',
    '/contact',
);

export default function Contact() {
    return <ContactContent />;
}
