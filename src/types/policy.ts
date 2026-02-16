export interface Policy {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    recommendedFor: string;
    keyBenefits: string[];
    price?: string;
    category: 'Health' | 'Vehicle' | 'Life' | 'Travel' | 'Home';
    badge?: string;
}
