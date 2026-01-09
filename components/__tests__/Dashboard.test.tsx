import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import Dashboard from '../Dashboard';
import { supabase } from '../../supabase';
import { mockFollowUps, mockUser } from '../../test/mocks';

// Helper to setup mock responses
const setupSupabaseMock = (followUps = mockFollowUps) => {
    vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        order: vi.fn().mockResolvedValue({ data: followUps, error: null }),
        insert: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
        single: vi.fn(),
        then: vi.fn(),
        // @ts-ignore
        url: new URL('http://localhost'),
        headers: {},
    });
};

// We need to mock the supabase module similarly to App.test.tsx
// But since we are testing Dashboard directly, we might rely on it being mocked globally or re-mock it.
// To handle the module mock cleanly, we should repeat the mock definition or use a setup file.
// For now, repeating inline for isolation.

vi.mock('../../supabase', () => ({
    supabase: {
        auth: {
            getSession: vi.fn().mockResolvedValue({
                data: {
                    session: {
                        user: {
                            id: 'user-123',
                            email: 'test@example.com',
                            user_metadata: { full_name: 'Test User' }
                        }
                    }
                },
                error: null
            }),
            signOut: vi.fn(),
        },
        from: vi.fn(),
    }
}));

describe('Dashboard', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders stats and list with data', async () => {
        setupSupabaseMock(mockFollowUps);

        render(
            <MemoryRouter>
                <Dashboard
                    followUps={mockFollowUps}
                    onAdd={vi.fn()}
                    onSelect={vi.fn()}
                    onSettings={vi.fn()}
                    onRefresh={vi.fn()}
                />
            </MemoryRouter>
        );

        // Check if loading state finishes (if any explicit loader) or data appears.
        // Dashboard fetches data on mount.

        await waitFor(() => {
            expect(screen.getByText('Call Client A')).toBeInTheDocument();
            expect(screen.getByText('Email Vendor B')).toBeInTheDocument();
        });

        // Check stats (assuming logic calculates counts)
        // DashboardStats shows "Upcoming", "Overdue", etc.
        expect(screen.getByText('Upcoming')).toBeInTheDocument();
        // If DashboardStats shows numbers, check for them.
        // e.g. "1 Pending"
    });

    it('shows empty state when no follow-ups', async () => {
        setupSupabaseMock([]);

        render(
            <MemoryRouter>
                <Dashboard
                    followUps={[]}
                    onAdd={vi.fn()}
                    onSelect={vi.fn()}
                    onSettings={vi.fn()}
                    onRefresh={vi.fn()}
                />
            </MemoryRouter>
        );

        await waitFor(() => {
            // Adjust message based on EmptyState component
            expect(screen.getByText(/No follow-ups yet/i)).toBeInTheDocument();
        });
    });
});
