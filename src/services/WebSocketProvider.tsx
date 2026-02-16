import React, { useCallback, useContext, useReducer, useRef } from "react";
import { reducer, initialState, WSContext } from "../reducers/SocketReducer";

import { configService } from './ConfigService';
import { SocketEvents, type WsEvent } from "../types/ws_events";

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socketState, dispatch] = useReducer(reducer, initialState);
  const wsRef = useRef<WebSocket | null>(null);

  const reconnectInterval = 3000;
  const heartbeatInterval = 30000; // 30 seconds
  const heartbeatTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const connect = (userId: string) => {
    if (wsRef.current) return;

    const ws = new WebSocket(configService.socketUrl + "?userId=" + userId);
    wsRef.current = ws;

    ws.onopen = () => {
      dispatch({ type: "connected" });
      sendPing(userId);
      startHeartbeat(userId);
    }

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      dispatch(data); // <-- 🔥 This is your Subject.next()
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      dispatch({ type: "disconnected" });
    };

    ws.onclose = () => {
      dispatch({ type: "disconnected" });
      wsRef.current = null;
      stopHeartbeat();

      setTimeout(() => {
        connect(userId);
      }, reconnectInterval);
    }
  };

  const sendPing = (userId: string): void => {
    console.log('Sending heartbeat ping');
    send(SocketEvents.HEARTBEAT, { userId });
  }
  // === startHeartbeat ===
  const startHeartbeat = useCallback((userId: string) => {
    stopHeartbeat(); // clear existing timer

    console.log(
      "Starting heartbeat with interval:",
      heartbeatInterval,
      "ms"
    );

    heartbeatTimer.current = setInterval(() => {
      sendPing(userId);
    }, heartbeatInterval);
  }, [heartbeatInterval]);

  // === stopHeartbeat ===
  const stopHeartbeat = useCallback(() => {
    if (heartbeatTimer.current) {
      console.log("Stopping heartbeat");
      clearInterval(heartbeatTimer.current);
      heartbeatTimer.current = null;
    }
  }, []);

  const send = (event: string, payload: any) => {
    if (wsRef.current?.readyState !== WebSocket.OPEN) return;

    console.log('Sending message:', event, payload);
    const wsEvent: WsEvent = { event, payload };
    wsRef.current?.send(JSON.stringify(wsEvent));
  };

  return (
    <WSContext.Provider value={{ socketState, connect, send }}>
      {children}
    </WSContext.Provider>
  );
};

export const useWebSocket = () => useContext(WSContext);