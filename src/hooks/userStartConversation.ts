import { useQuery } from "@tanstack/react-query";
import { useChatStore } from "../store/chatStore";
import { apiManager } from "../services/ApiManager";
import { useEffect } from "react";
import type { ChatResponse } from "../types/chatbot";

export function userStartConversation() {
    const { hyderateConversation, messages } = useChatStore();

    const result = useQuery({
        queryKey: ["start-conversation"],
        enabled: messages.length === 0,
        queryFn: async () => {
            const response: ChatResponse = await apiManager.get("questionaries/start/123");
            return response;
        },
        retry: 1,
    });

    useEffect(() => {
        if (!result.data) return;

        hyderateConversation([
            {
                id: `msg-${Date.now()}`,
                type: "bot",
                content: result.data.message,
                timestamp: new Date(),
                session_id: result.data.user_id,
            }
        ], result.data.user_id);

    }, [result.data, hyderateConversation])

    return result;
}