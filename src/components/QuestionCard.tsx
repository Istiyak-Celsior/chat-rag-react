import { useEffect, useRef, useState } from 'react';
import type { Question } from '../types/questionnaire';
import { useQuestionnaireStore } from '../store/questionnaireStore';
import './QuestionCard.css';

interface QuestionCardProps {
    question: Question;
    onContinue?: () => void;
    onFocusChange?: (hasFocus: boolean) => void;
    isTransitioning?: boolean;
}

export default function QuestionCard({ question, onContinue, onFocusChange, isTransitioning }: QuestionCardProps) {
    const { answers, setAnswer } = useQuestionnaireStore();
    const currentAnswer = answers[question.id];
    const [focusedIndex, setFocusedIndex] = useState(0);
    const [hasFocus, setHasFocus] = useState(false);
    const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const handleSelect = (value: string | boolean) => {
        setAnswer({ questionId: question.id, value });
        // Removed auto-continue to strictly allow manual continue or Enter key
    };

    const handleTextChange = (value: string) => {
        setAnswer({ questionId: question.id, value });
    };

    const handleTextKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (onContinue) onContinue();
        }
    };

    const handleMultiSelect = (value: string) => {
        const currentSelected = (currentAnswer as string[]) || [];
        if (currentSelected.includes(value)) {
            setAnswer({
                questionId: question.id,
                value: currentSelected.filter(item => item !== value)
            });
        } else {
            setAnswer({
                questionId: question.id,
                value: [...currentSelected, value]
            });
        }
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            // Ignore arrow navigation when typing in text input
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
                return;
            }

            if (question.type === 'section_intro' || question.type === 'text') {
                // For section intro, Enter simply continues
                if (e.key === 'Enter' && !isTransitioning && onContinue) {
                    e.preventDefault();
                    onContinue();
                }
                return;
            }

            const optionCount = question.type === 'yes_no' ? 2 : (question.options?.length || 0);

            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                setFocusedIndex((prev) => (prev + 1) % optionCount);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                setFocusedIndex((prev) => (prev - 1 + optionCount) % optionCount);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (isTransitioning) return;

                // Trigger selection
                optionRefs.current[focusedIndex]?.click();

                // Auto-continue for options when Enter is pressed
                if (onContinue && question.type !== 'multi_choice') {
                    // Slight delay to allow state update from click
                    setTimeout(() => {
                        onContinue();
                    }, 50);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [focusedIndex, question.type, question.options]);

    // Auto-focus logic
    useEffect(() => {
        setFocusedIndex(0);
        if (question.type === 'text') {
            setTimeout(() => {
                const textInput = document.querySelector('.text-input') as HTMLInputElement;
                if (textInput) {
                    textInput.focus();
                    // Ensure focus isn't lost
                    const preventBlur = () => {
                        // Only prevent blur if clicking outside won't interfere with essential UI
                        // For now we just re-focus if focus is lost to body or similar
                        if (document.activeElement === document.body) {
                            textInput.focus();
                        }
                    };
                    textInput.addEventListener('blur', preventBlur);
                    return () => textInput.removeEventListener('blur', preventBlur);
                }
                setHasFocus(true);
                onFocusChange?.(true);
            }, 100);
        } else if (question.type !== 'section_intro') {
            setTimeout(() => {
                optionRefs.current[0]?.focus();
                setHasFocus(true);
                onFocusChange?.(true);
            }, 100);
        } else {
            setHasFocus(false);
            onFocusChange?.(false);
        }
    }, [question.id, question.type, onFocusChange]);

    const getFeedbackMessage = () => {
        if (question.type === 'section_intro') return null;

        if (question.type === 'text') {
            return `Typed: ${currentAnswer || '(typing...)'} • Press Enter to continue`;
        }

        if (currentAnswer !== undefined && currentAnswer !== '') {
            if (Array.isArray(currentAnswer)) {
                return `Selected: ${currentAnswer.join(', ')} • Press Enter to continue`;
            }
            return `Selected: ${currentAnswer === true ? 'Yes' : currentAnswer === false ? 'No' : currentAnswer}`;
        }

        // Show focused item if no answer yet
        if (question.type === 'yes_no') {
            return `Focused: ${focusedIndex === 0 ? 'Yes' : 'No'} • Press Enter to select`;
        }
        if (question.options) {
            return `Focused: ${question.options[focusedIndex]} • Press Enter to select`;
        }

        return null;
    };

    if (question.type === 'section_intro') {
        return (
            <div className="question-card section-intro">
                <h2 className="section-title">{question.question}</h2>
                <p className="section-guide">Please answer the following questions to help us understand you better.</p>
                {isTransitioning && (
                    <div className="loading-overlay">
                        <div className="spinner-border"></div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="question-card">
            <div className="card-header">
                <h2 className="question-text">{question.question}</h2>
                {isTransitioning && (
                    <div className="transition-loader">
                        <div className="mini-spinner"></div>
                        <span>Loading next question...</span>
                    </div>
                )}
            </div>

            <div className="options-container">
                {question.type === 'yes_no' && (
                    <div className="yes-no-options">
                        <button
                            ref={(el) => { optionRefs.current[0] = el; }}
                            className={`option-btn ${currentAnswer === true ? 'selected' : ''} ${focusedIndex === 0 ? 'focused' : ''}`}
                            onClick={() => handleSelect(true)}
                            tabIndex={focusedIndex === 0 ? 0 : -1}
                        >
                            Yes
                        </button>
                        <button
                            ref={(el) => { optionRefs.current[1] = el; }}
                            className={`option-btn ${currentAnswer === false ? 'selected' : ''} ${focusedIndex === 1 ? 'focused' : ''}`}
                            onClick={() => handleSelect(false)}
                            tabIndex={focusedIndex === 1 ? 0 : -1}
                        >
                            No
                        </button>
                    </div>
                )}

                {question.type === 'single_choice' && question.options && (
                    <div className="single-choice-options">
                        {question.options.map((option, index) => (
                            <button
                                key={option}
                                ref={(el) => { optionRefs.current[index] = el; }}
                                className={`option-btn ${currentAnswer === option ? 'selected' : ''} ${focusedIndex === index ? 'focused' : ''}`}
                                onClick={() => handleSelect(option)}
                                tabIndex={focusedIndex === index ? 0 : -1}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                )}

                {question.type === 'multi_choice' && question.options && (
                    <div className="multi-choice-options">
                        {question.options.map((option, index) => (
                            <button
                                key={option}
                                ref={(el) => { optionRefs.current[index] = el; }}
                                className={`option-btn checkbox ${Array.isArray(currentAnswer) && currentAnswer.includes(option) ? 'selected' : ''} ${focusedIndex === index ? 'focused' : ''}`}
                                onClick={() => handleMultiSelect(option)}
                                tabIndex={focusedIndex === index ? 0 : -1}
                            >
                                <span className="checkbox-icon">
                                    {Array.isArray(currentAnswer) && currentAnswer.includes(option) ? '✓' : ''}
                                </span>
                                {option}
                            </button>
                        ))}
                    </div>
                )}

                {question.type === 'text' && (
                    <div className="text-input-container">
                        <input
                            type="text"
                            className="text-input"
                            value={(currentAnswer as string) || ''}
                            onChange={(e) => handleTextChange(e.target.value)}
                            onKeyDown={handleTextKeyDown}
                            placeholder="Type your answer here..."
                        />
                    </div>
                )}
            </div>

            {hasFocus && question.type !== 'section_intro' && (
                <div className="keyboard-hint">
                    <span className="hint-icon">⌨️</span>
                    {getFeedbackMessage()}
                </div>
            )}
        </div>
    );
}
