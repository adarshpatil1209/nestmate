-- Enable RLS on all tables
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE listing_unlocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE visit_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- USERS table
CREATE POLICY "users read own" ON users
FOR SELECT USING (id = auth.uid());

CREATE POLICY "users update own" ON users
FOR UPDATE USING (id = auth.uid());

CREATE POLICY "users insert own" ON users
FOR INSERT WITH CHECK (id = auth.uid());

-- LISTINGS: public read live only
CREATE POLICY "public read live listings" ON listings
FOR SELECT USING (
  status = 'live' OR landlord_id = auth.uid()
);

CREATE POLICY "landlord insert listing" ON listings
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "landlord update own listing" ON listings
FOR UPDATE USING (landlord_id = auth.uid());

CREATE POLICY "landlord delete own listing" ON listings
FOR DELETE USING (landlord_id = auth.uid());

-- LISTING_UNLOCKS: student sees own only
CREATE POLICY "student read own unlocks" 
ON listing_unlocks
FOR SELECT USING (student_id = auth.uid());

CREATE POLICY "insert unlock" ON listing_unlocks
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- REVIEWS: public read, insert if verified unlock
CREATE POLICY "public read reviews" ON reviews
FOR SELECT USING (true);

CREATE POLICY "verified review insert" ON reviews
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM listing_unlocks lu
    WHERE lu.student_id = auth.uid()
    AND lu.listing_id = reviews.listing_id
  )
);

-- TRANSACTIONS: own only
CREATE POLICY "own transactions" ON transactions
FOR SELECT USING (user_id = auth.uid());

-- LEADS: student or landlord of that lead
CREATE POLICY "own leads" ON leads
FOR SELECT USING (
  student_id = auth.uid() OR 
  landlord_id = auth.uid()
);

-- NOTIFICATIONS: own only
CREATE POLICY "own notifications" ON notifications
FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "mark read" ON notifications
FOR UPDATE USING (user_id = auth.uid());

-- VISIT_SLOTS
CREATE POLICY "own visit slots" ON visit_slots
FOR SELECT USING (
  student_id = auth.uid() OR 
  landlord_id = auth.uid()
);
CREATE POLICY "insert visit slot" ON visit_slots
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "update own visit" ON visit_slots
FOR UPDATE USING (
  student_id = auth.uid() OR 
  landlord_id = auth.uid()
);

-- COMMUNITY POSTS: public read
CREATE POLICY "public read posts" ON community_posts
FOR SELECT USING (true);
CREATE POLICY "auth insert post" ON community_posts
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);\n