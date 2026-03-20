-- GOLF CHARITY PLATFORM - DATABASE SCHEMA
-- Execute this in the Supabase SQL Editor

-- 1. Create SCORES table
CREATE TABLE scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  score INTEGER CHECK (score >= 1 AND score <= 45),
  date TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable RLS (Row Level Security)
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;

-- 3. Policies for user access
CREATE POLICY "Users can view their own scores"
  ON scores FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own scores"
  ON scores FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 4. Create CHARITIES table
CREATE TABLE charities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  min_contribution INTEGER DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Insert initial sample charities
INSERT INTO charities (name, description, logo_url) VALUES
('Save the Children', 'Providing health care, education, and protection for kids.', 'https://example.com/save-children.png'),
('Ocean Cleanup', 'Developing technologies to rid the world''s oceans of plastic.', 'https://example.com/ocean-cleanup.png'),
('Golf for Good', 'Supporting youth development through golf education.', 'https://example.com/golf-good.png');

-- 6. Create PROFILES table (extending auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  charity_id UUID REFERENCES charities(id),
  subscription_status TEXT DEFAULT 'inactive',
  contribution_percentage INTEGER DEFAULT 10,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Enable RLS for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- 8. Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
