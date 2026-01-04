
export type FollowUpMethod = 'call' | 'whatsapp' | 'email';
export type FollowUpStatus = 'pending' | 'completed' | 'no-response' | 'rescheduled';

export interface FollowUp {
  id: string;
  user_id: string;
  title: string;
  contact?: string;
  date: string;
  method: FollowUpMethod;
  notes?: string;
  status: FollowUpStatus;
  priority: boolean;
  created_at: string;
  deal_value?: number;
  stage?: string;
}

export type ViewState = 'landing' | 'dashboard' | 'add' | 'detail' | 'settings';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
}
