'use client';
import { useState } from 'react';
import { locations, getGradeRoadmap } from '@/lib/data';
import MapComponent from '@/components/MapComponent';

export default function RegisterPage() {
    const [form, setForm] = useState({ lastName: '', firstName: '', grade: '', age: '', phone1: '', phone2: '', location: '' });
    const [submitted, setSubmitted] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState(locations[0]);

    const roadmap = form.grade ? getGradeRoadmap(form.grade) : null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (name === 'location') {
            const loc = locations.find(l => l.id === value);
            if (loc) setSelectedLocation(loc);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
                    <h2 className="section-title">Бүртгэл <span className="text-gradient">амжилттай!</span></h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)', marginTop: '1rem' }}>Таны бүртгэлийг хүлээн авлаа. Бид тантай удахгүй холбогдох болно.</p>
                    <p style={{ marginTop: '0.5rem', color: 'var(--color-text-secondary)' }}>📞 +976 90806161</p>
                </div>
            </section>
        );
    }

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="page-title">Бүртгүүлэх</h1>
                    <p className="page-subtitle">Хүүхдээ TEE-д бүртгүүлж, дижитал технологи сурах ертөнцөд хөл тавиулаарай</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="register-grid">
                        <form className="register-form" onSubmit={handleSubmit}>
                            <h3 className="form-section-title">Суралцах хүүхдийн мэдээлэл</h3>

                            <div className="form-group">
                                <label>Овог *</label>
                                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Овог" />
                            </div>

                            <div className="form-group">
                                <label>Нэр *</label>
                                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} required placeholder="Нэр" />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Анги *</label>
                                    <select name="grade" value={form.grade} onChange={handleChange} required>
                                        <option value="">Сонгох</option>
                                        {[3, 4, 5, 6, 7, 8, 9, 10].map(g => (
                                            <option key={g} value={g}>{g}-р анги</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Нас *</label>
                                    <input type="number" name="age" value={form.age} onChange={handleChange} required min="6" max="18" placeholder="Нас" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Салбар сонгох *</label>
                                <select name="location" value={form.location} onChange={handleChange} required>
                                    <option value="">Салбар сонгоно уу</option>
                                    {locations.map(l => (
                                        <option key={l.id} value={l.id}>{l.name}</option>
                                    ))}
                                </select>
                            </div>

                            <h3 className="form-section-title" style={{ marginTop: '2rem' }}>Эргээд холбогдох утас</h3>

                            <div className="form-group">
                                <label>Утас №1 *</label>
                                <input type="tel" name="phone1" value={form.phone1} onChange={handleChange} required placeholder="+976 ..." />
                            </div>

                            <div className="form-group">
                                <label>Утас №2</label>
                                <input type="tel" name="phone2" value={form.phone2} onChange={handleChange} placeholder="+976 ..." />
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '1rem' }}>
                                Бүртгүүлэх →
                            </button>
                        </form>

                        <div className="register-sidebar">
                            {/* Map */}
                            <div className="register-map-section">
                                <h3>📍 Салбарын байршил</h3>
                                <p style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>{selectedLocation.address}</p>
                                <MapComponent lat={selectedLocation.lat} lng={selectedLocation.lng} height="280px" />
                            </div>

                            {/* Grade Roadmap */}
                            {roadmap && (
                                <div className="register-roadmap">
                                    <h3>📚 Суралцах хөтөлбөр ({form.grade}-р анги)</h3>
                                    <p className="roadmap-group">Ангилал: {roadmap.group}</p>
                                    <div className="roadmap-grades">
                                        {roadmap.programs.map(p => (
                                            <div key={p.id} className="roadmap-grade-item">
                                                <span className="roadmap-grade-num">{p.grade}</span>
                                                <div>
                                                    <strong>{p.title}</strong>
                                                    <p>{p.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {parseInt(form.grade) > 5 && parseInt(form.grade) <= 9 && (
                                        <p className="roadmap-note">📌 {form.grade}-р ангийн сурагч {roadmap.startGrade}-р ангийн хөтөлбөрөөс эхлэн суралцана.</p>
                                    )}
                                    {parseInt(form.grade) >= 10 && (
                                        <p className="roadmap-note">📌 10+ ангийн сурагч 6-р ангийн хөтөлбөрөөс эхлэн суралцана.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
