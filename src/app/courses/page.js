'use client';
import { useState } from 'react';
import Link from 'next/link';
import { paidCourses, teachers, formatPrice } from '@/lib/data';

export default function CoursesPage() {
    const [filter, setFilter] = useState('all');

    const types = ['all', 'camp', 'short'];
    const typeLabels = { all: 'Бүгд', camp: '🏕 Зусланы', short: '⚡ Богино хугацааны' };

    const filtered = filter === 'all' ? paidCourses : paidCourses.filter(c => c.type === filter);

    const courseIcons = {
        'scratch-pixels': '🎮',
        'zero2hero': '🐍',
        'electrikid': '⚡',
        'electrikid-crash': '🔌',
        'web-design-101': '🌐',
        'python-beginner': '💻',
    };

    return (
        <>
            <div className="page-header">
                <h1>Төлбөртэй Сургалтууд</h1>
                <p>Амралтын зуслан болон богино хугацааны эрчимжүүлсэн сургалтууд</p>
            </div>

            <section className="section">
                <div className="container">
                    <div className="filter-bar">
                        {types.map(t => (
                            <button key={t} className={`filter-btn ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
                                {typeLabels[t]}
                            </button>
                        ))}
                    </div>

                    <div className="grid-3">
                        {filtered.map((course) => {
                            const teacher = teachers.find(t => t.id === course.teacherId);
                            return (
                                <Link href={`/courses/${course.id}`} key={course.id}>
                                    <div className="course-card">
                                        <div className="course-card-banner" style={{ background: `linear-gradient(135deg, ${course.color}dd, ${course.color}88)` }}>
                                            <span className="course-card-banner-icon">{courseIcons[course.id] || '📚'}</span>
                                            <span className="course-card-badge">{course.category}</span>
                                            <span className="course-card-price">{course.currency}{formatPrice(course.price)}</span>
                                        </div>
                                        <div className="course-card-body">
                                            <h3 className="course-card-title">{course.title}</h3>
                                            <p className="course-card-subtitle">{course.subtitle}</p>
                                            <div className="course-card-tags">
                                                <span className="course-tag">⏱ {course.duration}</span>
                                                <span className="course-tag">👤 {course.ageRange}</span>
                                                <span className="course-tag">📊 {course.level}</span>
                                            </div>
                                            {teacher && (
                                                <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '0.75rem' }}>
                                                    👨‍🏫 {teacher.name} • {teacher.role}
                                                </p>
                                            )}
                                            <button className="btn btn-green btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                                                Дэлгэрэнгүй →
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* QPAY info section */}
            <section className="section section-alt">
                <div className="container" style={{ textAlign: 'center', maxWidth: 600 }}>
                    <h2 className="section-title">Төлбөр <span className="text-gradient">төлөх</span></h2>
                    <p style={{ color: 'var(--gray-500)', marginBottom: '1.5rem' }}>
                        Цаашид QPAY системээр төлбөрөө шууд төлөх боломжтой болно. Одоогоор бүртгүүлж, шилжүүлгээр төлбөр хийнэ үү.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/contact" className="btn btn-primary">Бүртгүүлэх</Link>
                        <a href="tel:+97690806161" className="btn btn-outline">📞 +976 90806161</a>
                    </div>
                </div>
            </section>
        </>
    );
}
