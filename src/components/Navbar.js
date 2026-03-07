'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { href: '/', label: 'Нүүр' },
        { href: '/programs', label: 'Хөтөлбөр' },
        { href: '/courses', label: 'Сургалтууд' },
        { href: '/blog', label: 'Нийтлэл' },
        { href: '/teachers', label: 'Бидний тухай' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner">
                <Link href="/" className="navbar-logo">
                    <span>🦆</span>
                    <span>TEE</span>
                </Link>

                <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
                    {links.map(link => (
                        <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="nav-actions">
                    <button className="theme-toggle" onClick={toggleTheme} title={theme === 'light' ? 'Шөнийн горим' : 'Өдрийн горим'}>
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                    <Link href="/register" className="btn btn-primary btn-sm">Бүртгүүлэх</Link>
                </div>

                <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    <span /><span /><span />
                </div>
            </div>
        </nav>
    );
}
