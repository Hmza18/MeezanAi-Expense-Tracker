-- Enable UUID extension (usually already on in Supabase)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users: rely on Supabase Auth; profile extension only if needed for display name
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  locale TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories (seed data)
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_ar TEXT,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  icon TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Transactions
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  amount_bhd DECIMAL(12, 3) NOT NULL CHECK (amount_bhd >= 0),
  original_amount_text TEXT,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  category_slug TEXT,
  merchant TEXT,
  note TEXT,
  date_iso DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Goals (optional for V1: table only, no UI)
CREATE TABLE IF NOT EXISTS public.goals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  target_bhd DECIMAL(12, 3) NOT NULL,
  current_bhd DECIMAL(12, 3) DEFAULT 0,
  deadline DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_transactions_user_date ON public.transactions(user_id, date_iso DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_user_type ON public.transactions(user_id, type);
CREATE INDEX IF NOT EXISTS idx_transactions_user_category ON public.transactions(user_id, category_id);

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Categories are readable by authenticated users" ON public.categories FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can CRUD own transactions" ON public.transactions
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own goals" ON public.goals
  FOR ALL USING (auth.uid() = user_id);

-- Seed categories (examples)
INSERT INTO public.categories (slug, name_en, name_ar, type, sort_order) VALUES
  ('food', 'Food & Dining', 'طعام ومطاعم', 'expense', 1),
  ('transport', 'Transport', 'مواصلات', 'expense', 2),
  ('shopping', 'Shopping', 'تسوق', 'expense', 3),
  ('bills', 'Bills & Utilities', 'فواتير وخدمات', 'expense', 4),
  ('health', 'Health', 'صحة', 'expense', 5),
  ('other_expense', 'Other', 'أخرى', 'expense', 99),
  ('salary', 'Salary', 'راتب', 'income', 1),
  ('freelance', 'Freelance', 'عمل حر', 'income', 2),
  ('other_income', 'Other', 'أخرى', 'income', 99)
ON CONFLICT (slug) DO NOTHING;
