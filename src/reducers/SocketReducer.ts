import { createContext } from "react";
import type { WsEvents } from "../types/ws_events";


export type State = {
    conneted: boolean,
    messages: string[]
}

export const initialState: State = {
    conneted: false,
    messages: []
}

export function reducer(socketState: State, event: WsEvents) {
    switch (event.type) {
        case "connected":
            return { ...socketState, connected: true };

        case "disconnected":
            return { ...socketState, connected: false };

        case "token":
            return {
                ...socketState,
                messages: [
                    ...socketState.messages.slice(0, -1),
                    (socketState.messages.at(-1) || "") + event.payload
                ]
            };

        case "message":
            return {
                ...socketState,
                messages: [...socketState.messages, event.payload]
            };

        default:
            return socketState;
    }
}

export const WSContext = createContext<any>(null);
