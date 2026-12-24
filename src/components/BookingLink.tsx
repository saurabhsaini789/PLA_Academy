import type { ReactNode } from 'react';
import { CALENDLY_URL } from '@/lib/site';

export default function BookingLink({ className = 'btn btn-primary', children }: { className?: string; children: ReactNode }) {
    return (
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
    );
}
