import type { Metadata } from 'next';

export const SITE_NAME = 'Performance and Learning Academy';
export const SITE_URL = 'https://saurabhsaini789.github.io/PLA_Academy';
export const CALENDLY_URL = 'https://calendly.com/iamsaurabhsaini1/30min';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/iamsaurabhsaini/';
export const INSTAGRAM_URL = 'https://www.instagram.com/performance.learning.academy/';

/** Options in the contact form. The value can be preselected with /contact?inquiry=<value>. */
export const INQUIRY_OPTIONS = [
    { value: 'corporate', label: 'Corporate Consulting' },
    { value: 'career', label: 'Career Programs' },
    { value: 'corporate-skills', label: 'Corporate Skills' },
    { value: 'performance', label: 'Performance & Productivity' },
    { value: 'waitlist-communication', label: 'Course Waitlist: Communication' },
    { value: 'waitlist-interview', label: 'Course Waitlist: Interview Preparation' },
    { value: 'waitlist-career', label: 'Course Waitlist: Career Growth' },
    { value: 'speaking', label: 'Keynote Speaking' },
    { value: 'other', label: 'Other Inquiry' },
] as const;

export type Inquiry = (typeof INQUIRY_OPTIONS)[number]['value'];

export const contactHref = (inquiry: Inquiry) => `/contact?inquiry=${inquiry}#contact-form`;

/** Title, description, canonical URL and share card for one page. */
export function pageMetadata(title: string, description: string, path = '/'): Metadata {
    const url = `${SITE_URL}${path}`;
    const image = { url: `${SITE_URL}/images/og-image.png`, width: 1200, height: 630, alt: SITE_NAME };
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: SITE_NAME, locale: 'en_US', type: 'website', images: [image] },
        twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    };
}
