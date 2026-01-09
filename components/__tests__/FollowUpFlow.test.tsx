import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import App from '../../App';
import { supabase } from '../../supabase';
import { mockFollowUps } from '../../test/mocks';

// Mock Supabase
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
            onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
        },
        from: vi.fn(),
    }
}));

describe('FollowUp Flow', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('can navigate to add follow up', async () => {
        const user = userEvent.setup();
        // Setup initial auth and data state for App
        vi.mocked(supabase.auth.getSession).mockResolvedValue({
            data: { session: { user: { id: 'user-123' } } as any },
            error: null
        });

        vi.mocked(supabase.from).mockReturnValue({
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockResolvedValue({ data: [], error: null }),
            insert: vi.fn().mockResolvedValue({ data: null, error: null }),
            then: vi.fn().mockResolvedValue({ data: [], error: null }),
            // @ts-ignore
            url: new URL('http://localhost'), headers: {},
        } as any);

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        // App renders Dashboard. Find Add button (FAB or EmptyState).
        // Since list empty, EmptyState shows.
        const addButton = await screen.findByRole('button', { name: /Add Follow-up/i });
        await user.click(addButton);

        // Should see Add Follow-up form
        await waitFor(() => {
            expect(screen.getByText(/New Follow-up/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
        });
    });

    it('can view detail of a follow up', async () => {
        const user = userEvent.setup();
        const followUp = mockFollowUps[0];

        vi.mocked(supabase.auth.getSession).mockResolvedValue({
            data: { session: { user: { id: 'user-123' } } as any },
            error: null
        });

        vi.mocked(supabase.from).mockReturnValue({
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            single: vi.fn().mockResolvedValue({ data: followUp, error: null }),
            order: vi.fn().mockResolvedValue({ data: [followUp], error: null }),
            delete: vi.fn(),
            update: vi.fn(),
            // @ts-ignore
            url: new URL('http://localhost'), headers: {},
        } as any);

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        // Dashboard renders with data.
        const title = await screen.findByText(followUp.title);
        const item = title.closest('[role="button"]'); // find the clickable row
        fireEvent.click(item!);

        // Should navigate to detail
        await waitFor(() => {
            expect(screen.getByText('Mark as Done')).toBeInTheDocument();
        });
    });
});
