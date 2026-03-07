import Link from 'next/link';
import { articles, getArticleBySlug } from '@/lib/data';

const categoryColors = {
    'Програмчлал': '#3498DB', 'Роботик': '#E74C3C', 'Кибер аюулгүй байдал': '#2C3E50',
    'AI': '#9B59B6', 'Робот': '#F26522', 'Тоглоом хөгжүүлэлт': '#58B47C'
};

const categoryImages = {
    'Програмчлал': '/images/python.png',
    'Роботик': '/images/robotics.png',
    'Робот': '/images/robotics.png',
    'Кибер аюулгүй байдал': '/images/cyber-security.png',
    'AI': '/images/ai.png',
    'Тоглоом хөгжүүлэлт': '/images/scratch.png',
};

export async function generateStaticParams() {
    return articles.map(a => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);
    if (!article) return <div className="container section"><h1>Нийтлэл олдсонгүй</h1></div>;

    const related = articles.filter(a => a.slug !== slug && a.category === article.category).slice(0, 3);

    return (
        <>
            <section className="section" style={{ paddingTop: '120px' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    {/* Breadcrumb */}
                    <nav className="breadcrumb" style={{ marginBottom: '2rem' }}>
                        <Link href="/">Нүүр</Link>
                        <span>/</span>
                        <Link href="/blog">Нийтлэл</Link>
                        <span>/</span>
                        <span>{article.title}</span>
                    </nav>

                    <Link href="/blog" className="btn btn-outline btn-sm" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>← Буцах</Link>

                    {/* Author profile */}
                    <div className="article-author-profile">
                        <div className="author-avatar">{article.author.charAt(0)}</div>
                        <div>
                            <strong>{article.author}</strong>
                            <p>{article.publishedAt} · {article.readingTime}</p>
                        </div>
                    </div>

                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>{article.title}</h1>

                    <div className="article-body" dangerouslySetInnerHTML={{ __html: article.content }} />
                </div>
            </section>

            {/* Related articles */}
            {related.length > 0 && (
                <section className="section section-alt">
                    <div className="container">
                        <h2 className="section-title">Холбоотой <span className="text-gradient">нийтлэлүүд</span></h2>
                        <div className="grid-3">
                            {related.map(a => (
                                <Link href={`/blog/${a.slug}`} key={a.slug || a.id} className="card-link">
                                    <div className="article-card">
                                        <div className="card-image-wrapper">
                                            <img src={categoryImages[a.category] || '/images/web-design.png'} alt={a.title} className="card-image" />
                                            <span className="card-image-badge" style={{ background: categoryColors[a.category] || '#666' }}>
                                                {a.category}
                                            </span>
                                        </div>
                                        <div className="card-text-body">
                                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{a.title}</h3>
                                            <p style={{ fontSize: '0.85rem', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.excerpt}</p>
                                            <div className="article-footer" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', marginTop: 'auto' }}>
                                                <span style={{ fontSize: '0.75rem' }}>📅 {a.publishedAt}</span>
                                                <span style={{ fontSize: '0.75rem' }}>📖 {a.readingTime}</span>
                                            </div>
                                        </div>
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
