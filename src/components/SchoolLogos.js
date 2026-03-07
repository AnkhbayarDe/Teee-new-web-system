'use client';
import { partnerSchools } from '@/lib/data';

export default function SchoolLogos() {
    const items = [...partnerSchools, ...partnerSchools];

    return (
        <div className="school-logos-wrapper">
            <div className="school-logos-track">
                {items.map((s, i) => (
                    <div key={i} className="school-logo-item">
                        <div className="school-logo-placeholder">🏫</div>
                        <span className="school-logo-name">{s.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
