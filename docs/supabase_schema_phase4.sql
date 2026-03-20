-- PHASE 4: DRAW & WINNER TABLES
CREATE TABLE draws (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  draw_date TIMESTAMPTZ DEFAULT NOW(),
  winning_number INTEGER,
  total_prize_pool NUMERIC(12, 2),
  status TEXT DEFAULT 'simulated', -- simulated, published
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE winners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  draw_id UUID REFERENCES draws(id),
  user_id UUID REFERENCES auth.users(id),
  match_type INTEGER, -- 3, 4, 5
  prize_amount NUMERIC(12, 2),
  proof_url TEXT,
  verification_status TEXT DEFAULT 'pending', -- pending, approved, rejected
  payment_status TEXT DEFAULT 'unpaid', -- unpaid, paid
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published draws" ON draws FOR SELECT USING (status = 'published');
CREATE POLICY "Users can view their own winnings" ON winners FOR SELECT USING (auth.uid() = user_id);

-- ADMIN POLICIES
CREATE POLICY "Admins can manage draws" ON draws FOR ALL 
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can manage winners" ON winners FOR ALL 
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can view all draws" ON draws FOR SELECT
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can view all winners" ON winners FOR SELECT
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
