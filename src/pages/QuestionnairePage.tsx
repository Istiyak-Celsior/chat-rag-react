import { useRef, useEffect, useState } from 'react';
import { useQuestions } from '../hooks/useQuestions';
import { useQuestionnaireStore } from '../store/questionnaireStore';
import QuestionCard from '../components/QuestionCard';
import SummaryPage from '../components/SummaryPage';
import './QuestionnairePage.css';

export default function QuestionnairePage() {
    const { data: questions, isLoading, error } = useQuestions();
    const pageRef = useRef<HTMLDivElement>(null);
    const [showExitModal, setShowExitModal] = useState(false);
    const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);

    const [isTransitioning, setIsTransitioning] = useState(false);

    const {
        currentQuestionIndex,
        answers,
        nextQuestion,
        prevQuestion,
        submitQuestionnaire,
        isSubmitted
    } = useQuestionnaireStore();

    useEffect(() => {
        if (questions && questions[currentQuestionIndex]?.backgroundImage && pageRef.current) {
            pageRef.current.style.backgroundImage = `url(${questions[currentQuestionIndex].backgroundImage})`;
        }
    }, [currentQuestionIndex, questions]);

    // Check submission status early
    if (isSubmitted && questions) {
        return <SummaryPage questions={questions} />;
    }

    if (isLoading) return <div className="loading-screen"><div className="spinner"></div></div>;
    if (error) return <div className="error-screen">Failed to load content</div>;
    if (!questions) return null;

    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion && isSubmitted) return <SummaryPage questions={questions} />; // Fallback if index out of bounds but submitted
    if (!currentQuestion) return null;
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    const hasAnsweredCurrent =
        currentQuestion?.type === 'section_intro' ||
        isKeyboardFocused ||
        (answers[currentQuestion?.id] !== undefined && answers[currentQuestion?.id] !== '' &&
            (Array.isArray(answers[currentQuestion?.id]) ? (answers[currentQuestion?.id] as string[]).length > 0 : true));

    const handleNext = async () => {
        setIsTransitioning(true);
        // minimal delay to show transition
        await new Promise(resolve => setTimeout(resolve, 800));

        if (isLastQuestion) {
            submitQuestionnaire();
        } else {
            nextQuestion();
        }
        setIsTransitioning(false);
    };

    const handleExit = () => {
        const hasProgress = Object.keys(answers).length > 0;

        if (hasProgress) {
            setShowExitModal(true);
        } else {
            const confirmExit = () => {
                window.location.href = 'http://localhost:3002/insurance/dashboard';
            };
            confirmExit();
        }
    };

    const confirmExit = () => {
        window.location.href = 'http://localhost:3002/insurance/dashboard';
    };

    const cancelExit = () => {
        setShowExitModal(false);
    };



    return (
        <div className="questionnaire-page" ref={pageRef}>
            <div className="overlay"></div>

            <div className="content-wrapper">
                <header className="questionnaire-header">
                    <button
                        className="exit-btn"
                        onClick={handleExit}
                        title="Exit Questionnaire"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                    <div className="step-indicator">
                        <span className="step-count">0{currentQuestionIndex + 1}</span>
                        <span className="step-total">/ 0{questions.length}</span>
                    </div>
                    {currentQuestion?.headerText && (
                        <h1 className="header-title">{currentQuestion.headerText}</h1>
                    )}
                    <div className="progress-bar-container">
                        <div
                            className="progress-fill"
                            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                        />
                    </div>
                </header>

                <main className="wizard-main">
                    <QuestionCard
                        question={currentQuestion}
                        onContinue={handleNext}
                        onFocusChange={setIsKeyboardFocused}
                        isTransitioning={isTransitioning}
                    />

                    <div className="navigation-controls">
                        <button
                            className="nav-btn prev"
                            onClick={prevQuestion}
                            disabled={currentQuestionIndex === 0 || isTransitioning}
                        >
                            Back
                        </button>
                        <button
                            className="nav-btn save-exit"
                            onClick={confirmExit}
                            disabled={isTransitioning}
                        >
                            Save & Exit
                        </button>
                        <button
                            className="nav-btn next"
                            onClick={handleNext}
                            disabled={!hasAnsweredCurrent || isTransitioning}
                        >
                            {isTransitioning ? (
                                <span className="btn-loader">
                                    <span className="spinner-mini"></span> Wait...
                                </span>
                            ) : (
                                isLastQuestion ? 'Complete' : 'Continue'
                            )}
                        </button>
                    </div>
                </main>
            </div>

            {/* Custom Exit Confirmation Modal */}
            {showExitModal && (
                <div className="modal-backdrop" onClick={cancelExit}>
                    <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-icon">
                            <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" stroke="#f59e0b" strokeWidth="2" />
                                <path d="M12 8v4M12 16h.01" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h2 className="modal-title">Exit Questionnaire?</h2>
                        <p className="modal-message">
                            You have made progress on this questionnaire. Are you sure you want to exit?
                            Your progress will be lost.
                        </p>
                        <div className="modal-actions">
                            <button className="modal-btn cancel" onClick={cancelExit}>
                                Cancel
                            </button>
                            <button className="modal-btn confirm" onClick={confirmExit}>
                                Exit Anyway
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
