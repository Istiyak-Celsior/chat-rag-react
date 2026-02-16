import { create } from "zustand";
import type { ChatMessage } from "../types/chatbot";
import { persist } from "zustand/middleware";

interface ChatStore {
    messages: ChatMessage[],
    userId: string | null,

    addMessage: (msg: ChatMessage) => void,
    hyderateConversation: (messages: ChatMessage[], userId: string) => void,
    setUserId: (id: string) => void,
    clearChat: () => void,
}

export const useChatStore = create<ChatStore>()(
    persist((set) => ({
        messages: [],
        userId: null,

        addMessage: (msg: ChatMessage) => set((state) => ({
            messages: [...state.messages, msg]
        })),

        hyderateConversation: (messages: ChatMessage[], userId: string) => set({
            messages: messages,
            userId: userId
        }),

        setUserId: (id: string) => set({ userId: id }),

        clearChat: () => set({ messages: [], userId: null })
    }),
        {
            name: "insurance-chat-storage"
        })
)