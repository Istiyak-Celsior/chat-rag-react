export type UserStatus = 'online' | 'offline' | 'away' | 'busy';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export type FileType = 'image' | 'document' | 'audio' | 'video';

export interface User {
    id: string;
    name: string;
    avatar: string;
    status: UserStatus;
    lastSeen?: Date;
    isTyping?: boolean;
}

export interface FileAttachment {
    id: string;
    name: string;
    type: FileType;
    size: number;
    url: string;
    thumbnailUrl?: string;
}

export interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    content: string;
    timestamp: Date;
    status: MessageStatus;
    attachments?: FileAttachment[];
    reactions?: string[];
}

export interface Conversation {
    userId: string;
    lastMessage?: string;
    lastMessageTime?: Date;
    unreadCount: number;
}
