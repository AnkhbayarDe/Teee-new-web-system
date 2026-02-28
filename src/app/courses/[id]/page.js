import Link from 'next/link';
import { paidCourses, teachers, formatPrice } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return paidCourses.map(c => ({ id: c.id }));
}

export default async function CourseDetail({ params }) {
    const { id } = await params;
    const course = paidCourses.find(c => c.id === id);
    if (!course) notFound();

    const teacher = teachers.find(t => t.id === course.teacherId);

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
            <div className="page-header" style={{ paddingBottom: '40px' }}>
                <div className="container">
                    <div className="detail-breadcrumb">
                        <Link href="/">Нүүр</Link> / <Link href="/courses">Сургалтууд</Link> / <span style={{ color: 'var(--tee-yellow)' }}>{course.title}</span>
                    </div>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{courseIcons[course.id] || '📚'}</div>
                    <h1>{course.title}</h1>
                    <p>{course.subtitle}</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="detail-grid">
                        <div className="detail-content">
                            <h2>Сургалтын тухай</h2>
                            <p>{course.description}</p>

                            <h2>Юу суралцах вэ?</h2>
                            <div className="skill-list">
                                {course.whatYouLearn.map((item, i) => (
                                    <div key={i} className="skill-item">
                                        <div className="skill-check">✓</div>
                                        <span style={{ color: 'var(--gray-700)', fontSize: '0.95rem' }}>{item}</span>
                                    </div>
                                ))}
                            </div>

                            {teacher && (
                                <>
                                    <h2>Сургалтын багш</h2>
                                    <div style={{
                                        display: 'flex',
                                        gap: '1.5rem',
                                        alignItems: 'center',
                                        background: 'var(--gray-50)',
                                        padding: '1.5rem',
                                        borderRadius: 'var(--radius-lg)'
                                    }}>
                                        <div className="teacher-avatar" style={{
                                            background: course.color,
                                            width: 80,
                                            height: 80,
                                            fontSize: '2rem',
                                            flexShrink: 0
                                        }}>
                                            {teacher.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '4px' }}>{teacher.name}</h3>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '8px' }}>{teacher.role} • {teacher.years} жилийн туршлага</p>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: 1.6 }}>{teacher.bio}</p>
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                                                {teacher.skills.map((skill, i) => (
                                                    <span key={i} className="teacher-skill">{skill}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            <h2>Сургалтын зорилго</h2>
                            <p>
                                Энэ сургалт нь {course.ageRange} насны хүүхдүүдэд зориулагдсан бөгөөд {course.level.toLowerCase()}
                                түвшинд програмчлал, инженерчлэлийн суурь мэдлэгийг олгоход чиглэгдсэн.
                                Сурагчид {course.duration}-ийн турш эрчимтэй суралцаж, бодит төсөл хэрэгжүүлнэ.
                            </p>
                        </div>

                        <div className="detail-sidebar">
                            <div className="detail-sidebar-card">
                                <div style={{
                                    textAlign: 'center',
                                    padding: '1rem 0',
                                    marginBottom: '1rem',
                                    borderBottom: '1px solid var(--gray-100)'
                                }}>
                                    <span className="price-tag" style={{ fontSize: '2rem' }}>
                                        <span className="currency">{course.currency}</span>{formatPrice(course.price)}
                                    </span>
                                </div>

                                <div className="detail-info-row">
                                    <span className="detail-info-label">Ангилал</span>
                                    <span className="detail-info-value">{course.category}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Нас</span>
                                    <span className="detail-info-value">{course.ageRange}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Түвшин</span>
                                    <span className="detail-info-value">{course.level}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Хугацаа</span>
                                    <span className="detail-info-value">{course.duration}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Байршил</span>
                                    <span className="detail-info-value">{course.location}</span>
                                </div>
                                <div className="detail-info-row">
                                    <span className="detail-info-label">Хуваарь</span>
                                    <span className="detail-info-value">{course.schedule}</span>
                                </div>

                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                                    Бүртгүүлэх →
                                </Link>
                                <button
                                    className="btn btn-outline btn-sm"
                                    style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                                    onClick={() => { }}
                                >
                                    💳 QPAY-аар төлөх
                                </button>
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

            {/* Other courses */}
            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Бусад <span className="text-gradient">сургалтууд</span></h2>
                    <div className="grid-3">
                        {paidCourses.filter(c => c.id !== course.id).slice(0, 3).map((c) => (
                            <Link href={`/courses/${c.id}`} key={c.id}>
                                <div className="course-card">
                                    <div className="course-card-banner" style={{ background: `linear-gradient(135deg, ${c.color}dd, ${c.color}88)` }}>
                                        <span className="course-card-banner-icon">{courseIcons[c.id] || '📚'}</span>
                                        <span className="course-card-badge">{c.category}</span>
                                        <span className="course-card-price">{c.currency}{formatPrice(c.price)}</span>
                                    </div>
                                    <div className="course-card-body">
                                        <h3 className="course-card-title">{c.title}</h3>
                                        <p className="course-card-subtitle">{c.subtitle}</p>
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
