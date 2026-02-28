'use client';
import { useState } from 'react';
import Link from 'next/link';
import { teachers, programs, paidCourses, articles, formatPrice } from '@/lib/data';

export default function AdminPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeSection, setActiveSection] = useState('dashboard');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'tee2025') {
            setIsLoggedIn(true);
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="admin-login">
                <div className="admin-login-card">
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <span style={{ fontSize: '3rem' }}>🔐</span>
                    </div>
                    <h1>Админ нэвтрэх</h1>
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label className="form-label">Нууц үг</label>
                            <input
                                type="password"
                                className="form-input"
                                placeholder="Нууц үгээ оруулна уу"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            Нэвтрэх →
                        </button>
                    </form>
                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--gray-400)', textAlign: 'center' }}>
                        Demo нууц үг: tee2025
                    </p>
                </div>
            </div>
        );
    }

    const sections = [
        { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
        { id: 'programs', label: '📚 Хөтөлбөр', icon: '📚' },
        { id: 'courses', label: '🎓 Сургалтууд', icon: '🎓' },
        { id: 'teachers', label: '👨‍🏫 Багш нар', icon: '👨‍🏫' },
        { id: 'articles', label: '📝 Нийтлэл', icon: '📝' },
        { id: 'applications', label: '📋 Хүсэлтүүд', icon: '📋' },
    ];

    const sampleApplications = [
        { id: 1, type: 'Сурагч бүртгэл', name: 'Б. Тэмүүлэн', email: 'parent@mail.com', phone: '99112233', date: '2026-02-28', status: 'Шинэ' },
        { id: 2, type: 'Ажилд орох', name: 'Д. Энхбаяр', email: 'enkhbayar@mail.com', phone: '88998899', date: '2026-02-27', status: 'Шинэ' },
        { id: 3, type: 'Мэдээлэл авах', name: 'С. Оюунбилэг', email: 'oyuunbileg@mail.com', phone: '77889900', date: '2026-02-26', status: 'Хариулсан' },
    ];

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <h2>TEE³ Админ</h2>
                <nav className="admin-nav">
                    {sections.map(s => (
                        <a
                            key={s.id}
                            href="#"
                            className={activeSection === s.id ? 'active' : ''}
                            onClick={(e) => { e.preventDefault(); setActiveSection(s.id); }}
                        >
                            <span>{s.icon}</span> {s.label.split(' ').slice(1).join(' ')}
                        </a>
                    ))}
                    <a href="/" style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                        ← Сайт руу буцах
                    </a>
                </nav>
            </aside>

            <main className="admin-main">
                {activeSection === 'dashboard' && (
                    <>
                        <div className="admin-header">
                            <h1>📊 Dashboard</h1>
                            <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Тавтай морил, Админ</span>
                        </div>
                        <div className="grid-4" style={{ marginBottom: '2rem' }}>
                            {[
                                { label: 'Хөтөлбөр', value: programs.length, color: 'var(--tee-green)', icon: '📚' },
                                { label: 'Сургалт', value: paidCourses.length, color: 'var(--tee-orange)', icon: '🎓' },
                                { label: 'Багш нар', value: teachers.length, color: 'var(--tee-blue)', icon: '👨‍🏫' },
                                { label: 'Нийтлэл', value: articles.length, color: 'var(--tee-yellow)', icon: '📝' },
                            ].map((item, i) => (
                                <div key={i} style={{
                                    background: 'var(--white)',
                                    borderRadius: 'var(--radius-lg)',
                                    padding: '1.5rem',
                                    border: '1px solid var(--gray-100)',
                                    borderLeft: `4px solid ${item.color}`
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '4px' }}>{item.label}</p>
                                            <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800 }}>{item.value}</p>
                                        </div>
                                        <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid var(--gray-100)' }}>
                            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>Сүүлийн хүсэлтүүд</h3>
                            <table className="admin-table">
                                <thead>
                                    <tr><th>Төрөл</th><th>Нэр</th><th>Огноо</th><th>Статус</th></tr>
                                </thead>
                                <tbody>
                                    {sampleApplications.map(app => (
                                        <tr key={app.id}>
                                            <td>{app.type}</td>
                                            <td>{app.name}</td>
                                            <td>{app.date}</td>
                                            <td>
                                                <span style={{
                                                    background: app.status === 'Шинэ' ? 'rgba(242,101,34,0.1)' : 'rgba(88,180,124,0.1)',
                                                    color: app.status === 'Шинэ' ? 'var(--tee-orange)' : 'var(--tee-green)',
                                                    padding: '4px 12px',
                                                    borderRadius: 'var(--radius-full)',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 600
                                                }}>
                                                    {app.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {activeSection === 'programs' && (
                    <>
                        <div className="admin-header">
                            <h1>📚 Хөтөлбөрүүд</h1>
                            <button className="btn btn-primary btn-sm">+ Шинэ хөтөлбөр</button>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Анги</th><th>Нэр</th><th>Түвшин</th><th>Нас</th><th>Багш</th><th>Үйлдэл</th></tr>
                            </thead>
                            <tbody>
                                {programs.map(p => {
                                    const t = teachers.find(te => te.id === p.teacherId);
                                    return (
                                        <tr key={p.id}>
                                            <td><span style={{ background: p.color, color: 'white', padding: '4px 10px', borderRadius: '8px', fontWeight: 700 }}>{p.grade}</span></td>
                                            <td>{p.title}</td>
                                            <td>{p.level}</td>
                                            <td>{p.ageRange}</td>
                                            <td>{t?.name || '-'}</td>
                                            <td>
                                                <button className="btn btn-sm btn-outline" style={{ marginRight: '0.5rem' }}>✏️</button>
                                                <button className="btn btn-sm btn-outline" style={{ color: 'var(--tee-orange)' }}>🗑</button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </>
                )}

                {activeSection === 'courses' && (
                    <>
                        <div className="admin-header">
                            <h1>🎓 Сургалтууд</h1>
                            <button className="btn btn-primary btn-sm">+ Шинэ сургалт</button>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Нэр</th><th>Төрөл</th><th>Үнэ</th><th>Хугацаа</th><th>Нас</th><th>Үйлдэл</th></tr>
                            </thead>
                            <tbody>
                                {paidCourses.map(c => (
                                    <tr key={c.id}>
                                        <td style={{ fontWeight: 600 }}>{c.title}</td>
                                        <td>{c.category}</td>
                                        <td style={{ fontWeight: 700, color: 'var(--tee-orange)' }}>₮{formatPrice(c.price)}</td>
                                        <td>{c.duration}</td>
                                        <td>{c.ageRange}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline" style={{ marginRight: '0.5rem' }}>✏️</button>
                                            <button className="btn btn-sm btn-outline" style={{ color: 'var(--tee-orange)' }}>🗑</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {activeSection === 'teachers' && (
                    <>
                        <div className="admin-header">
                            <h1>👨‍🏫 Багш нар</h1>
                            <button className="btn btn-primary btn-sm">+ Шинэ багш</button>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Нэр</th><th>Үүрэг</th><th>Туршлага</th><th>Ангиуд</th><th>Үйлдэл</th></tr>
                            </thead>
                            <tbody>
                                {teachers.map(t => (
                                    <tr key={t.id}>
                                        <td style={{ fontWeight: 600 }}>{t.name}</td>
                                        <td>{t.role}</td>
                                        <td>{t.years} жил</td>
                                        <td>{t.classes.length > 0 ? t.classes.map(c => `${c}-р`).join(', ') : '-'}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline" style={{ marginRight: '0.5rem' }}>✏️</button>
                                            <button className="btn btn-sm btn-outline" style={{ color: 'var(--tee-orange)' }}>🗑</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {activeSection === 'articles' && (
                    <>
                        <div className="admin-header">
                            <h1>📝 Нийтлэлүүд</h1>
                            <button className="btn btn-primary btn-sm">+ Шинэ нийтлэл</button>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Гарчиг</th><th>Зохиолч</th><th>Ангилал</th><th>Огноо</th><th>Үйлдэл</th></tr>
                            </thead>
                            <tbody>
                                {articles.map(a => (
                                    <tr key={a.id}>
                                        <td style={{ fontWeight: 600 }}>{a.title}</td>
                                        <td>{a.author}</td>
                                        <td><span className="article-card-category">{a.category}</span></td>
                                        <td>{a.publishedAt}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline" style={{ marginRight: '0.5rem' }}>✏️</button>
                                            <button className="btn btn-sm btn-outline" style={{ color: 'var(--tee-orange)' }}>🗑</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {activeSection === 'applications' && (
                    <>
                        <div className="admin-header">
                            <h1>📋 Хүсэлтүүд</h1>
                            <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>{sampleApplications.length} хүсэлт</span>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Төрөл</th><th>Нэр</th><th>И-мэйл</th><th>Утас</th><th>Огноо</th><th>Статус</th><th>Үйлдэл</th></tr>
                            </thead>
                            <tbody>
                                {sampleApplications.map(app => (
                                    <tr key={app.id}>
                                        <td>{app.type}</td>
                                        <td style={{ fontWeight: 600 }}>{app.name}</td>
                                        <td>{app.email}</td>
                                        <td>{app.phone}</td>
                                        <td>{app.date}</td>
                                        <td>
                                            <span style={{
                                                background: app.status === 'Шинэ' ? 'rgba(242,101,34,0.1)' : 'rgba(88,180,124,0.1)',
                                                color: app.status === 'Шинэ' ? 'var(--tee-orange)' : 'var(--tee-green)',
                                                padding: '4px 12px',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: '0.8rem',
                                                fontWeight: 600
                                            }}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-outline">👁</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}
            </main>
        </div>
    );
}
