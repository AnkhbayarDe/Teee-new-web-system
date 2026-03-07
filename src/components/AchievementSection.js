'use client';
import { studentAchievements } from '@/lib/data';

export default function AchievementSection() {
    const items = [...studentAchievements, ...studentAchievements];

    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title">Хүүхдүүдийн <span className="text-gradient">амжилт</span></h2>
                <p className="section-subtitle">Манай сурагчдын бахархалт амжилтууд</p>
            </div>
            <div className="achievement-slider-wrapper">
                <div className="achievement-slider-track">
                    {items.map((a, i) => (
                        <div key={i} className="achievement-card" style={{ borderTop: `4px solid ${a.color}` }}>
                            <div className="achievement-icon">{a.icon}</div>
                            <h3 className="achievement-name">{a.name}</h3>
                            <p className="achievement-grade">{a.grade}</p>
                            <p className="achievement-text">{a.achievement}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
