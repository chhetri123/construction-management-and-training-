export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQ {
  _id?: string;
  title: string;
  faqs: FAQItem[];
  createdAt?: string;
  updatedAt?: string;
}
