import Link from 'next/link';
import { articles } from '@/lib/data';

const categoryColors = {
    '1 минутын уншлага': '#00A3E0',
    'Тоглоом хөгжүүлэлт': '#F26522',
    'Кибер аюулгүй байдал': '#E74C3C',
};

const articleIcons = {
    'ai-agents-vs-agentic-ai': '🤖',
    'what-is-dad': '📋',
    'tableau-data-stories': '📊',
    'game-physics': '🎮',
    'ciphertext': '🔐',
};

export default function BlogPage() {
    return (
        <>
            <div className="page-header">
                <h1>Нийтлэлүүд</h1>
                <p>Технологийн мэдлэг, зөвлөгөө, шинэ мэдээллүүд</p>
            </div>

            <section className="section">
                <div className="container">
                    <div className="grid-3">
                        {articles.map((article) => (
                            <Link href={`/blog/${article.slug}`} key={article.id}>
                                <div className="article-card">
                                    <div className="article-card-image" style={{
                                        background: `linear-gradient(135deg, ${categoryColors[article.category] || '#00A3E0'}dd, ${categoryColors[article.category] || '#00A3E0'}66)`
                                    }}>
                                        <span style={{ fontSize: '3.5rem' }}>{articleIcons[article.id] || '📝'}</span>
                                    </div>
                                    <div className="article-card-body">
                                        <span className="article-card-category" style={{
                                            background: `${categoryColors[article.category] || '#00A3E0'}15`,
                                            color: categoryColors[article.category] || '#00A3E0'
                                        }}>
                                            {article.category}
                                        </span>
                                        <h3 className="article-card-title">{article.title}</h3>
                                        <p className="article-card-excerpt">{article.excerpt}</p>
                                        <div className="article-card-footer">
                                            <span>{article.author}</span>
                                            <span>{article.publishedAt} • {article.readingTime}</span>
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
