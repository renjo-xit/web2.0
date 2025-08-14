-- Enable Row Level Security (RLS) on all tables
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_campaign_recipients ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Files policies
CREATE POLICY "Files are viewable by everyone" ON files FOR SELECT USING (is_active = true);
CREATE POLICY "Users can insert their own files" ON files FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Users can update their own files" ON files FOR UPDATE USING (auth.uid() = created_by);
CREATE POLICY "Users can delete their own files" ON files FOR DELETE USING (auth.uid() = created_by);

-- Feedback policies
CREATE POLICY "Approved feedback is viewable by everyone" ON feedback FOR SELECT USING (is_approved = true);
CREATE POLICY "Users can insert their own feedback" ON feedback FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own feedback" ON feedback FOR UPDATE USING (auth.uid() = user_id);

-- User profiles policies
CREATE POLICY "User profiles are viewable by everyone" ON user_profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON user_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON user_profiles FOR UPDATE USING (auth.uid() = user_id);

-- Email campaigns policies (admin only)
CREATE POLICY "Only admins can manage email campaigns" ON email_campaigns FOR ALL USING (
  EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_id = auth.uid() AND is_admin = true
  )
);

CREATE POLICY "Only admins can manage campaign recipients" ON email_campaign_recipients FOR ALL USING (
  EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_id = auth.uid() AND is_admin = true
  )
);
