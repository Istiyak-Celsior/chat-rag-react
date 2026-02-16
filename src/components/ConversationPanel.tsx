import { useEffect, useRef } from 'react';
import type { ChatMessage } from '../types/chatbot';
import { Send } from 'lucide-react';
import TypingIndicator from './TypingIndicator';
import './ConversationPanel.css';

interface ConversationPanelProps {
    messages: ChatMessage[];
    isTyping: boolean;
    isWaitingForAnswer: boolean;
    onSendMessage: (message: string) => void;
    onRestart: () => void;
}

export default function ConversationPanel({
    messages,
    isTyping,
    isWaitingForAnswer,
    onSendMessage,
    onRestart
}: ConversationPanelProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when messages change or typing state changes
    useEffect(() => {
        requestAnimationFrame(() => {
            messagesEndRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'end'
            });
        });
    }, [messages, isTyping]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem('message') as HTMLInputElement;
        const message = input.value.trim();

        if (message && !isTyping) {
            onSendMessage(message);
            input.value = '';
        }
    };

    const onRestartConversation = () => {
        onRestart();
    };

    const formatTime = (date: Date | string) => {
        const d = typeof date === 'string' ? new Date(date) : date;

        return d.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    return (
        <div className="conversation-panel">
            <div className="conversation-header">
                <div className="bot-info">
                    <div className="bot-avatar">
                        <span className="bot-icon">🤖</span>
                        <span className="status-dot online"></span>
                    </div>
                    <div className="bot-details">
                        <h3>AI Assistant</h3>
                        <p>{isTyping ? 'typing...' : 'Online'}</p>
                    </div>
                </div>
                <button
                    className="restart-button"
                    onClick={onRestartConversation} // Temporary restart logic
                    title="Restart Conversation"
                >
                    Restart
                </button>
            </div>

            <div className="messages-area">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`conversation-message ${msg.type}`}
                    >
                        {msg.type === 'bot' && (
                            <div className="message-avatar">
                                <span>🤖</span>
                            </div>
                        )}
                        <div className="message-bubble">
                            <div className="message-text">{msg.content}</div>
                            <div className="message-timestamp">
                                {formatTime(msg.timestamp)}
                            </div>
                        </div>
                    </div>
                ))}

                {isTyping && <TypingIndicator />}

                {/* Scroll anchor - invisible element at bottom */}
                <div ref={messagesEndRef} style={{ height: '1px' }} />
            </div>

            <form className="message-input-container" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="message"
                    className="message-input"
                    placeholder={isTyping ? "Wait for the response..." : "Type your answer..."}
                    disabled={isTyping || !isWaitingForAnswer}
                    autoComplete="off"
                />
                <button
                    type="submit"
                    className="send-button"
                    disabled={isTyping || !isWaitingForAnswer}
                    aria-label="Send message"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
}
