'use client';
import { useState, useRef, useEffect } from 'react';
import { chatResponses } from '@/lib/data';

export default function AiChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: 'Сайн байна уу! 👋 Би TEE Education-ийн AI туслах юм. Танд юугаар туслах вэ?', type: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const getResponse = (text) => {
        const lower = text.toLowerCase();
        for (const key of Object.keys(chatResponses)) {
            if (key !== 'default' && lower.includes(key)) {
                return chatResponses[key];
            }
        }
        return chatResponses.default;
    };

    const sendMessage = (text) => {
        if (!text.trim()) return;

        setMessages(prev => [...prev, { text: text.trim(), type: 'user' }]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { text: getResponse(text), type: 'bot' }]);
        }, 1200);
    };

    const quickActions = [
        { label: '📚 Хөтөлбөр', query: 'хөтөлбөр' },
        { label: '📝 Бүртгэл', query: 'бүртгэл' },
        { label: '👨‍🏫 Багш нар', query: 'багш' },
        { label: '💰 Үнэ', query: 'үнэ' },
        { label: '📍 Хаяг', query: 'хаяг' },
    ];

    return (
        <>
            <div className="chat-bubble" onClick={() => setIsOpen(!isOpen)} title="AI Туслах">
                {isOpen ? '✕' : '🤖'}
            </div>

            <div className={`chat-panel ${isOpen ? 'open' : ''}`}>
                <div className="chat-header">
                    <div className="chat-header-icon">🤖</div>
                    <div className="chat-header-info">
                        <h4>TEE AI Туслах</h4>
                        <p>Онлайн • Хариулахад бэлэн</p>
                    </div>
                    <button className="chat-close" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`chat-message ${msg.type}`}>
                            {msg.text}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="typing-indicator">
                            <span /><span /><span />
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-quick-actions">
                    {quickActions.map((action, i) => (
                        <button key={i} className="chat-quick-btn" onClick={() => sendMessage(action.query)}>
                            {action.label}
                        </button>
                    ))}
                </div>

                <div className="chat-input-area">
                    <input
                        className="chat-input"
                        type="text"
                        placeholder="Асуултаа бичнэ үү..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                    />
                    <button className="chat-send" onClick={() => sendMessage(input)}>
                        ➤
                    </button>
                </div>
            </div>
        </>
    );
}
