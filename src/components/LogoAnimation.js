'use client';
import { useEffect, useState } from 'react';

export default function LogoAnimation() {
    const [visible, setVisible] = useState(false);
    useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

    // Golden ratio: φ = 1.618
    const phi = 1.618;
    const sizes = [80, 80 / phi, 80 / (phi * phi), 80 / (phi * phi * phi)];

    return (
        <div className={`logo-animation ${visible ? 'visible' : ''}`}>
            <div className="logo-golden-container">
                <svg viewBox="0 0 200 200" className="logo-svg" xmlns="http://www.w3.org/2000/svg">
                    {/* Duck body - large golden ratio circle */}
                    <circle cx="100" cy="115" r={sizes[0]} fill="url(#goldGrad)" className="logo-circle c1" opacity="0.9" />
                    {/* Duck head */}
                    <circle cx="135" cy="65" r={sizes[1]} fill="url(#goldGrad2)" className="logo-circle c2" />
                    {/* Duck eye */}
                    <circle cx="148" cy="55" r={sizes[2]} fill="#0a1628" className="logo-circle c3" />
                    <circle cx="150" cy="53" r={sizes[3]} fill="#fff" className="logo-circle c4" />
                    {/* Beak */}
                    <ellipse cx="170" cy="70" rx="20" ry="8" fill="#F26522" className="logo-circle c5" />
                    {/* Wing accent */}
                    <circle cx="80" cy="110" r={sizes[1] * 0.8} fill="rgba(254,196,44,0.4)" className="logo-circle c6" />
                    <defs>
                        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FEC42C" />
                            <stop offset="100%" stopColor="#F26522" />
                        </linearGradient>
                        <linearGradient id="goldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FEC42C" />
                            <stop offset="50%" stopColor="#FFDA5C" />
                            <stop offset="100%" stopColor="#FEC42C" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Golden ratio spiral overlay */}
                <div className="golden-spiral"></div>
            </div>
            <div className="logo-tagline">
                <span className="tagline-text">Боловсролыг инженерчлэв</span>
            </div>
        </div>
    );
}
