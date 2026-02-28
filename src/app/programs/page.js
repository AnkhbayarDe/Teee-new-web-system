'use client';
import { useState } from 'react';
import Link from 'next/link';
import { programs, teachers } from '@/lib/data';

export default function ProgramsPage() {
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all' ? programs : programs.filter(p => p.level === filter);
    const levels = ['all', ...new Set(programs.map(p => p.level))];
    const levelLabels = { all: 'Бүгд', 'Анхан шат': 'Анхан шат', 'Суурь шат': 'Суурь шат', 'Дунд шат': 'Дунд шат', 'Ахисан шат': 'Ахисан шат' };

    return (
        <>
            <div className="page-header">
                <h1>Үндсэн Хөтөлбөрүүд</h1>
                <p>3-9 дүгээр ангийн сурагчдад зориулсан Австралийн дижитал технологийн хөтөлбөр</p>
            </div>

            <section className="section">
                <div className="container">
                    <div className="filter-bar">
                        {levels.map(l => (
                            <button key={l} className={`filter-btn ${filter === l ? 'active' : ''}`} onClick={() => setFilter(l)}>
                                {levelLabels[l] || l}
                            </button>
                        ))}
                    </div>

                    <div className="grid-3">
                        {filtered.map((prog) => {
                            const teacher = teachers.find(t => t.id === prog.teacherId);
                            return (
                                <Link href={`/programs/${prog.id}`} key={prog.id}>
                                    <div className="program-card">
                                        <div className="program-card-header">
                                            <div className="program-card-grade" style={{ background: prog.color }}>{prog.grade}</div>
                                            <h3 className="program-card-title">{prog.title}</h3>
                                            <p className="program-card-desc">{prog.description}</p>
                                        </div>
                                        <div className="program-card-meta">
                                            <span className="program-card-meta-item">📅 {prog.duration}</span>
                                            <span className="program-card-meta-item">🎯 {prog.level}</span>
                                            <span className="program-card-meta-item">👤 {prog.ageRange}</span>
                                        </div>
                                        <div className="program-card-footer">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                                                {teacher && <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>👨‍🏫 {teacher.name}</span>}
                                                <span style={{ fontSize: '0.9rem', color: prog.color, fontWeight: 700, fontFamily: 'var(--font-display)' }}>Дэлгэрэнгүй →</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Tools taught */}
            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Ашигладаг <span className="text-gradient">технологиуд</span></h2>
                    <div className="grid-4" style={{ marginTop: '2rem' }}>
                        {['Scratch', 'Python', 'JavaScript', 'Arduino', 'HTML/CSS', 'Unity', 'Flutter', 'Figma'].map((tool, i) => (
                            <div key={i} style={{
                                background: 'var(--white)',
                                border: '1px solid var(--gray-100)',
                                borderRadius: 'var(--radius-lg)',
                                padding: '1.5rem',
                                textAlign: 'center',
                                transition: 'var(--transition)',
                            }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                                    {['🎮', '🐍', '⚡', '🤖', '🌐', '🎯', '📱', '🎨'][i]}
                                </div>
                                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{tool}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
