'use client';
import Link from 'next/link';
import { siteInfo, stats, programs, paidCourses, freeCourses, teachers } from '@/lib/data';
import LogoAnimation from '@/components/LogoAnimation';
import TestimonialSlider from '@/components/TestimonialSlider';
import AchievementSection from '@/components/AchievementSection';

export default function Home() {
  return (
    <>
      {/* Hero + Logo Animation */}
      <section className="hero">
        <div className="hero-shapes">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">🏆 Австралийн хөтөлбөр</div>
            <h1>
              Дижитал технологийн{' '}
              <span className="highlight">боловсрол</span>
            </h1>
            <p className="hero-desc">{siteInfo.description}</p>
            <div className="hero-btns">
              <Link href="/register" className="btn btn-primary">Бүртгүүлэх</Link>
              <Link href="/programs" className="btn btn-outline">Хөтөлбөр үзэх</Link>
            </div>
          </div>
          <div className="hero-visual">
            <LogoAnimation />
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-row">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-icon">{s.icon}</span>
                <span className="stat-number">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Үндсэн <span className="text-gradient">Хөтөлбөрүүд</span></h2>
          <p className="section-subtitle">3-9 дүгээр ангийн сурагчдад зориулсан</p>
          <div className="grid-3">
            {programs.slice(0, 3).map(prog => (
              <Link href={`/programs/${prog.id}`} key={prog.id} className="card-link">
                <div className="program-card">
                  <div className="program-grade">{prog.grade}-р анги</div>
                  <h3>{prog.title}</h3>
                  <p>{prog.description}</p>
                  <div className="program-meta">
                    <span>⏱ {prog.duration}</span>
                    <span>📊 {prog.level}</span>
                    <span>👤 {prog.ageRange}</span>
                  </div>
                  <span className="card-detail-link">дэлгэрэнгүй...</span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/programs" className="btn btn-outline">Бүх хөтөлбөр →</Link>
          </div>
        </div>
      </section>

      {/* Paid Courses */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Төлбөртэй <span className="text-gradient">Сургалтууд</span></h2>
          <p className="section-subtitle">Амралтын зуслан болон богино сургалтууд</p>
          <div className="grid-3">
            {paidCourses.slice(0, 3).map(c => (
              <Link href={`/courses/${c.id}`} key={c.id} className="card-link">
                <div className="course-card">
                  <div className="course-badge">{c.type === 'camp' ? '🏕 Зуслан' : '📚 Сургалт'}</div>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                  <div className="course-price">₮{c.price.toLocaleString()}</div>
                  <span className="card-detail-link">дэлгэрэнгүй...</span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/courses" className="btn btn-outline">Бүх сургалтууд →</Link>
          </div>
        </div>
      </section>

      {/* Free Courses */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Үнэгүй <span className="text-gradient">Хичээлүүд</span></h2>
          <div className="grid-3">
            {freeCourses.map(c => (
              <div key={c.id} className="course-card free-course-card">
                <div className="course-badge free">🎓 Үнэгүй</div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <a href={c.link} target="_blank" className="btn btn-outline btn-sm" rel="noreferrer">Үзэх →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Preview */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Манай <span className="text-gradient">Багш нар</span></h2>
          <div className="grid-3">
            {teachers.slice(0, 3).map(t => (
              <div key={t.id} className="teacher-card">
                <div className="teacher-avatar" style={{ background: `linear-gradient(135deg, #FEC42C, #F26522)` }}>
                  {t.name.charAt(0)}
                </div>
                <h3>{t.name}</h3>
                <p className="teacher-title">{t.title}</p>
                <p>{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Achievements */}
      <AchievementSection />

      {/* Testimonials */}
      <TestimonialSlider />

      {/* CTA */}
      <section className="section cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Хүүхдийнхээ <span className="text-gradient">ирээдүйг</span> өнөөдөр эхлүүлээрэй</h2>
          <p className="section-subtitle">TEE-д бүртгүүлж, дижитал технологийн ертөнцөд алхам хийгээрэй</p>
          <Link href="/register" className="btn btn-primary btn-lg">Одоо бүртгүүлэх →</Link>
        </div>
      </section>
    </>
  );
}
