import { useMutation } from "@tanstack/react-query";
import { useChatStore } from "../store/chatStore";
import { httpChatService } from "../services/HttpChatService";
import type { ChatResponse } from "../types/chatbot";

export function useSendChatMessage() {
    const { userId, addMessage } = useChatStore();

    return useMutation({
        mutationFn: async (message: string) => {
            const response: ChatResponse = await httpChatService.post("chat/query", {
                user_id: userId || "123",
                query: message
            });
            return response;
        },

        onMutate: async (message: string) => {
            addMessage({
                id: `msg-${Date.now()}`,
                type: "user",
                content: message,
                timestamp: new Date(),
                session_id: userId!,
            });
        },

        onSuccess: (data: ChatResponse) => {
            addMessage({
                id: `msg-${Date.now()}`,
                type: "bot",
                content: data.message,
                timestamp: new Date(),
                session_id: data.user_id,
            });
        }
    })
}