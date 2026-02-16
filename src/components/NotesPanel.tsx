import type { QAPair } from '../types/chatbot';
import { FileText, Clock } from 'lucide-react';
import './NotesPanel.css';

interface NotesPanelProps {
    qaPairs: QAPair[];
}

export default function NotesPanel({ qaPairs }: NotesPanelProps) {
    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    return (
        <div className="notes-panel">
            <div className="notes-header">
                <div className="notes-title">
                    <FileText size={20} />
                    <h3>Conversation Notes</h3>
                </div>
                <div className="notes-count">{qaPairs.length} {qaPairs.length === 1 ? 'note' : 'notes'}</div>
            </div>

            <div className="notes-content">
                {qaPairs.length === 0 ? (
                    <div className="empty-notes">
                        <FileText size={48} strokeWidth={1.5} />
                        <p>Your conversation notes will appear here</p>
                        <span>Start chatting to record Q&A pairs</span>
                    </div>
                ) : (
                    <div className="notes-list">
                        {qaPairs.map((qa, index) => (
                            <div key={qa.id} className="note-card">
                                <div className="note-header">
                                    <span className="note-number">#{index + 1}</span>
                                    <span className="note-time">
                                        <Clock size={12} />
                                        {formatTime(qa.timestamp)}
                                    </span>
                                </div>
                                <div className="note-qa">
                                    <div className="note-question">
                                        <span className="qa-label">Q:</span>
                                        <p>{qa.question}</p>
                                    </div>
                                    <div className="note-answer">
                                        <span className="qa-label">A:</span>
                                        <p>{qa.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
