export interface ChatMessage {
    id: string;
    type: 'bot' | 'user';
    content: string;
    timestamp: Date;
    session_id: string;
}

export interface ChatResponse {
    user_id: string;
    message: string;
}

export interface QAPair {
    id: string;
    question: string;
    answer: string;
    timestamp: Date;
}

export interface ConversationState {
    // currentQuestionIndex: number;
    // messages: ChatMessage[];
    qaPairs: QAPair[];
    isWaitingForAnswer: boolean;
    isTyping: boolean;
}
