import Link from 'next/link';
import { programs, teachers } from '@/lib/data';

export default function RoadmapPage() {
    return (
        <>
            <div className="page-header">
                <h1>Суралцах замнал</h1>
                <p>3 дугаар ангиас 9 дүгээр анги хүртэлх дижитал технологийн хөтөлбөрийн замнал</p>
            </div>

            <section className="section">
                <div className="container">
                    <div className="roadmap">
                        <div className="roadmap-line" />
                        {programs.map((prog, i) => {
                            const teacher = teachers.find(t => t.id === prog.teacherId);
                            return (
                                <div key={prog.id} className="roadmap-item">
                                    <div className="roadmap-content">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                            <div className="program-card-grade" style={{ background: prog.color, width: 40, height: 40, fontSize: '1rem' }}>
                                                {prog.grade}
                                            </div>
                                            <div>
                                                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>{prog.title}</h3>
                                                <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>{prog.level} • {prog.ageRange}</p>
                                            </div>
                                        </div>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                                            {prog.description}
                                        </p>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                                            {prog.tools.map((tool, j) => (
                                                <span key={j} style={{
                                                    background: `${prog.color}15`,
                                                    color: prog.color,
                                                    padding: '4px 10px',
                                                    borderRadius: 'var(--radius-full)',
                                                    fontSize: '0.75rem',
                                                    fontWeight: 600
                                                }}>
                                                    {tool}
                                                </span>
                                            ))}
                                        </div>
                                        {teacher && (
                                            <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>👨‍🏫 {teacher.name}</p>
                                        )}
                                        <Link
                                            href={`/programs/${prog.id}`}
                                            style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.85rem', color: prog.color, fontWeight: 700 }}
                                        >
                                            Дэлгэрэнгүй →
                                        </Link>
                                    </div>
                                    <div className="roadmap-dot" style={{ background: prog.color }} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Skills progression */}
            <section className="section section-alt">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className="section-title">Чадварын <span className="text-gradient">ахиц</span></h2>
                    <p className="section-subtitle">3 дугаар ангиас эхлэн чадваруудын шатлал</p>
                    <div className="grid-3" style={{ textAlign: 'left' }}>
                        <div className="card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--tee-green)', marginBottom: '1rem' }}>🟢 Бага анги (3-5)</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {['Computational Thinking', 'Визуал программчлал (Scratch)', 'Дижитал системийг ойлгох', 'Алгоритмчлалын суурь', 'Бүтээлч сэтгэлгээ'].map((s, i) => (
                                    <li key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                                        ✅ {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--tee-orange)', marginBottom: '1rem' }}>🟠 Дунд анги (6-7)</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {['Кибер аюулгүй байдал', 'Электроник, Arduino', 'Гар утасны апп хөгжүүлэлт', 'UX/UI дизайн', 'Python програмчлал'].map((s, i) => (
                                    <li key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                                        ✅ {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--tee-blue)', marginBottom: '1rem' }}>🔵 Ахлах анги (8-9)</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {['Вэб хөгжүүлэлт (JS, CSS)', 'Видео тоглоом хөгжүүлэлт', 'Роботик, IoT', 'Софтвэйр инженерчлэл', '3D загварчлал'].map((s, i) => (
                                    <li key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                                        ✅ {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section section-dark" style={{ textAlign: 'center' }}>
                <div className="container">
                    <h2 className="section-title" style={{ color: 'var(--white)' }}>Замналаа <span className="text-gradient">эхлүүлээрэй</span></h2>
                    <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>Хүүхдийнхээ дижитал ирээдүйг өнөөдрөөс бүтээж эхлээрэй</p>
                    <Link href="/contact" className="btn btn-primary btn-lg">Бүртгүүлэх →</Link>
                </div>
            </section>
        </>
    );
}
