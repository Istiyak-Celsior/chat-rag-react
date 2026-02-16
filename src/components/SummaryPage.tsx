import { useRef } from 'react';
import type { Question } from '../types/questionnaire';
import { useQuestionnaireStore } from '../store/questionnaireStore';
import './SummaryPage.css';

interface SummaryPageProps {
    questions: Question[];
}

export default function SummaryPage({ questions }: SummaryPageProps) {
    const { answers, setQuestionIndex, clearAnswers } = useQuestionnaireStore();
    const listRef = useRef<HTMLDivElement>(null);

    const handleEdit = (index: number) => {
        setQuestionIndex(index);
    };

    const handleSubmit = () => {
        const payload = questions
            .filter(q => q.type !== 'section_intro')
            .map(q => ({
                id: q.id,
                question: q.question,
                answer: answers[q.id] ?? null
            }));

        const jsonString = JSON.stringify(payload, null, 2);
        console.log('Final Payload:', payload);
        alert(`Submission Payload:\n${jsonString}`);

        clearAnswers();
        setQuestionIndex(0);
    };

    // Group questions by section
    const sections = questions.reduce((acc, q) => {
        if (q.type === 'section_intro') {
            acc.push({
                id: q.id,
                title: q.question,
                image: q.backgroundImage,
                questions: []
            });
        } else if (acc.length > 0) {
            acc[acc.length - 1].questions.push(q);
        }
        return acc;
    }, [] as { id: string; title: string; image?: string; questions: Question[] }[]);

    return (
        <div className="summary-page-container">
            <div className="summary-hero">
                <div className="hero-content">
                    <h1 className="hero-title">All Done!</h1>
                    <p className="hero-subtitle">You've completed your health profile. Please review your answers below.</p>
                </div>
                <div className="hero-overlay"></div>
            </div>

            <main className="summary-content">
                <div className="answers-scroll-container" ref={listRef}>
                    {sections.length === 0 ? (
                        <div className="empty-state">No answers recorded yet.</div>
                    ) : (
                        sections.map((section) => (
                            <div key={section.id} className="summary-section">
                                <div
                                    className="section-banner"
                                    style={{ backgroundImage: section.image ? `url(${section.image})` : undefined }}
                                >
                                    <div className="section-banner-overlay"></div>
                                    <h2 className="section-banner-title">{section.title}</h2>
                                </div>

                                <div className="section-grid">
                                    {section.questions.map((q) => {
                                        const originalIndex = questions.findIndex(orig => orig.id === q.id);
                                        const answer = answers[q.id];
                                        const displayValue = Array.isArray(answer)
                                            ? answer.join(', ')
                                            : String(answer ?? 'Not Answered');

                                        return (
                                            <div key={q.id} className="summary-card">
                                                <div className="card-header">
                                                    <span className="card-category">{q.headerText || section.title}</span>
                                                    <button
                                                        className="edit-icon-btn"
                                                        onClick={() => handleEdit(originalIndex)}
                                                        aria-label="Edit answer"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                                        </svg>
                                                    </button>
                                                </div>
                                                <h3 className="card-question">{q.question}</h3>
                                                <div className="card-answer">
                                                    {displayValue}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>

            <footer className="summary-footer">
                <div className="footer-actions">
                    <button className="action-btn secondary" onClick={clearAnswers}>
                        Restart
                    </button>
                    <button className="action-btn primary" onClick={handleSubmit}>
                        Submit Assessment
                    </button>
                </div>
            </footer>
        </div>
    );
}
