import { describe, it, expect } from 'vitest';
import { formatCurrency, generatePagination } from './utils';

describe('formatCurrency', () => {
  it('converts cents to dollars', () => {
    expect(formatCurrency(1234)).toBe('$12.34');
  });
});

describe('generatePagination', () => {
  it('shows all pages when there are 7 or fewer', () => {
    expect(generatePagination(1, 5)).toEqual([1, 2, 3, 4, 5]);
  });
  it('shows neighbours in the middle', () => {
    expect(generatePagination(5, 10)).toEqual([1, '...', 4, 5, 6, '...', 10]);
  });
});