import { useState, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import './ChatInput.css';

interface ChatInputProps {
    onSendMessage: (message: string, files?: File[]) => void;
}

export default function ChatInput({ onSendMessage }: ChatInputProps) {
    const [message, setMessage] = useState('');
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const emojis = ['😊', '😂', '❤️', '👍', '🎉', '🔥', '✨', '💯', '🤔', '👋', '🙏', '💪'];

    const handleSend = () => {
        if (message.trim() || selectedFiles.length > 0) {
            onSendMessage(message.trim(), selectedFiles.length > 0 ? selectedFiles : undefined);
            setMessage('');
            setSelectedFiles([]);
            setShowEmojiPicker(false);

            // Reset textarea height
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setSelectedFiles(Array.from(e.target.files));
        }
    };

    const removeFile = (index: number) => {
        setSelectedFiles(files => files.filter((_, i) => i !== index));
    };

    const handleEmojiClick = (emoji: string) => {
        setMessage(prev => prev + emoji);
        setShowEmojiPicker(false);
        textareaRef.current?.focus();
    };

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMessage(e.target.value);

        // Auto-resize textarea
        e.target.style.height = 'auto';
        e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
    };

    return (
        <div className="chat-input">
            {selectedFiles.length > 0 && (
                <div className="file-preview-container">
                    {selectedFiles.map((file, index) => (
                        <div key={index} className="file-preview">
                            <div className="file-preview-info">
                                <span className="file-icon">📎</span>
                                <span className="file-preview-name">{file.name}</span>
                            </div>
                            <button
                                className="remove-file-btn"
                                onClick={() => removeFile(index)}
                                type="button"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="input-controls">
                <div className="input-wrapper">
                    <button
                        className="input-action-btn"
                        onClick={() => fileInputRef.current?.click()}
                        title="Attach file"
                        type="button"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                        </svg>
                    </button>

                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={handleTextareaChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        className="message-input"
                        rows={1}
                    />

                    <div className="emoji-picker-wrapper">
                        <button
                            className="input-action-btn"
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            title="Add emoji"
                            type="button"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                                <line x1="9" y1="9" x2="9.01" y2="9"></line>
                                <line x1="15" y1="9" x2="15.01" y2="9"></line>
                            </svg>
                        </button>

                        {showEmojiPicker && (
                            <div className="emoji-picker">
                                {emojis.map((emoji, index) => (
                                    <button
                                        key={index}
                                        className="emoji-btn"
                                        onClick={() => handleEmojiClick(emoji)}
                                        type="button"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <button
                    className={`send-btn ${message.trim() || selectedFiles.length > 0 ? 'active' : ''}`}
                    onClick={handleSend}
                    disabled={!message.trim() && selectedFiles.length === 0}
                    type="button"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                </button>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                style={{ display: 'none' }}
            />
        </div>
    );
}
