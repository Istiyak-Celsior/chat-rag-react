import type { User, Message, Conversation } from '../types/types';

export const currentUserId = 'user-1';

export const mockUsers: User[] = [
    {
        id: 'user-2',
        name: 'Sarah Johnson',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=4F46E5&color=fff',
        status: 'online',
    },
    {
        id: 'user-3',
        name: 'Michael Chen',
        avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=7C3AED&color=fff',
        status: 'away',
    },
    {
        id: 'user-4',
        name: 'Emily Rodriguez',
        avatar: 'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=EC4899&color=fff',
        status: 'online',
    },
    {
        id: 'user-5',
        name: 'David Kim',
        avatar: 'https://ui-avatars.com/api/?name=David+Kim&background=10B981&color=fff',
        status: 'offline',
        lastSeen: new Date('2026-02-05T15:30:00'),
    },
    {
        id: 'user-6',
        name: 'Lisa Anderson',
        avatar: 'https://ui-avatars.com/api/?name=Lisa+Anderson&background=F59E0B&color=fff',
        status: 'busy',
    },
    {
        id: 'user-7',
        name: 'James Wilson',
        avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=EF4444&color=fff',
        status: 'online',
    },
    {
        id: 'user-8',
        name: 'Maria Garcia',
        avatar: 'https://ui-avatars.com/api/?name=Maria+Garcia&background=06B6D4&color=fff',
        status: 'offline',
        lastSeen: new Date('2026-02-04T18:00:00'),
    },
];

export const mockConversations: Record<string, Conversation> = {
    'user-2': {
        userId: 'user-2',
        lastMessage: 'Sure, I\'ll send you the report by EOD',
        lastMessageTime: new Date('2026-02-05T16:45:00'),
        unreadCount: 2,
    },
    'user-3': {
        userId: 'user-3',
        lastMessage: 'Thanks for the update!',
        lastMessageTime: new Date('2026-02-05T14:20:00'),
        unreadCount: 0,
    },
    'user-4': {
        userId: 'user-4',
        lastMessage: 'Can we schedule a meeting for tomorrow?',
        lastMessageTime: new Date('2026-02-05T16:30:00'),
        unreadCount: 1,
    },
    'user-5': {
        userId: 'user-5',
        lastMessage: 'Got it, will do!',
        lastMessageTime: new Date('2026-02-05T12:15:00'),
        unreadCount: 0,
    },
    'user-6': {
        userId: 'user-6',
        lastMessage: 'See you then',
        lastMessageTime: new Date('2026-02-05T11:00:00'),
        unreadCount: 0,
    },
    'user-7': {
        userId: 'user-7',
        lastMessage: 'Perfect, let me know if you need anything',
        lastMessageTime: new Date('2026-02-05T10:30:00'),
        unreadCount: 0,
    },
    'user-8': {
        userId: 'user-8',
        lastMessage: 'Have a great day!',
        lastMessageTime: new Date('2026-02-04T17:45:00'),
        unreadCount: 0,
    },
};

export const mockMessages: Record<string, Message[]> = {
    'user-2': [
        {
            id: 'msg-1',
            senderId: currentUserId,
            receiverId: 'user-2',
            content: 'Hey Sarah, do you have the Q4 report ready?',
            timestamp: new Date('2026-02-05T16:30:00'),
            status: 'read',
        },
        {
            id: 'msg-2',
            senderId: 'user-2',
            receiverId: currentUserId,
            content: 'Hi! I\'m working on it right now',
            timestamp: new Date('2026-02-05T16:32:00'),
            status: 'read',
        },
        {
            id: 'msg-3',
            senderId: 'user-2',
            receiverId: currentUserId,
            content: 'Sure, I\'ll send you the report by EOD',
            timestamp: new Date('2026-02-05T16:45:00'),
            status: 'delivered',
        },
    ],
    'user-4': [
        {
            id: 'msg-4',
            senderId: 'user-4',
            receiverId: currentUserId,
            content: 'Can we schedule a meeting for tomorrow?',
            timestamp: new Date('2026-02-05T16:30:00'),
            status: 'delivered',
        },
    ],
    'user-3': [
        {
            id: 'msg-5',
            senderId: currentUserId,
            receiverId: 'user-3',
            content: 'The client meeting went well, they approved the proposal',
            timestamp: new Date('2026-02-05T14:15:00'),
            status: 'read',
        },
        {
            id: 'msg-6',
            senderId: 'user-3',
            receiverId: currentUserId,
            content: 'Thanks for the update!',
            timestamp: new Date('2026-02-05T14:20:00'),
            status: 'read',
        },
    ],
};
