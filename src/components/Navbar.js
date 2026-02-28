'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { href: '/', label: 'Нүүр' },
        { href: '/programs', label: 'Хөтөлбөр' },
        { href: '/courses', label: 'Сургалтууд' },
        { href: '/teachers', label: 'Багш нар' },
        { href: '/blog', label: 'Нийтлэл' },
        { href: '/about', label: 'Бидний тухай' },
        { href: '/contact', label: 'Холбоо барих' },
    ];

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="navbar-inner">
                    <Link href="/" className="navbar-logo">
                        <span>TEE³</span>
                    </Link>

                    <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                        {links.map(link => (
                            <li key={link.href}>
                                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/contact" className="navbar-cta" onClick={() => setMenuOpen(false)}>
                                Бүртгүүлэх
                            </Link>
                        </li>
                    </ul>

                    <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                        <span /><span /><span />
                    </div>
                </div>
            </nav>
            <div
                className={`mobile-overlay ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(false)}
            />
        </>
    );
}
