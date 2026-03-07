'use client';
import { testimonials } from '@/lib/data';

export default function TestimonialSlider() {
    // Double the items for seamless infinite scroll
    const items = [...testimonials, ...testimonials];

    return (
        <section className="section section-alt">
            <div className="container">
                <h2 className="section-title">Бидний тухай <span className="text-gradient">Сэтгэгдлүүд</span></h2>
                <p className="section-subtitle">Эцэг эхчүүд болон сурагчдын санал</p>
            </div>
            <div className="testimonial-slider-wrapper">
                <div className="testimonial-slider-track">
                    {items.map((t, i) => (
                        <div key={i} className="testimonial-slide-card">
                            <div className="testimonial-slide-avatar" style={{ background: t.avatarColor || '#58B47C' }}>
                                {t.name.charAt(0)}
                            </div>
                            <div className="testimonial-stars">{'⭐'.repeat(t.rating)}</div>
                            <p className="testimonial-text">&quot;{t.text}&quot;</p>
                            <p className="testimonial-author">{t.name}</p>
                            <p className="testimonial-role">{t.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
