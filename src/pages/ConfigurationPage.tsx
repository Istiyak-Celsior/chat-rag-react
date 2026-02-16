import React, { useState, useRef } from 'react';
import ErrorPopup from '../components/ErrorPopup';
import { httpChatService } from '../services/HttpChatService';
import './ConfigurationPage.css';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function ConfigurationPage() {
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState<{ isOpen: boolean, message: string }>({ isOpen: false, message: '' });
    const inputRef = useRef<HTMLInputElement>(null);

    // Settings State
    const [config, setConfig] = useState({
        llmProvider: 'openai',
        embeddingModel: 'text-embedding-3-small',
        chatModel: 'gpt-4o'
    });

    const handleFiles = (files: FileList | null) => {
        if (!files || files.length === 0) return;

        const selectedFile = files[0];

        // Validation
        if (selectedFile.type !== 'application/pdf') {
            setError({ isOpen: true, message: 'Only PDF files are allowed. Please upload a valid .pdf document.' });
            return;
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
            setError({ isOpen: true, message: `File is too large (${(selectedFile.size / 1024 / 1024).toFixed(2)}MB). Maximum size is 10MB.` });
            return;
        }

        setFile(selectedFile);
    };

    const handleSave = async () => {
        if (!file) {
            setError({ isOpen: true, message: 'Please upload a PDF file first.' });
            return;
        }

        if (file.type !== 'application/pdf' || file.size > MAX_FILE_SIZE) {
            setError({ isOpen: true, message: 'Invalid file. Please ensure it is a PDF and under 10MB.' });
            return;
        }

        setIsLoading(true);

        try {
            await httpChatService.uploadFile(file, config);
            alert("File Uploaded Successfully!");
            setFile(null); // Reset file on success
        } catch (err: any) {
            console.error(err);
            setError({ isOpen: true, message: err.message || 'Failed to upload file. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files);
    };

    const handleConfigChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setConfig(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <div className="config-page">
            <div className="config-container">
                <header className="config-header">
                    <h1>Configuration</h1>
                    <p>Setup your Knowledge Base and AI Model settings.</p>
                </header>

                <div className="config-grid">
                    {/* File Upload Section */}
                    <section className="upload-section">
                        <h2>Knowledge Base Upload</h2>
                        <div
                            className={`drop-zone ${dragActive ? 'active' : ''} ${file ? 'has-file' : ''}`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => inputRef.current?.click()}
                        >
                            <input
                                ref={inputRef}
                                type="file"
                                accept="application/pdf"
                                onChange={handleChange}
                                style={{ display: 'none' }}
                            />

                            {file ? (
                                <div className="file-preview">
                                    <div className="file-icon-pdf">PDF</div>
                                    <div className="file-info">
                                        <span className="file-name">{file.name}</span>
                                        <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                                    </div>
                                    <button
                                        className="remove-file-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setFile(null);
                                        }}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ) : (
                                <div className="upload-prompt">
                                    <div className="upload-icon">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                            <polyline points="17 8 12 3 7 8"></polyline>
                                            <line x1="12" y1="3" x2="12" y2="15"></line>
                                        </svg>
                                    </div>
                                    <h3>Click to upload or drag and drop</h3>
                                    <p>Only PDF files allowed (Max 10MB)</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Settings Section */}
                    <section className="settings-section">
                        <h2>Model Settings</h2>
                        <div className="settings-form">
                            <div className="form-group">
                                <label>LLM Provider</label>
                                <div className="select-wrapper">
                                    <select name="llmProvider" value={config.llmProvider} onChange={handleConfigChange}>
                                        <option value="openai">OpenAI</option>
                                        <option value="gemini">Google Gemini</option>
                                        <option value="azure">Azure OpenAI</option>
                                        <option value="anthropic">Anthropic Claude</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Embedding Model</label>
                                <div className="select-wrapper">
                                    <select name="embeddingModel" value={config.embeddingModel} onChange={handleConfigChange}>
                                        <option value="text-embedding-3-small">text-embedding-3-small</option>
                                        <option value="text-embedding-3-large">text-embedding-3-large</option>
                                        <option value="ada-002">text-embedding-ada-002</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Chat Model</label>
                                <div className="select-wrapper">
                                    <select name="chatModel" value={config.chatModel} onChange={handleConfigChange}>
                                        <option value="gpt-4o">GPT-4o</option>
                                        <option value="gpt-4-turbo">GPT-4 Turbo</option>
                                        <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group file-limit-info">
                                <label>File Size Limit</label>
                                <div className="readonly-value">10 MB</div>
                            </div>
                        </div>

                        <div className="actions">
                            <button
                                className="save-btn"
                                disabled={!file || isLoading}
                                onClick={handleSave}
                            >
                                {isLoading ? 'Uploading...' : 'Save Configuration'}
                            </button>
                        </div>
                    </section>
                </div>
            </div>

            <ErrorPopup
                isOpen={error.isOpen}
                message={error.message}
                onClose={() => setError({ ...error, isOpen: false })}
            />
        </div>
    );
}
