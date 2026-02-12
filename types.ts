
export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  benefits: string[];
}

export interface PricingPlan {
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  role: string;
  initials: string;
}
