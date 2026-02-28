import Link from 'next/link';
import { siteInfo, stats, programs, paidCourses, testimonials, values, teachers, freeCourses, formatPrice } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      {/* === HERO === */}
      <section className="hero">
        <div className="hero-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
          <div className="shape shape-4" />
        </div>

        <div className="container-wide">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">🏆 Австралийн хөтөлбөр</div>
              <h1>
                {siteInfo.heroTitle.split(' ').slice(0, 2).join(' ')}{' '}
                <span className="highlight">{siteInfo.heroTitle.split(' ').slice(2).join(' ')}</span>
              </h1>
              <p className="hero-subtitle">
                Инженерчлэлийн хичээлийг анхлан суралцах үед нэг асуудалд хязгааргүй олон шийдэл байдаг
                бөгөөд шийдэл болгонд ашигтай болон дутагдалтай талууд байдгийг суралцана.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn btn-primary btn-lg">
                  Бүртгүүлэх →
                </Link>
                <Link href="/programs" className="btn btn-secondary btn-lg">
                  Хөтөлбөр үзэх
                </Link>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-3d-card">
                <div className="hero-3d-icon">🚀</div>
                <div className="hero-3d-title">Дижитал ирээдүйг бүтээ</div>
                <div className="hero-3d-desc">3-9 дүгээр ангийн сурагчдад зориулсан олон улсын стандартын хөтөлбөр</div>
                <div className="hero-3d-tags">
                  <span className="hero-3d-tag">Scratch</span>
                  <span className="hero-3d-tag">Python</span>
                  <span className="hero-3d-tag">Robotics</span>
                  <span className="hero-3d-tag">Web</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === STATS === */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-item animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stat-number">{stat.value}{stat.suffix}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === VALUES === */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Бидний <span className="text-gradient">Үнэт зүйлс</span></h2>
          <p className="section-subtitle">TEE нь ирээдүй хойч үеийнхнийг технологи давамгайлсан ертөнцөд манлайлах чадварыг сургана</p>
          <div className="grid-4">
            {values.map((val, i) => (
              <div key={i} className="card card-3d" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{val.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{val.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', lineHeight: 1.6 }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PROGRAMS PREVIEW === */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Үндсэн <span className="text-gradient">Хөтөлбөрүүд</span></h2>
          <p className="section-subtitle">3-9 дүгээр ангийн сурагчдад зориулсан Австралийн дижитал технологийн хөтөлбөр</p>
          <div className="grid-3" style={{ marginBottom: '2rem' }}>
            {programs.slice(0, 6).map((prog) => {
              const teacher = teachers.find(t => t.id === prog.teacherId);
              return (
                <Link href={`/programs/${prog.id}`} key={prog.id}>
                  <div className="program-card">
                    <div className="program-card-header">
                      <div className="program-card-grade" style={{ background: prog.color }}>{prog.grade}</div>
                      <h3 className="program-card-title">{prog.title}</h3>
                      <p className="program-card-desc">{prog.description}</p>
                    </div>
                    <div className="program-card-meta">
                      <span className="program-card-meta-item">📅 {prog.duration}</span>
                      <span className="program-card-meta-item">🎯 {prog.level}</span>
                      <span className="program-card-meta-item">👤 {prog.ageRange}</span>
                    </div>
                    {teacher && (
                      <div className="program-card-footer">
                        <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>
                          👨‍🏫 {teacher.name} • {teacher.role}
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center">
            <Link href="/programs" className="btn btn-outline">Бүх хөтөлбөр үзэх →</Link>
          </div>
        </div>
      </section>

      {/* === PAID COURSES === */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Төлбөртэй <span className="text-gradient">Сургалтууд</span></h2>
          <p className="section-subtitle">Амралтын зуслан болон богино хугацааны эрчимжүүлсэн сургалтууд</p>
          <div className="grid-3">
            {paidCourses.filter(c => c.featured).map((course) => (
              <Link href={`/courses/${course.id}`} key={course.id}>
                <div className="course-card">
                  <div className="course-card-banner" style={{ background: `linear-gradient(135deg, ${course.color}dd, ${course.color}88)` }}>
                    <span className="course-card-banner-icon">
                      {course.id.includes('scratch') ? '🎮' : course.id.includes('zero') ? '🐍' : '⚡'}
                    </span>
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
                    <button className="btn btn-green btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                      Дэлгэрэнгүй →
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-2">
            <Link href="/courses" className="btn btn-outline">Бүх сургалтууд →</Link>
          </div>
        </div>
      </section>

      {/* === FREE COURSES === */}
      <section className="section section-dark">
        <div className="container">
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Үнэгүй <span className="text-gradient">Онлайн хичээлүүд</span></h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>Хэн бүхэнд нээлттэй компьютер програмчлалын хичээлүүд</p>
          <div className="grid-3">
            {freeCourses.map((course) => (
              <div key={course.id} className="card" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem', color: 'white' }}>
                <span className="badge-free" style={{ marginBottom: '1rem', display: 'inline-block' }}>Үнэгүй</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{course.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: '1rem' }}>{course.description}</p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>📊 {course.level}</p>
                <a href={course.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  Хичээл үзэх →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === TEACHERS PREVIEW === */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Манай <span className="text-gradient">Багш нар</span></h2>
          <p className="section-subtitle">Мэргэжлийн инженерийн ангийн оюутнуудаас бүрдсэн чадварлаг багш нар</p>
          <div className="grid-4">
            {teachers.slice(0, 8).map((teacher) => {
              const colors = ['#58B47C', '#00A3E0', '#F26522', '#FEC42C', '#9B59B6', '#E74C3C', '#2C3E50', '#3498DB'];
              const colIdx = teachers.indexOf(teacher) % colors.length;
              return (
                <Link href={`/teachers#${teacher.id}`} key={teacher.id}>
                  <div className="teacher-card">
                    <div className="teacher-avatar" style={{ background: colors[colIdx] }}>
                      {teacher.name.charAt(0)}
                    </div>
                    <h3 className="teacher-name">{teacher.name}</h3>
                    <p className="teacher-role">{teacher.role}</p>
                    <span className="teacher-years">{teacher.years} жил</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-2">
            <Link href="/teachers" className="btn btn-outline">Бүх багш нар →</Link>
          </div>
        </div>
      </section>

      {/* === TESTIMONIALS === */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Бидний тухай <span className="text-gradient">Сэтгэгдлүүд</span></h2>
          <p className="section-subtitle">Эцэг эхчүүд болон сурагчдын санал</p>
          <div className="grid-4">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">{'⭐'.repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <p className="testimonial-author">{t.name}</p>
                <p className="testimonial-role">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA === */}
      <section className="section section-dark" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ color: 'var(--white)' }}>
            Хүүхдийнхээ <span className="text-gradient">ирээдүйг бүтээ</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
            2025-2026 оны элсэлт удахгүй хаагдах гэж байна. Одоо бүртгүүлээрэй!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary btn-lg">Бүртгүүлэх →</Link>
            <a href={`tel:${siteInfo.phone}`} className="btn btn-secondary btn-lg">📞 Залгах</a>
          </div>
        </div>
      </section>
    </>
  );
}
