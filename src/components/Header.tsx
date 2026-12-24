"use client";

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import BookingLink from './BookingLink';
import Logo from './Logo';
import './Header.css';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <header className="header">
            <div className="container header-container">
                <Link href="/" className="logo" onClick={() => setIsMenuOpen(false)}>
                    <Logo />
                    <span>PLA Academy</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="desktop-nav">
                    <Link href="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
                    <Link href="/programs" className={`nav-link ${isActive('/programs') || pathname?.startsWith('/programs/') ? 'active' : ''}`}>Programs</Link>
                    <Link href="/consulting" className={`nav-link ${isActive('/consulting') ? 'active' : ''}`}>Consulting</Link>
                    <Link href="/courses" className={`nav-link ${isActive('/courses') ? 'active' : ''}`}>Courses</Link>
                    <Link href="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link>
                </nav>

                <div className="header-actions desktop-only">
                    <BookingLink>Book a Consultation</BookingLink>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle Navigation"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-nav"
                >
                    <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>
            </div>

            {/* Mobile Navigation */}
            <div id="mobile-nav" className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
                <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                    <Link href="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>About</Link>
                    <Link href="/programs" className={`nav-link ${isActive('/programs') || pathname?.startsWith('/programs/') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Programs</Link>
                    <Link href="/consulting" className={`nav-link ${isActive('/consulting') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Consulting</Link>
                    <Link href="/courses" className={`nav-link ${isActive('/courses') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Courses</Link>
                    <div className="mobile-cta d-md-none mt-2">
                        <Link href="/contact" className="btn btn-primary w-full text-center" onClick={() => setIsMenuOpen(false)}>Get in Touch</Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}
