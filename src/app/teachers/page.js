'use client';
import { useState } from 'react';
import { teachers, programs } from '@/lib/data';

export default function TeachersPage() {
    const [filter, setFilter] = useState('all');

    const categories = ['all', 'management', 'engineer', 'lead'];
    const categoryLabels = { all: 'Бүгд', management: '👔 Удирдлага', engineer: '⚙️ Инженер багш', lead: '🎯 Удирдагч багш' };

    const filtered = filter === 'all' ? teachers : teachers.filter(t => t.category === filter);

    const colors = ['#58B47C', '#00A3E0', '#F26522', '#FEC42C', '#9B59B6', '#E74C3C', '#2C3E50', '#3498DB'];

    return (
        <>
            <div className="page-header">
                <h1>Манай Багш нар</h1>
                <p>Мэргэжлийн инженерийн ангийн оюутнуудаас бүрдсэн чадварлаг багш нар</p>
            </div>

            <section className="section">
                <div className="container">
                    <div className="filter-bar">
                        {categories.map(cat => (
                            <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>
                                {categoryLabels[cat]}
                            </button>
                        ))}
                    </div>

                    <div className="grid-4">
                        {filtered.map((teacher, i) => {
                            const colIdx = i % colors.length;
                            const teacherPrograms = programs.filter(p => p.teacherId === teacher.id);
                            return (
                                <div key={teacher.id} id={teacher.id} className="teacher-card">
                                    <div className="teacher-avatar" style={{ background: colors[colIdx] }}>
                                        {teacher.name.charAt(0)}
                                    </div>
                                    <h3 className="teacher-name">{teacher.name}</h3>
                                    <p className="teacher-role">{teacher.role}</p>
                                    <span className="teacher-years">{teacher.years} жилийн туршлага</span>
                                    <p className="teacher-bio">{teacher.bio}</p>
                                    {teacherPrograms.length > 0 && (
                                        <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.75rem' }}>
                                            📚 {teacherPrograms.map(p => p.shortTitle).join(', ')}
                                        </p>
                                    )}
                                    <div className="teacher-skills">
                                        {teacher.skills.map((skill, j) => (
                                            <span key={j} className="teacher-skill">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Join team CTA */}
            <section className="section section-dark" style={{ textAlign: 'center' }}>
                <div className="container">
                    <h2 className="section-title" style={{ color: 'var(--white)' }}>
                        Манай <span className="text-gradient">багт нэгдэх</span>
                    </h2>
                    <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        Технологийн боловсролын салбарт хувь нэмрээ оруулмаар байна уу? Бид шинэ багш нарыг урьж байна.
                    </p>
                    <a href="/contact?tab=job" className="btn btn-primary btn-lg">Ажилд орох хүсэлт →</a>
                </div>
            </section>
        </>
    );
}
