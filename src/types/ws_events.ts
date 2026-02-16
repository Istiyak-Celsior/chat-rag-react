export type WsEvents =
    | { type: "connected" }
    | { type: "disconnected" }
    | { type: "ping", payload: any }
    | { type: "pong", payload: any }
    | { type: "message", payload: any }
    | { type: "error", payload: any }
    | { type: "close", payload: any }
    | { type: "open", payload: any }
    | { type: "token", payload: any }
    | { type: "heartbeat", payload: any }


export const SocketEvents = {
    CONNECTED: "connected",
    DISCONNECTED: "disconnected",
    PING: "ping",
    PONG: "pong",
    MESSAGE: "message",
    ERROR: "error",
    CLOSE: "close",
    OPEN: "open",
    HEARTBEAT: "heartbeat",
    TOKEN: "token"
}

export interface WsEvent<T = any> {
    event: string;
    payload: T;
}