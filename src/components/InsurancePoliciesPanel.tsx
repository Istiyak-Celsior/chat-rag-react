import { useState } from 'react';
import type { Policy } from '../types/policy';
import InsurancePolicyCard from './InsurancePolicyCard';
import './InsurancePoliciesPanel.css';

const MOCK_POLICIES: Policy[] = [
    {
        id: '1',
        title: 'Comprehensive Health Shield',
        description: 'Complete medical coverage for you and your family, including hospitalization, critical illness, and post-care.',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        recommendedFor: 'Individuals & Families seeking full protection',
        keyBenefits: ['Cashless Hospitalization', 'Critical Illness Cover', 'No Claim Bonus', 'Free Annual Checkup'],
        price: 'From $29/mo',
        category: 'Health',
        badge: 'Best Value'
    },
    {
        id: '4',
        title: 'Elite Vehicle Protection',
        description: 'Premium car insurance with zero depreciation cover, roadside assistance, and engine protection.',
        imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
        recommendedFor: 'Car owners looking for comprehensive safety',
        keyBenefits: ['Zero Depreciation', '24/7 Roadside Assistance', 'Engine Protection', 'Personal Accident Cover'],
        price: 'From $45/mo',
        category: 'Vehicle',
        badge: 'Popular'
    },
    {
        id: '2',
        title: 'Family Floater Plan',
        description: 'One single policy to cover your entire family. Affordable premiums with extensive network hospitals.',
        imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80',
        recommendedFor: 'Families with children and elderly parents',
        keyBenefits: ['Covers up to 6 members', 'Maternity Benefits', 'Ayush Treatment', 'Restoration Benefit'],
        price: 'From $49/mo',
        category: 'Health'
    },
    {
        id: '3',
        title: 'Term Life Secure',
        description: 'Secure your family\'s financial future with high life cover at low premiums. Pure protection plan.',
        imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        recommendedFor: 'Breadwinners ensuring family safety',
        keyBenefits: ['High Sum Assured', 'Critical Illness Rider', 'Tax Benefits', 'Flexible Payout Options'],
        price: 'From $15/mo',
        category: 'Life',
        badge: 'Essential'
    },
    {
        id: '5',
        title: 'Travel Safe Global',
        description: 'Travel the world without worries. Covers flight delays, lost baggage, and medical emergencies abroad.',
        imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
        recommendedFor: 'Frequent flyers and holiday travelers',
        keyBenefits: ['Flight Delay Cover', 'Baggage Loss', 'Medical Emergency', 'Trip Cancellation'],
        price: 'From $10/trip',
        category: 'Travel'
    }
];

const CATEGORIES = ['All', 'Health', 'Vehicle', 'Life', 'Travel'];

export default function InsurancePoliciesPanel() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredPolicies = activeCategory === 'All'
        ? MOCK_POLICIES
        : MOCK_POLICIES.filter(p => p.category === activeCategory);

    return (
        <div className="policies-panel">
            {/* Hero Section */}
            <div className="panel-hero">
                <div className="hero-content">
                    <h1 className="hero-title">Protect What Matters Most</h1>
                    <p className="hero-subtitle">Personalized insurance recommendations powered by AI.</p>
                </div>
            </div>

            {/* Category Filters */}
            <div className="category-tabs">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Promo Banner */}
            <div className="promo-banner">
                <div className="promo-text">
                    <span className="promo-badge">Limited Offer</span>
                    <h3>Get 20% off on your first Health Policy</h3>
                    <p>Use code: <strong>CELSIOR20</strong></p>
                </div>
                <div className="promo-action">
                    <button>Claim Now</button>
                </div>
            </div>

            <div className="panel-header">
                <h2 className="panel-title">Recommended Plans</h2>
                <p className="panel-subtitle">{filteredPolicies.length} plans available for you</p>
            </div>

            <div className="policies-list">
                {filteredPolicies.map(policy => (
                    <InsurancePolicyCard key={policy.id} policy={policy} />
                ))}
            </div>

            {/* Trust Indicators */}
            <div className="trust-section">
                <div className="trust-item">
                    <div className="trust-icon">🛡️</div>
                    <h4>Trusted by Millions</h4>
                    <p>Over 2 million active policies secured.</p>
                </div>
                <div className="trust-item">
                    <div className="trust-icon">⚡</div>
                    <h4>Instant Claims</h4>
                    <p>Paperless claims processed in minutes.</p>
                </div>
                <div className="trust-item">
                    <div className="trust-icon">🎧</div>
                    <h4>24/7 Support</h4>
                    <p>Expert assistance whenever you need it.</p>
                </div>
            </div>
        </div>
    );
}
