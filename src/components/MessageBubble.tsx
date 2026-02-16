import type { Message, MessageStatus } from '../types/types';
import './MessageBubble.css';

interface MessageBubbleProps {
    message: Message;
    isSent: boolean;
    senderName?: string;
    senderAvatar?: string;
}

export default function MessageBubble({ message, isSent, senderName, senderAvatar }: MessageBubbleProps) {
    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    const getStatusIcon = (status: MessageStatus) => {
        switch (status) {
            case 'sending':
                return (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" opacity="0.5"></circle>
                    </svg>
                );
            case 'sent':
                return (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                );
            case 'delivered':
                return (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                        <polyline points="20 6 9 17 4 12" transform="translate(3, 0)"></polyline>
                    </svg>
                );
            case 'read':
                return (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                        <polyline points="20 6 9 17 4 12" transform="translate(3, 0)"></polyline>
                    </svg>
                );
            default:
                return null;
        }
    };

    const renderFileAttachment = (file: any) => {
        const getFileIcon = (type: string) => {
            switch (type) {
                case 'image':
                    return '🖼️';
                case 'document':
                    return '📄';
                case 'audio':
                    return '🎵';
                case 'video':
                    return '🎥';
                default:
                    return '📎';
            }
        };

        return (
            <div key={file.id} className="file-attachment">
                {file.type === 'image' && file.thumbnailUrl ? (
                    <img src={file.thumbnailUrl} alt={file.name} className="file-image" />
                ) : (
                    <div className="file-info">
                        <span className="file-icon">{getFileIcon(file.type)}</span>
                        <div className="file-details">
                            <span className="file-name">{file.name}</span>
                            <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className={`message-bubble ${isSent ? 'sent' : 'received'}`}>
            {!isSent && senderAvatar && (
                <img src={senderAvatar} alt={senderName} className="message-avatar" />
            )}

            <div className="message-content-wrapper">
                {!isSent && senderName && (
                    <span className="message-sender">{senderName}</span>
                )}

                {message.attachments && message.attachments.length > 0 && (
                    <div className="attachments-container">
                        {message.attachments.map(renderFileAttachment)}
                    </div>
                )}

                {message.content && (
                    <div className="message-content">{message.content}</div>
                )}

                <div className="message-footer">
                    <span className="message-time">{formatTime(message.timestamp)}</span>
                    {isSent && (
                        <span className="message-status">{getStatusIcon(message.status)}</span>
                    )}
                </div>

                {message.reactions && message.reactions.length > 0 && (
                    <div className="message-reactions">
                        {message.reactions.map((reaction, idx) => (
                            <span key={idx} className="reaction-emoji">{reaction}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
