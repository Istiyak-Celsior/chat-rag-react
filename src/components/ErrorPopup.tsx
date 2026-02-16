import React, { useEffect, useState } from 'react';
import './ErrorPopup.css';

interface ErrorPopupProps {
    isOpen: boolean;
    message: string;
    onClose: () => void;
}

export default function ErrorPopup({ isOpen, message, onClose }: ErrorPopupProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        } else {
            const timer = setTimeout(() => setIsVisible(false), 300); // Wait for transition
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isVisible) return null;

    return (
        <div className={`error-popup-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
            <div className="error-popup-content" onClick={(e) => e.stopPropagation()}>
                <div className="error-icon-wrapper">
                    <svg className="error-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                </div>
                <h3 className="error-title">Upload Error</h3>
                <p className="error-message">{message}</p>
                <button className="error-close-btn" onClick={onClose}>Dismiss</button>
            </div>
        </div>
    );
}
