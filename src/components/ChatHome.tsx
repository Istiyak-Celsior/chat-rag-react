import { useState } from 'react';
import UserListPanel from './UserListPanel';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import { mockUsers, mockConversations, mockMessages, currentUserId } from '../data/mockData';
import type { Message } from '../types/types';
import './ChatHome.css';

export default function ChatHome() {
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Record<string, Message[]>>(mockMessages);

    const selectedUser = mockUsers.find(user => user.id === selectedUserId);
    const currentMessages = selectedUserId ? messages[selectedUserId] || [] : [];

    const handleSendMessage = (content: string, files?: File[]) => {
        if (!selectedUserId) return;

        const newMessage: Message = {
            id: `msg-${Date.now()}`,
            senderId: currentUserId,
            receiverId: selectedUserId,
            content,
            timestamp: new Date(),
            status: 'sent',
            attachments: files?.map((file, index) => ({
                id: `file-${Date.now()}-${index}`,
                name: file.name,
                type: getFileType(file),
                size: file.size,
                url: URL.createObjectURL(file),
            })),
        };

        setMessages(prev => ({
            ...prev,
            [selectedUserId]: [...(prev[selectedUserId] || []), newMessage],
        }));

        // Simulate message status updates
        setTimeout(() => {
            setMessages(prev => ({
                ...prev,
                [selectedUserId]: prev[selectedUserId].map(msg =>
                    msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
                ),
            }));
        }, 1000);
    };

    const handleFileDrop = (files: FileList) => {
        handleSendMessage('', Array.from(files));
    };

    const getFileType = (file: File): any => {
        if (file.type.startsWith('image/')) return 'image';
        if (file.type.startsWith('audio/')) return 'audio';
        if (file.type.startsWith('video/')) return 'video';
        return 'document';
    };

    return (
        <div className="chat-home">
            <UserListPanel
                users={mockUsers}
                conversations={mockConversations}
                selectedUserId={selectedUserId}
                onUserSelect={setSelectedUserId}
            />

            <div className="chat-main">
                <ChatHeader user={selectedUser || null} />

                <MessageList
                    messages={currentMessages}
                    currentUserId={currentUserId}
                    selectedUser={selectedUser}
                    onDrop={handleFileDrop}
                />

                {selectedUserId && (
                    <ChatInput onSendMessage={handleSendMessage} />
                )}
            </div>
        </div>
    );
}
