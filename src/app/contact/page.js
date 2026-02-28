'use client';
import { useState } from 'react';
import { siteInfo } from '@/lib/data';

export default function ContactPage() {
    const [activeTab, setActiveTab] = useState('student');
    const [submitted, setSubmitted] = useState(false);

    const tabs = [
        { id: 'student', label: '🎓 Хүүхэд бүртгүүлэх', icon: '🎓' },
        { id: 'job', label: '💼 Ажилд орох', icon: '💼' },
        { id: 'other', label: '📋 Судалгаа / Бусад', icon: '📋' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <>
            <div className="page-header">
                <h1>Холбоо барих</h1>
                <p>Бүртгэл, ажлын хүсэлт, санал хүсэлт</p>
            </div>

            <section className="section">
                <div className="container">
                    <div className="grid-2" style={{ gap: '4rem' }}>
                        {/* Forms */}
                        <div>
                            <div className="tabs" style={{ justifyContent: 'flex-start' }}>
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                                        onClick={() => { setActiveTab(tab.id); setSubmitted(false); }}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {submitted ? (
                                <div style={{
                                    background: 'rgba(88, 180, 124, 0.1)',
                                    border: '1px solid var(--tee-green)',
                                    borderRadius: 'var(--radius-lg)',
                                    padding: '2rem',
                                    textAlign: 'center'
                                }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                                    <h3 style={{ marginBottom: '0.5rem' }}>Амжилттай!</h3>
                                    <p style={{ color: 'var(--gray-500)' }}>Таны хүсэлт амжилттай илгээгдлээ. Бид тантай удахгүй холбогдох болно.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    {activeTab === 'student' && (
                                        <>
                                            <div className="form-group">
                                                <label className="form-label">Сурагчийн нэр *</label>
                                                <input type="text" className="form-input" placeholder="Сурагчийн овог, нэр" required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Эцэг/эхийн нэр *</label>
                                                <input type="text" className="form-input" placeholder="Эцэг/эхийн нэр" required />
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group">
                                                    <label className="form-label">Утас *</label>
                                                    <input type="tel" className="form-input" placeholder="+976 ..." required />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">И-мэйл</label>
                                                    <input type="email" className="form-input" placeholder="email@example.com" />
                                                </div>
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group">
                                                    <label className="form-label">Анги *</label>
                                                    <select className="form-input form-select" required>
                                                        <option value="">Сонгох</option>
                                                        {[3, 4, 5, 6, 7, 8, 9].map(g => (
                                                            <option key={g} value={g}>{g}-р анги</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Сурагчийн нас</label>
                                                    <input type="number" className="form-input" placeholder="Нас" min="6" max="18" />
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Нэмэлт мэдээлэл</label>
                                                <textarea className="form-input form-textarea" placeholder="Нэмэлт мэдээлэл, асуулт..." />
                                            </div>
                                        </>
                                    )}

                                    {activeTab === 'job' && (
                                        <>
                                            <div className="form-group">
                                                <label className="form-label">Нэр *</label>
                                                <input type="text" className="form-input" placeholder="Таны овог, нэр" required />
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group">
                                                    <label className="form-label">Утас *</label>
                                                    <input type="tel" className="form-input" placeholder="+976 ..." required />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">И-мэйл *</label>
                                                    <input type="email" className="form-input" placeholder="email@example.com" required />
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Албан тушаал *</label>
                                                <select className="form-input form-select" required>
                                                    <option value="">Сонгох</option>
                                                    <option value="engineer">Инженер багш</option>
                                                    <option value="lead">Удирдагч багш</option>
                                                    <option value="admin">Захиргаа</option>
                                                    <option value="other">Бусад</option>
                                                </select>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Мэргэжил / Чадварууд *</label>
                                                <input type="text" className="form-input" placeholder="Python, JavaScript, Robotics ..." required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Туршлага / Товч танилцуулга *</label>
                                                <textarea className="form-input form-textarea" placeholder="Ажлын туршлага, боловсрол, яагаад TEE-д ажиллахыг хүсч байгаа вэ..." required />
                                            </div>
                                        </>
                                    )}

                                    {activeTab === 'other' && (
                                        <>
                                            <div className="form-group">
                                                <label className="form-label">Нэр *</label>
                                                <input type="text" className="form-input" placeholder="Таны нэр" required />
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group">
                                                    <label className="form-label">Утас</label>
                                                    <input type="tel" className="form-input" placeholder="+976 ..." />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">И-мэйл *</label>
                                                    <input type="email" className="form-input" placeholder="email@example.com" required />
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Сэдэв *</label>
                                                <select className="form-input form-select" required>
                                                    <option value="">Сонгох</option>
                                                    <option value="inquiry">Мэдээлэл авах</option>
                                                    <option value="feedback">Санал хүсэлт</option>
                                                    <option value="partnership">Хамтран ажиллах</option>
                                                    <option value="survey">Судалгаа</option>
                                                    <option value="other">Бусад</option>
                                                </select>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Мессеж *</label>
                                                <textarea className="form-input form-textarea" placeholder="Таны мессеж..." required />
                                            </div>
                                        </>
                                    )}

                                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                                        Илгээх →
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="detail-sidebar-card" style={{ marginBottom: '1.5rem' }}>
                                <h3>📍 Хаяг</h3>
                                <p style={{ fontSize: '0.95rem', color: 'var(--gray-600)', lineHeight: 1.7 }}>
                                    {siteInfo.address}
                                </p>
                            </div>

                            <div className="detail-sidebar-card" style={{ marginBottom: '1.5rem' }}>
                                <h3>📞 Утас</h3>
                                <a href={`tel:${siteInfo.phone}`} style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--tee-blue)' }}>
                                    {siteInfo.phone}
                                </a>
                            </div>

                            <div className="detail-sidebar-card" style={{ marginBottom: '1.5rem' }}>
                                <h3>✉️ И-мэйл</h3>
                                <a href={`mailto:${siteInfo.email}`} style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--tee-blue)' }}>
                                    {siteInfo.email}
                                </a>
                            </div>

                            <div className="detail-sidebar-card" style={{ marginBottom: '1.5rem' }}>
                                <h3>🕐 Ажлын цаг</h3>
                                <p style={{ fontSize: '0.95rem', color: 'var(--gray-600)' }}>{siteInfo.hours}</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--gray-400)', marginTop: '4px' }}>Даваа - Баасан</p>
                            </div>

                            <div style={{
                                background: 'var(--gradient-hero)',
                                borderRadius: 'var(--radius-lg)',
                                padding: '2rem',
                                color: 'white',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺</div>
                                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem' }}>Биднийг зочлоорой</h3>
                                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                                    Gem Castle 15 давхар, СУИС-ийн урд
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
