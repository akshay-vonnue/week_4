import { describe, it, expect } from 'vitest'
import { formatDate } from './date'

describe("date format test", () => {
    it("format DD/MM/YYYY", () => {
        expect(formatDate(new Date(2026, 4, 15), `DD/MM/YYYY`)).toBe(`15/05/2026`);
    })

    it("format YYYY-MM-DD", () => {
        expect(formatDate(new Date(2026, 4, 15), `YYYY-MM-DD`)).toBe(`2026-05-15`);
    })

    it('format Month DD, YYYY', () => {
        expect(formatDate(new Date(2026, 4, 15), 'Month DD, YYYY')).toBe('May 15, 2026');
    });

    it('format leap year', () => {
        expect(formatDate(new Date(2024, 1, 29), 'YYYY-MM-DD')).toBe('2024-02-29');
    });

    it('format December 31', () => {
        expect(formatDate(new Date(2025, 11, 31), 'DD/MM/YYYY')).toBe('31/12/2025');
    });

    it('format relative time', () => {
        const pastDate = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000);
        expect(formatDate(pastDate, 'relative')).toBe('6 days ago');
    });

    it('returns error for invalid date', () => {
        expect(formatDate('not-a-date', 'YYYY-MM-DD')).toBe('Invalid Date');
    });

    it('returns error message for unsupported format', () => {
        expect(formatDate(new Date(2026, 4, 15), 'INVALID_FORMAT')).toBe('Invalid Format');
    });

})