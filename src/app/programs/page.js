'use client';
import { useState } from 'react';
import Link from 'next/link';
import { programs, gradeCategories } from '@/lib/data';

const technologies = [
    { name: 'Scratch', icon: '🧩' }, { name: 'HTML/CSS', icon: '🌐' },
    { name: 'JavaScript', icon: '⚡' }, { name: 'Python', icon: '🐍' },
    { name: 'Arduino', icon: '🤖' }, { name: 'Unity', icon: '🎮' },
    { name: 'Figma', icon: '🎨' }, { name: 'Micro:bit', icon: '📟' }
];

const programImages = {
    'grade-3': '/images/scratch.png',
    'grade-4': '/images/scratch.png',
    'grade-5': '/images/python.png',
    'grade-6': '/images/robotics.png',
    'grade-7': '/images/web-design.png',
    'grade-8': '/images/python.png',
    'grade-9': '/images/cyber-security.png',
};

export default function ProgramsPage() {
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all'
        ? programs
        : programs.filter(p => gradeCategories[filter]?.includes(p.grade));

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="page-title">Үндсэн <span className="text-gradient">Хөтөлбөрүүд</span></h1>
                    <p className="page-subtitle">3-9 дүгээр ангийн сурагчдад зориулсан</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="filter-bar">
                        <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Бүгд</button>
                        {Object.keys(gradeCategories).map(cat => (
                            <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="grid-3">
                        {filtered.map(prog => (
                            <Link href={`/programs/${prog.id}`} key={prog.id} className="card-link">
                                <div className="program-card">
                                    <div className="card-image-wrapper">
                                        <img src={programImages[prog.id] || '/images/scratch.png'} alt={prog.title} className="card-image" />
                                        <div className="program-grade-badge">{prog.grade}-р анги</div>
                                    </div>
                                    <div className="card-text-body">
                                        <h3>{prog.title}</h3>
                                        <p>{prog.description}</p>
                                        <div className="program-meta">
                                            <span>⏱ {prog.duration}</span>
                                            <span>📊 {prog.level}</span>
                                            <span>👤 {prog.ageRange}</span>
                                        </div>
                                        <span className="card-detail-link" style={{ display: 'block', marginTop: '1rem', color: 'var(--tee-orange)', fontWeight: '600' }}>дэлгэрэнгүй...</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Ашигладаг <span className="text-gradient">Технологиуд</span></h2>
                    <div className="tech-grid">
                        {technologies.map((t, i) => (
                            <div key={i} className="tech-item">
                                <span className="tech-icon">{t.icon}</span>
                                <span>{t.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
