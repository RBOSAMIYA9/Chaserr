# Supabase Setup Instructions

## 1. Create a Project
1. Go to [Supabase](https://supabase.com/) and create a new project.
2. Note your `Project URL` and `anon public` key.
3. Update your `.env` file with these values:
   ```env
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

## 2. Authentication
1. In your Supabase Dashboard, go to **Authentication > Providers**.
2. Enable **Google**.
3. You will need to set up a Google Cloud Project to get the `Client ID` and `Client Secret`.
   - Creating a Google Cloud Project: https://supabase.com/docs/guides/auth/social-login/auth-google
4. Add the **Authorized Redirect URI** from Supabase to your Google Cloud Console.
5. Save the Google credentials in Supabase.

## 3. Database Schema
Run the following SQL in your Supabase **SQL Editor** to create the required table:

```sql
-- Create follow_ups table
create table follow_ups (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) not null,
  title text not null,
  contact text,
  date timestamptz not null,
  method text check (method in ('call', 'whatsapp', 'email')) not null,
  notes text,
  status text check (status in ('pending', 'completed', 'no-response', 'rescheduled')) default 'pending',
  priority boolean default false,
  stage text,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table follow_ups enable row level security;

-- Create policies
create policy "Users can view their own follow-ups"
  on follow_ups for select
  using (auth.uid() = user_id);

create policy "Users can insert their own follow-ups"
  on follow_ups for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own follow-ups"
  on follow_ups for update
  using (auth.uid() = user_id);

create policy "Users can delete their own follow-ups"
  on follow_ups for delete
  using (auth.uid() = user_id);
```

## 4. Verification
1. Restart your development server: `npm run dev`
2. Click "Sign in with Google".
3. Once logged in, try adding a follow-up task.
