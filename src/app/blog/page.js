'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { articles } from '@/lib/data';

const ITEMS_PER_PAGE = 27;
const categoryColors = {
    'Програмчлал': '#3498DB', 'Роботик': '#E74C3C', 'Кибер аюулгүй байдал': '#2C3E50',
    'AI': '#9B59B6', 'Робот': '#F26522', 'Тоглоом хөгжүүлэлт': '#58B47C'
};
const tagLabels = { 'software': '💻 Software', 'robotic': '🤖 Robotic', 'cyber-security': '🔒 Cyber Security', 'ai': '🧠 AI' };

const categoryImages = {
    'Програмчлал': '/images/python.png',
    'Роботик': '/images/robotics.png',
    'Робот': '/images/robotics.png',
    'Кибер аюулгүй байдал': '/images/cyber-security.png',
    'AI': '/images/ai.png',
    'Тоглоом хөгжүүлэлт': '/images/scratch.png',
};

export default function BlogPage() {
    const [search, setSearch] = useState('');
    const [selectedTags, setSelectedTags] = useState([]);
    const [showCount, setShowCount] = useState(ITEMS_PER_PAGE);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleTag = (tag) => {
        setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
    };

    const filtered = useMemo(() => {
        return articles.filter(a => {
            const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
            const matchTags = selectedTags.length === 0 || (a.tags && a.tags.some(t => selectedTags.includes(t)));
            return matchSearch && matchTags;
        });
    }, [search, selectedTags]);

    const displayed = filtered.slice(0, showCount);

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="page-title">Нийтлэлүүд</h1>
                    <p className="page-subtitle">Дижитал технологийн мэдлэг, зөвлөмж</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="blog-controls">
                        <div className="search-wrapper">
                            <input type="text" className="blog-search" placeholder="🔍 Хайх..." value={search} onChange={e => setSearch(e.target.value)} />
                        </div>
                        <button className="btn btn-outline btn-sm" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            🏷 Ангилал {selectedTags.length > 0 ? `(${selectedTags.length})` : ''}
                        </button>
                    </div>

                    {sidebarOpen && (
                        <div className="blog-tag-filter">
                            {Object.entries(tagLabels).map(([key, label]) => (
                                <button key={key} className={`tag-btn ${selectedTags.includes(key) ? 'active' : ''}`} onClick={() => toggleTag(key)}>
                                    {label}
                                </button>
                            ))}
                            {selectedTags.length > 0 && (
                                <button className="tag-btn clear" onClick={() => setSelectedTags([])}>✕ Цэвэрлэх</button>
                            )}
                        </div>
                    )}

                    <div className="grid-3">
                        {displayed.map(article => (
                            <Link href={`/blog/${article.slug}`} key={article.id || article.slug} className="card-link">
                                <div className="article-card">
                                    <div className="card-image-wrapper">
                                        <img src={categoryImages[article.category] || '/images/web-design.png'} alt={article.title} className="card-image" />
                                        <span className="card-image-badge" style={{ background: categoryColors[article.category] || '#666' }}>
                                            {article.category}
                                        </span>
                                    </div>
                                    <div className="card-text-body">
                                        <h3>{article.title}</h3>
                                        <p>{article.excerpt}</p>
                                        <div className="article-footer">
                                            <span>👤 {article.author}</span>
                                            <span>📅 {article.publishedAt}</span>
                                            <span>📖 {article.readingTime}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {showCount < filtered.length && (
                        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                            <button className="btn btn-outline" onClick={() => setShowCount(prev => prev + ITEMS_PER_PAGE)}>Цааш →</button>
                        </div>
                    )}

                    {displayed.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
                            <p>Нийтлэл олдсонгүй</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
