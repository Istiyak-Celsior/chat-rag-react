import { useState } from 'react';
import type { User, Conversation } from '../types/types';
import './UserListPanel.css';

interface UserListPanelProps {
    users: User[];
    conversations: Record<string, Conversation>;
    selectedUserId: string | null;
    onUserSelect: (userId: string) => void;
}

export default function UserListPanel({
    users,
    conversations,
    selectedUserId,
    onUserSelect,
}: UserListPanelProps) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatTime = (date?: Date) => {
        if (!date) return '';
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor(diff / (1000 * 60));

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return date.toLocaleDateString();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'online': return 'var(--status-online)';
            case 'away': return 'var(--status-away)';
            case 'busy': return 'var(--status-busy)';
            default: return 'var(--status-offline)';
        }
    };

    return (
        <div className="user-list-panel">
            <div className="search-container">
                <div className="search-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search contacts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="user-list">
                {filteredUsers.map(user => {
                    const conversation = conversations[user.id];
                    const isSelected = selectedUserId === user.id;

                    return (
                        <div
                            key={user.id}
                            className={`user-item ${isSelected ? 'selected' : ''}`}
                            onClick={() => onUserSelect(user.id)}
                        >
                            <div className="user-avatar-container">
                                <img src={user.avatar} alt={user.name} className="user-avatar" />
                                <div
                                    className="status-indicator"
                                    style={{ backgroundColor: getStatusColor(user.status) }}
                                />
                            </div>

                            <div className="user-info">
                                <div className="user-header">
                                    <span className="user-name">{user.name}</span>
                                    {conversation?.lastMessageTime && (
                                        <span className="message-time">
                                            {formatTime(conversation.lastMessageTime)}
                                        </span>
                                    )}
                                </div>

                                {conversation?.lastMessage && (
                                    <div className="last-message-container">
                                        <span className="last-message">{conversation.lastMessage}</span>
                                        {conversation.unreadCount > 0 && (
                                            <div className="unread-badge">{conversation.unreadCount}</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
