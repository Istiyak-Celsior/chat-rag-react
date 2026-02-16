import { useEffect, useRef, useState } from 'react';
import type { Message } from '../types/types';
import MessageBubble from './MessageBubble';
import './MessageList.css';

interface MessageListProps {
    messages: Message[];
    currentUserId: string;
    selectedUser: any;
    onDrop: (files: FileList) => void;
}

export default function MessageList({
    messages,
    currentUserId,
    selectedUser,
    onDrop,
}: MessageListProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleFileDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onDrop(e.dataTransfer.files);
        }
    };

    if (!selectedUser) {
        return (
            <div className="message-list empty">
                <div className="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <h3>Welcome to Chat</h3>
                    <p>Select a conversation to start messaging</p>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`message-list ${isDragging ? 'dragging' : ''}`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleFileDrop}
        >
            {isDragging && (
                <div className="drag-overlay">
                    <div className="drag-content">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="17 8 12 3 7 8"></polyline>
                            <line x1="12" y1="3" x2="12" y2="15"></line>
                        </svg>
                        <p>Drop files to upload</p>
                    </div>
                </div>
            )}

            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="no-messages">
                        <p>No messages yet. Start the conversation!</p>
                    </div>
                ) : (
                    messages.map((message) => (
                        <MessageBubble
                            key={message.id}
                            message={message}
                            isSent={message.senderId === currentUserId}
                            senderName={message.senderId === currentUserId ? undefined : selectedUser.name}
                            senderAvatar={message.senderId === currentUserId ? undefined : selectedUser.avatar}
                        />
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>
        </div>
    );
}
