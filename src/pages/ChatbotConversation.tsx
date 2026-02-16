import { useState } from 'react';
import type { ConversationState } from '../types/chatbot';
import ConversationPanel from '../components/ConversationPanel';
import InsurancePoliciesPanel from '../components/InsurancePoliciesPanel';
import './ChatbotConversation.css';
import { useChatStore } from '../store/chatStore';
import { userStartConversation } from '../hooks/userStartConversation';
import { useSendChatMessage } from './useSendChatMessage';

export default function ChatbotConversation() {
    const { messages, clearChat } = useChatStore();
    const { isLoading } = userStartConversation();
    const sendChatMessage = useSendChatMessage();

    const [state, setState] = useState<ConversationState>({
        // currentQuestionIndex: -1,
        // messages: messages,
        qaPairs: [],
        isWaitingForAnswer: true,
        isTyping: false,
    });

    const handleSendMessage = async (message: string) => {
        if (!message.trim() || state.isTyping) return;

        // let lastMessage = messages.find(m => m.type === 'bot')
        // if (!lastMessage) {
        //     alert("Please start or refresh you page.")
        //     return;
        // }

        setState(prev => ({
            ...prev,
            isTyping: true,
            isWaitingForAnswer: false,
        }));

        try {
            await sendChatMessage.mutateAsync(message);
        } catch (error) {
            console.log('Demo API call result:', error);
        } finally {
            setState(prev => ({
                ...prev,
                isTyping: false,
                isWaitingForAnswer: true,
            }));
        }
    };

    const handleRestart = () => {
        clearChat();
    }

    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <div className={`chatbot-conversation ${isChatOpen ? 'chat-open' : 'chat-closed'}`}>
            <div className="chat-panel-container">
                <ConversationPanel
                    messages={messages}
                    isTyping={state.isTyping}
                    isWaitingForAnswer={state.isWaitingForAnswer}
                    onSendMessage={handleSendMessage}
                    onRestart={handleRestart}
                />
            </div>

            <div className="policies-panel-container">
                <InsurancePoliciesPanel />

                <button
                    className={`toggle-chat-btn ${isChatOpen ? 'active' : ''}`}
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    title={isChatOpen ? "Close Assistant" : "Ask AI Assistant"}
                >
                    {isChatOpen ? (
                        <>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                            <span>Close Assistant</span>
                        </>
                    ) : (
                        <>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                            </svg>
                            <span>Ask AI Assistant</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
