import Link from 'next/link';
import { programs, teachers } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return programs.map(p => ({ id: p.id }));
}

export default async function ProgramDetail({ params }) {
    const { id } = await params;
    const program = programs.find(p => p.id === id);
    if (!program) notFound();

    const teacher = teachers.find(t => t.id === program.teacherId);

    return (
        <>
            <div className="page-header" style={{ paddingBottom: '40px' }}>
                <div className="container">
                    <div className="detail-breadcrumb">
                        <Link href="/">Нүүр</Link> / <Link href="/programs">Хөтөлбөр</Link> / <span style={{ color: 'var(--tee-yellow)' }}>{program.shortTitle}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', position: 'relative' }}>
                        <div className="program-card-grade" style={{ background: program.color, width: 56, height: 56, fontSize: '1.5rem' }}>{program.grade}</div>
                        <h1 style={{ textAlign: 'left' }}>{program.title}</h1>
                    </div>
                    <p>{program.description}</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="detail-grid">
                        <div className="detail-content">
                            <h2>Хөтөлбөрийн тухай</h2>
                            <p>{program.fullDescription}</p>

                            <h2>Суралцах зүйлс</h2>
                            <div className="skill-list">
                                {program.skills.map((skill, i) => (
                                    <div key={i} className="skill-item">
                                        <div className="skill-check">✓</div>
                                        <span style={{ color: 'var(--gray-700)', fontSize: '0.95rem' }}>{skill}</span>
                                    </div>
                                ))}
                            </div>

                            <h2>Ашиглах хэрэгслүүд</h2>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {program.tools.map((tool, i) => (
                                    <span key={i} style={{
                                        background: `${program.color}15`,
                                        color: program.color,
                                        padding: '8px 16px',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '0.85rem',
                                        fontWeight: 600
                                    }}>{tool}</span>
                                ))}
                            </div>

                            {teacher && (
                                <>
                                    <h2>Хариуцсан багш</h2>
                                    <div style={{
                                        display: 'flex',
                                        gap: '1rem',
                                        alignItems: 'center',
                                        background: 'var(--gray-50)',
                                        padding: '1.5rem',
                                        borderRadius: 'var(--radius-lg)'
                                    }}>
                                        <div className="teacher-avatar" style={{ background: program.color, width: 64, height: 64, fontSize: '1.5rem', flexShrink: 0 }}>
                                            {teacher.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{teacher.name}</h3>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>{teacher.role} • {teacher.years} жил</p>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', marginTop: '4px' }}>{teacher.bio}</p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="detail-sidebar">
                            <div className="detail-sidebar-card">
                                <h3>📋 Мэдээлэл</h3>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Анги</span>
                                    <span className="detail-info-value">{program.grade}-р анги</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Нас</span>
                                    <span className="detail-info-value">{program.ageRange}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Түвшин</span>
                                    <span className="detail-info-value">{program.level}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Хугацаа</span>
                                    <span className="detail-info-value">{program.duration}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Төлбөр</span>
                                    <span className="detail-info-value" style={{ color: 'var(--tee-green)' }}>Хөтөлбөрт багтсан</span>
                                </div>
                                <Link href="/contact" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                                    Бүртгүүлэх →
                                </Link>
                            </div>

                            <div className="detail-sidebar-card">
                                <h3>📞 Холбоо барих</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '0.5rem' }}>+976 90806161</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Ажлын цаг: 10:00 - 17:30</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Programs */}
            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Бусад <span className="text-gradient">хөтөлбөрүүд</span></h2>
                    <div className="grid-3">
                        {programs.filter(p => p.id !== program.id).slice(0, 3).map((prog) => (
                            <Link href={`/programs/${prog.id}`} key={prog.id}>
                                <div className="program-card">
                                    <div className="program-card-header">
                                        <div className="program-card-grade" style={{ background: prog.color }}>{prog.grade}</div>
                                        <h3 className="program-card-title">{prog.title}</h3>
                                        <p className="program-card-desc">{prog.description}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
