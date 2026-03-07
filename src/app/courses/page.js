'use client';
import { useState } from 'react';
import Link from 'next/link';
import { paidCourses, formatPrice } from '@/lib/data';

const courseImages = {
    'scratch-pixels': '/images/scratch.png',
    'zero2hero': '/images/python.png',
    'electrikid': '/images/robotics.png',
    'electrikid-crash': '/images/robotics.png',
    'web-design-101': '/images/web-design.png',
    'python-beginner': '/images/python.png',
};

export default function CoursesPage() {
    const [filter, setFilter] = useState('all');

    const types = ['all', 'camp', 'short'];
    const typeLabels = { all: 'Бүгд', camp: '🏕 Зусланы', short: '⚡ Богино хугацааны' };

    const filtered = filter === 'all' ? paidCourses : paidCourses.filter(c => c.type === filter);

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
                        {filtered.map((course) => (
                            <Link href={`/courses/${course.id}`} key={course.id} className="card-link">
                                <div className="course-card">
                                    <div className="card-image-wrapper">
                                        <img src={courseImages[course.id] || '/images/scratch.png'} alt={course.title} className="card-image" />
                                        <span className="card-image-badge">{course.category}</span>
                                        <span className="card-image-price">{course.currency}{formatPrice(course.price)}</span>
                                    </div>
                                    <div className="course-card-body">
                                        <h3 className="course-card-title">{course.title}</h3>
                                        <p className="course-card-subtitle">{course.subtitle}</p>
                                        <div className="course-card-tags">
                                            <span className="course-tag">⏱ {course.duration}</span>
                                            <span className="course-tag">👤 {course.ageRange}</span>
                                            <span className="course-tag">📊 {course.level}</span>
                                        </div>
                                        <button className="btn btn-green btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                                            Дэлгэрэнгүй →
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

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
