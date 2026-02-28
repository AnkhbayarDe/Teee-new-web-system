import Link from 'next/link';
import { siteInfo } from '@/lib/data';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container-wide">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3>TEE³</h3>
                        <p>{siteInfo.tagline}. Австралийн дижитал технологийн хөтөлбөртэй Монголын #1 дижитал технологийн сургууль.</p>
                        <div className="footer-social">
                            <a href={siteInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
                            <a href={siteInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸</a>
                            <a href={siteInfo.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶️</a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Хуудсууд</h4>
                        <Link href="/">Нүүр</Link>
                        <Link href="/programs">Хөтөлбөр</Link>
                        <Link href="/courses">Сургалтууд</Link>
                        <Link href="/teachers">Багш нар</Link>
                        <Link href="/blog">Нийтлэл</Link>
                        <Link href="/about">Бидний тухай</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Сургалтууд</h4>
                        <Link href="/courses/scratch-pixels">Scratch Pixels</Link>
                        <Link href="/courses/zero2hero">Zero 2 Hero</Link>
                        <Link href="/courses/electrikid">Electrikid</Link>
                        <Link href="/courses/web-design-101">Web Design 101</Link>
                        <Link href="/courses/python-beginner">Python Programmer</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Холбоо барих</h4>
                        <a href={`tel:${siteInfo.phone}`}>📞 {siteInfo.phone}</a>
                        <a href={`mailto:${siteInfo.email}`}>✉️ {siteInfo.email}</a>
                        <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>🕐 {siteInfo.hours}</p>
                        <p style={{ fontSize: '0.85rem', marginTop: '8px', lineHeight: 1.5 }}>📍 {siteInfo.address}</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} The Essential Engineering Education. Бүх эрх хуулиар хамгаалагдсан.</p>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <Link href="/admin">Админ</Link>
                        <Link href="/roadmap">Суралцах замнал</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
