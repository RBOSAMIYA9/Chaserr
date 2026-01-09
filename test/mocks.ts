import { vi } from 'vitest';

export const mockUser = {
    id: 'user-123',
    email: 'test@example.com',
    user_metadata: { full_name: 'Test User' },
    app_metadata: {},
    aud: 'authenticated',
    created_at: '',
};

export const mockFollowUps = [
    {
        id: '1',
        title: 'Call Client A',
        description: 'Discuss contract renewal',
        date: '2026-01-10',
        type: 'Call',
        status: 'Pending',
        user_id: 'user-123'
    },
    {
        id: '2',
        title: 'Email Vendor B',
        description: 'Request quote',
        date: '2026-01-12',
        type: 'Email',
        status: 'Completed',
        outcome: 'Successful',
        user_id: 'user-123'
    }
];

// Reusable Supabase mock factory
export const createSupabaseMock = (overrides: any = {}) => {
    return {
        auth: {
            getSession: vi.fn().mockResolvedValue({ data: { session: null }, error: null }),
            signOut: vi.fn(),
            onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
            ...overrides.auth,
        },
        from: vi.fn(() => ({
            select: vi.fn().mockReturnThis(),
            insert: vi.fn().mockReturnThis(),
            update: vi.fn().mockReturnThis(),
            delete: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            single: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            then: vi.fn().mockResolvedValue({ data: [], error: null }),
            ...overrides.fromResult,
        })),
        ...overrides,
    };
};
