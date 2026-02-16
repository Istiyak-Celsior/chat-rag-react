import type { Policy } from '../types/policy';
import './InsurancePolicyCard.css';

interface Props {
    policy: Policy;
}

export default function InsurancePolicyCard({ policy }: Props) {
    return (
        <div className="policy-card">
            {policy.badge && <span className="policy-badge">{policy.badge}</span>}
            <div className="policy-image-container">
                <img src={policy.imageUrl} alt={policy.title} className="policy-image" />
                {policy.price && <div className="policy-price">{policy.price}</div>}
            </div>
            <div className="policy-content">
                <h3 className="policy-title">{policy.title}</h3>
                <p className="policy-description">{policy.description}</p>

                <div className="policy-section">
                    <span className="section-label">Recommended For:</span>
                    <p className="section-text">{policy.recommendedFor}</p>
                </div>

                <div className="policy-section">
                    <span className="section-label">Key Benefits:</span>
                    <ul className="benefits-list">
                        {policy.keyBenefits.map((benefit, index) => (
                            <li key={index} className="benefit-item">
                                <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>

                <button className="view-details-btn">View Details</button>
            </div>
        </div>
    );
}
