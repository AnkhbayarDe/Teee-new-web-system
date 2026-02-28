import Link from 'next/link';
import { articles } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return articles.map(a => ({ slug: a.slug }));
}

export default async function ArticleDetail({ params }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug);
    if (!article) notFound();

    const relatedArticles = articles.filter(a => a.id !== article.id).slice(0, 3);

    return (
        <>
            <div className="page-header" style={{ paddingBottom: '40px' }}>
                <div className="container">
                    <div className="detail-breadcrumb">
                        <Link href="/">Нүүр</Link> / <Link href="/blog">Нийтлэл</Link> / <span style={{ color: 'var(--tee-yellow)' }}>{article.title}</span>
                    </div>
                    <span className="article-card-category" style={{ marginBottom: '1rem', display: 'inline-block' }}>
                        {article.category}
                    </span>
                    <h1>{article.title}</h1>
                    <p style={{ marginTop: '1rem' }}>
                        {article.author} • {article.publishedAt} • {article.readingTime} уншлага
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="detail-content" dangerouslySetInnerHTML={{ __html: article.content }} />

                    <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            background: 'var(--tee-blue)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '1.2rem',
                            flexShrink: 0
                        }}>
                            {article.author.charAt(0)}
                        </div>
                        <div>
                            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{article.author}</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>TEE Education</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related */}
            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Холбоотой <span className="text-gradient">нийтлэлүүд</span></h2>
                    <div className="grid-3">
                        {relatedArticles.map((a) => (
                            <Link href={`/blog/${a.slug}`} key={a.id}>
                                <div className="article-card">
                                    <div className="article-card-body">
                                        <span className="article-card-category">{a.category}</span>
                                        <h3 className="article-card-title">{a.title}</h3>
                                        <p className="article-card-excerpt">{a.excerpt}</p>
                                        <div className="article-card-footer">
                                            <span>{a.author}</span>
                                            <span>{a.publishedAt}</span>
                                        </div>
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
