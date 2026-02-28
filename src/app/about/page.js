import Link from 'next/link';
import { siteInfo, values } from '@/lib/data';

export default function AboutPage() {
    const timeline = [
        { year: '2015', title: 'TEE байгуулагдсан', desc: 'The Essential Engineering Education Монголд үүсгэн байгуулагдсан.' },
        { year: '2017', title: 'Австралийн хөтөлбөр', desc: 'Австралийн дижитал технологийн хөтөлбөрийг нэвтрүүлсэн.' },
        { year: '2019', title: 'Зусланы хөтөлбөр', desc: 'Scratch Pixels, Zero 2 Hero, Electrikid зусланы хөтөлбөрүүд эхэлсэн.' },
        { year: '2021', title: 'Онлайн сургалт', desc: 'Үнэгүй онлайн хичээлүүдийг хүн бүхэнд нээлттэй болгосон.' },
        { year: '2023', title: '1000+ сурагч', desc: '1000 гаруй сурагч суралцсан, 30+ багш ажилладаг болсон.' },
        { year: '2025', title: 'Шинэ кампус', desc: 'Gem Castle 15 давхарт шинэ сургалтын кампус нээгдсэн.' },
    ];

    const trainingTypes = [
        { icon: '🏕', title: 'Сурагчдын амралтын хөтөлбрүүд', desc: 'Программчлалын үндсээс эхлэн видео тоглоом хөгжүүлэлт, вэб дизайн, робот болон цахилгаан тоног төхөөрөмжийн прототип хүртэл эрчимжүүлсэн сургалтууд.' },
        { icon: '📅', title: 'Амралтын өдрийн хөтөлбрүүд', desc: 'Бодит амьдрал дээрхи асуудлуудыг инженерчлэн шийдэх мөн прототип, видео тоглоом, гар утасны аппликэйшн хийх зэргийг сурна.' },
        { icon: '🖥', title: 'Онлайн хичээлүүд', desc: 'Хэн бүхэнд нээлттэй үнэ төлбөргүй компьютер програмчлал, вэб дизайн, компьютер хэрэглээний хичээлүүд.' },
        { icon: '📆', title: 'Өдөр тутмын хөтөлбрүүд', desc: 'Хичээлийн өмнө болон дараа код бичих, вэб хөгжүүлэх, видео тоглоом хийх, электроник төхөөрөмж хийх сургалтууд.' },
    ];

    return (
        <>
            <div className="page-header">
                <h1>Бидний тухай</h1>
                <p>Боловсролыг инженерчлэв — The Essential Engineering Education</p>
            </div>

            {/* Vision */}
            <section className="section">
                <div className="container">
                    <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
                        <div>
                            <h2 className="section-title" style={{ textAlign: 'left' }}>
                                Алсын <span className="text-gradient">хараа</span>
                            </h2>
                            <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                                Те³ нь Монголын ирээдүй хойч үеийнхнийг технологи давамгайлсан орчин үеийн ертөнцөд хөл тавих,
                                манлайлах болон амжилтанд хүрэхэд зайлшгүй хэрэгцээт үндсэн чадварыг сургах.
                            </p>
                            <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, fontSize: '1.05rem' }}>
                                Мөн үргэлж шинэчлэгдэж буй технологийн салбарын нэн сүүлийн үеийн боловсролыг үргэлж олгоход оршино.
                            </p>
                        </div>
                        <div style={{
                            background: 'var(--gradient-hero)',
                            borderRadius: 'var(--radius-xl)',
                            padding: '3rem',
                            color: 'white',
                            textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎯</div>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                                TEE³
                            </h3>
                            <p style={{ color: 'rgba(255,255,255,0.7)' }}>{siteInfo.tagline}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Description */}
            <section className="section section-alt">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h2 className="section-title">Инженерчлэлийн <span className="text-gradient">хичээл</span></h2>
                    <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, textAlign: 'center', fontSize: '1.05rem' }}>
                        Инженерчлэлийн хичээлийг анхлан суралцах үед нэг асуудалд хязгааргүй олон шийдэл байдаг бөгөөд
                        шийдэл болгонд ашигтай болон дутагдалтай талууд байдгийг суралцана. Энэ нь хүүхдийн хайрцагнаас
                        гадуур сэтгэх, том комплекс асуудалд логик болон дүн шинжилгээ хийж шийдэл олоход суралцуулж
                        улмаар өөртөө итгэх итгэлийг нэмэгдүүлдэг.
                    </p>
                </div>
            </section>

            {/* Values */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">Үнэт <span className="text-gradient">зүйлс</span></h2>
                    <div className="grid-4">
                        {values.map((val, i) => (
                            <div key={i} className="card card-3d" style={{ padding: '2rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{val.icon}</div>
                                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>{val.title}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', lineHeight: 1.6 }}>{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Бидний <span className="text-gradient">түүх</span></h2>
                    <div className="roadmap">
                        <div className="roadmap-line" />
                        {timeline.map((item, i) => (
                            <div key={i} className="roadmap-item">
                                <div className="roadmap-content">
                                    <span style={{ color: 'var(--tee-orange)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem' }}>{item.year}</span>
                                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, margin: '0.5rem 0 0.25rem' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>{item.desc}</p>
                                </div>
                                <div className="roadmap-dot" style={{ background: ['#58B47C', '#00A3E0', '#F26522', '#FEC42C', '#9B59B6', '#E74C3C'][i] }} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Training Types */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">Бидний зохион байгуулдаг <span className="text-gradient">сургалтууд</span></h2>
                    <p className="section-subtitle">Хүүхдийн сэтгэхүйд тохирсон дэвшилтэт технологи дээр суурилсан хөтөлбрүүд</p>
                    <div className="grid-2">
                        {trainingTypes.map((t, i) => (
                            <div key={i} className="card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>{t.icon}</div>
                                <div>
                                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem' }}>{t.title}</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', lineHeight: 1.7 }}>{t.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="section section-dark" style={{ textAlign: 'center' }}>
                <div className="container">
                    <h2 className="section-title" style={{ color: 'var(--white)' }}>Танд <span className="text-gradient">асуулт</span> байна уу?</h2>
                    <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>Бид таны асуултад хариулахдаа үргэлж таатай байх болно</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/contact" className="btn btn-primary btn-lg">Холбоо барих →</Link>
                        <a href={`tel:${siteInfo.phone}`} className="btn btn-secondary btn-lg">📞 {siteInfo.phone}</a>
                    </div>
                </div>
            </section>
        </>
    );
}
