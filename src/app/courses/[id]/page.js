import Link from 'next/link';
import { paidCourses, getCourseById, getTeacherById, formatPrice } from '@/lib/data';

export async function generateStaticParams() {
    return paidCourses.map(c => ({ id: c.id }));
}

export default async function CourseDetail({ params }) {
    const { id } = await params;
    const course = getCourseById(id);
    if (!course) return <div className="container section"><h1>Сургалт олдсонгүй</h1></div>;

    const teacher = getTeacherById(course.teacherId);
    const otherCourses = paidCourses.filter(c => c.id !== id).slice(0, 3);

    return (
        <>
            <section className="section" style={{ paddingTop: '120px' }}>
                <div className="container">
                    <Link href="/courses" className="btn btn-outline btn-sm" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>← Буцах</Link>

                    <div className="course-detail-grid">
                        <div className="course-detail-main">
                            {/* Хөтөлбөрийн тухай */}
                            <h1>{course.title}</h1>
                            <div className="course-badge-lg">{course.type === 'camp' ? '🏕 Зуслан' : '📚 Богино сургалт'}</div>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', margin: '1.5rem 0' }}>{course.description}</p>

                            {/* YouTube placeholder */}
                            <div className="video-placeholder">
                                <div className="video-inner">
                                    <span style={{ fontSize: '3rem' }}>▶️</span>
                                    <p>Видео танилцуулга</p>
                                </div>
                            </div>

                            {/* Суралцах зүйлс */}
                            {course.whatYouLearn && (
                                <div className="course-section">
                                    <h2>📚 Суралцах зүйлс</h2>
                                    <ul className="learn-list">
                                        {course.whatYouLearn.map((item, i) => (
                                            <li key={i}>✅ {item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Ашиглах хэрэгслүүд */}
                            {course.tools && (
                                <div className="course-section">
                                    <h2>🛠 Ашиглах хэрэгслүүд</h2>
                                    <div className="tools-grid">
                                        {course.tools.map((t, i) => (
                                            <span key={i} className="tool-tag">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Хариуцсан багш */}
                            {teacher && (
                                <div className="course-section">
                                    <h2>👨‍🏫 Хариуцсан багш</h2>
                                    <div className="teacher-detail-card">
                                        <div className="teacher-avatar-lg" style={{ background: 'linear-gradient(135deg, #FEC42C, #F26522)' }}>
                                            {teacher.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3>{teacher.name}</h3>
                                            <p className="teacher-title">{teacher.title}</p>
                                            <p>{teacher.bio}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="course-detail-sidebar">
                            <div className="course-info-card">
                                <h3>Сургалтын мэдээлэл</h3>
                                <div className="info-row"><span>💰 Үнэ</span><strong>₮{formatPrice(course.price)}</strong></div>
                                <div className="info-row"><span>⏱ Хугацаа</span><strong>{course.duration}</strong></div>
                                <div className="info-row"><span>👤 Нас</span><strong>{course.ageRange}</strong></div>
                                <div className="info-row"><span>📊 Түвшин</span><strong>{course.level || 'Бүх түвшин'}</strong></div>
                                <div className="info-row"><span>📅 Эхлэх</span><strong>{course.schedule || 'Удахгүй'}</strong></div>
                                <div className="info-row"><span>📞 Утас</span><strong>+976 90806161</strong></div>
                                <Link href="/register" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Бүртгүүлэх</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Бусад сургалтууд */}
            {otherCourses.length > 0 && (
                <section className="section section-alt">
                    <div className="container">
                        <h2 className="section-title">Бусад <span className="text-gradient">сургалтууд</span></h2>
                        <div className="grid-3">
                            {otherCourses.map(c => (
                                <Link href={`/courses/${c.id}`} key={c.id} className="card-link">
                                    <div className="course-card">
                                        <div className="course-badge">{c.type === 'camp' ? '🏕 Зуслан' : '📚 Сургалт'}</div>
                                        <h3>{c.title}</h3>
                                        <p>{c.description}</p>
                                        <div className="course-price">₮{c.price.toLocaleString()}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
