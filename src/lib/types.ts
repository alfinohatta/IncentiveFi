export interface NavLink {
    name: string;
    href: string;
}

export interface Service {
    icon: React.ReactNode;
    title: string;
    description: string;
    imageId: string;
}

export interface Claim {
    id: number;
    title: string;
    platform: string;
    value: string;
    imageId: string;
    type: 'staking' | 'airdrops' | 'lp';
}

export interface PricingTier {
    name: string;
    price: string;
    priceSuffix?: string;
    description: string;
    features: string[];
    cta: string;
    isFeatured?: boolean;
}

export interface Testimonial {
    name: string;
    title: string;
    quote: string;
    imageId: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}
