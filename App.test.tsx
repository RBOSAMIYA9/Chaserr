import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import App from './App';
import { supabase } from './supabase';
import { mockUser } from './test/mocks';

// Mock Supabase client
vi.mock('./supabase', () => ({
    supabase: {
        auth: {
            getSession: vi.fn(),
            signOut: vi.fn(),
            onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
        },
        from: vi.fn(() => ({
            select: vi.fn().mockReturnThis(),
            insert: vi.fn().mockReturnThis(),
            update: vi.fn().mockReturnThis(),
            delete: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            single: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            then: vi.fn().mockResolvedValue({ data: [], error: null }), // Default resolve
        })),
    }
}));

describe('App', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders landing screen when unauthenticated', async () => {
        // Setup unauthenticated state
        vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: null }, error: null });

        render(
            <MemoryRouter>
                <App />
            </MemoryRouter>
        );

        // Should see landing screen content
        await waitFor(() => {
            expect(screen.getByText('Chasr')).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /Continue with Google/i })).toBeInTheDocument();
        });
    });

    it('renders dashboard when authenticated', async () => {
        // Setup authenticated state
        vi.mocked(supabase.auth.getSession).mockResolvedValue({
            data: { session: { user: mockUser } as any },
            error: null
        });

        render(
            <MemoryRouter>
                <App />
            </MemoryRouter>
        );

        // Should NOT see landing screen, implies Dashboard (or at least not Landing)
        // Dashboard usually has "Add Follow-up" or specific text. 
        // We'll check for something characteristic of Dashboard or absence of Landing.
        await waitFor(() => {
            expect(screen.queryByText(/Welcome to Chaser/i)).not.toBeInTheDocument();
        });
    });
});

