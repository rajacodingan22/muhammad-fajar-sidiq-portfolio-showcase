import type { CertificateItem } from '../data/portfolioData';

export function nextCarouselStart(current: number, total: number, visibleCount: number): number {
  if (total <= visibleCount) return 0;
  return (current + 1) % total;
}

export function prevCarouselStart(current: number, total: number, visibleCount: number): number {
  if (total <= visibleCount) return 0;
  return (current - 1 + total) % total;
}

export function getWindowItems<T>(items: readonly T[], start: number, visibleCount: number): T[] {
  if (items.length === 0) return [];
  const count = Math.min(visibleCount, items.length);
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(items[(start + i) % items.length]);
  }
  return result;
}

export function filterCertificatesByCategory(
  certificates: readonly CertificateItem[],
  category: 'All' | CertificateItem['category']
): CertificateItem[] {
  if (category === 'All') return [...certificates];
  return certificates.filter((item) => item.category === category);
}

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInput, string>>;
}

export function validateContactForm(input: ContactInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactInput, string>> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
