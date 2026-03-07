'use client';
import { useState } from 'react';
import { chatResponses, faqChoices } from '@/lib/data';

export default function AiChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { from: 'bot', text: 'Сайн байна уу! 👋 Би TEE Education-ийн AI туслах юм. Доорх сонголтуудаас сонгоно уу эсвэл асуултаа бичнэ үү!' }
    ]);
    const [input, setInput] = useState('');

    const handleFaq = (faq) => {
        setMessages(prev => [
            ...prev,
            { from: 'user', text: faq.label },
            { from: 'bot', text: faq.answer }
        ]);
    };

    const handleSend = () => {
        if (!input.trim()) return;
        const q = input.toLowerCase().trim();
        setMessages(prev => [...prev, { from: 'user', text: input }]);
        setInput('');

        setTimeout(() => {
            const key = Object.keys(chatResponses).find(k => q.includes(k));
            const reply = key ? chatResponses[key] : chatResponses['default'];
            setMessages(prev => [...prev, { from: 'bot', text: reply }]);
        }, 500);
    };

    return (
        <>
            <div className="chat-bubble" onClick={() => setIsOpen(!isOpen)} title="AI Туслах">
                {isOpen ? '✕' : '🤖'}
            </div>
            <div className={`chat-panel ${isOpen ? 'open' : ''}`}>
                <div className="chat-header">
                    <span>🤖 TEE AI Туслах</span>
                    <button onClick={() => setIsOpen(false)} className="chat-close">✕</button>
                </div>

                <div className="chat-messages">
                    {messages.map((m, i) => (
                        <div key={i} className={`chat-msg ${m.from}`}>
                            <p>{m.text}</p>
                        </div>
                    ))}

                    {/* FAQ choices shown after initial message or when few messages */}
                    {messages.length <= 3 && (
                        <div className="chat-faq-grid">
                            {faqChoices.map((faq, i) => (
                                <button key={i} className="chat-faq-btn" onClick={() => handleFaq(faq)}>
                                    {faq.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="chat-input-area">
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        placeholder="Асуултаа бичнэ үү..."
                        className="chat-input"
                    />
                    <button onClick={handleSend} className="chat-send">➤</button>
                </div>
            </div>
        </>
    );
}
