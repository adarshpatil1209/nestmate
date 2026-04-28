-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS postgis;

-- TABLE 1: colleges
CREATE TABLE colleges (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name varchar(100) NOT NULL,
  city varchar(50) NOT NULL,
  latitude decimal(9,6) NOT NULL,
  longitude decimal(9,6) NOT NULL,
  student_count integer DEFAULT 0,
  created_at timestamp DEFAULT now()
);

-- TABLE 2: users (extends auth.users)
CREATE TABLE users (
  id uuid PRIMARY KEY REFERENCES auth.users 
    ON DELETE CASCADE,
  email varchar(255),
  phone varchar(15),
  full_name varchar(100),
  avatar_url text,
  role varchar(20) DEFAULT 'student' 
    CHECK (role IN ('student','landlord')),
  college_id uuid REFERENCES colleges,
  aadhaar_verified boolean DEFAULT false,
  verified_at timestamp,
  emergency_contact varchar(15),
  parent_portal_token uuid DEFAULT uuid_generate_v4(),
  created_at timestamp DEFAULT now()
);

-- TABLE 3: listings
CREATE TABLE listings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  landlord_id uuid REFERENCES users NOT NULL,
  type varchar(20) NOT NULL,
  title varchar(100) NOT NULL,
  description text,
  price integer NOT NULL,
  deposit integer DEFAULT 0,
  address text NOT NULL,
  location geography(POINT, 4326),
  city varchar(50),
  locality varchar(50),
  gender_pref varchar(10) DEFAULT 'any',
  diet_pref varchar(20) DEFAULT 'any',
  occupants_max smallint DEFAULT 1,
  available_from date,
  video_url text,
  video_uid varchar(100),
  video_verified boolean DEFAULT false,
  video_uploaded_at timestamp,
  status varchar(20) DEFAULT 'draft',
  flag_count smallint DEFAULT 0,
  featured boolean DEFAULT false,
  featured_until date,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

-- TABLE 4: listing_media
CREATE TABLE listing_media (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES listings 
    ON DELETE CASCADE,
  media_type varchar(10) 
    CHECK (media_type IN ('photo','video')),
  url text NOT NULL,
  is_primary boolean DEFAULT false,
  created_at timestamp DEFAULT now()
);

-- TABLE 5: amenities
CREATE TABLE amenities (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES listings 
    ON DELETE CASCADE UNIQUE,
  wifi boolean DEFAULT false,
  ac boolean DEFAULT false,
  geyser boolean DEFAULT false,
  laundry boolean DEFAULT false,
  parking boolean DEFAULT false,
  mess boolean DEFAULT false,
  tv boolean DEFAULT false,
  fridge boolean DEFAULT false,
  washing_machine boolean DEFAULT false,
  hot_water boolean DEFAULT false
);

-- TABLE 6: listing_unlocks
CREATE TABLE listing_unlocks (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id uuid REFERENCES users NOT NULL,
  listing_id uuid REFERENCES listings NOT NULL,
  unlock_type varchar(20) DEFAULT 'single',
  amount_paid integer NOT NULL,
  razorpay_payment_id varchar(100) UNIQUE NOT NULL,
  unlocked_at timestamp DEFAULT now(),
  moved_in_at timestamp,
  review_reminded_at timestamp,
  UNIQUE(student_id, listing_id)
);

-- TABLE 7: leads
CREATE TABLE leads (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES listings,
  student_id uuid REFERENCES users,
  landlord_id uuid REFERENCES users,
  charged_amount integer DEFAULT 7000,
  created_at timestamp DEFAULT now()
);

-- TABLE 8: reviews
CREATE TABLE reviews (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES listings NOT NULL,
  reviewer_id uuid REFERENCES users NOT NULL,
  rating smallint CHECK (rating BETWEEN 1 AND 5),
  body text NOT NULL,
  verified_stay boolean DEFAULT false,
  moved_in_at timestamp,
  created_at timestamp DEFAULT now()
);

-- TABLE 9: safety_scores
CREATE TABLE safety_scores (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  locality_name varchar(50) NOT NULL,
  college_id uuid REFERENCES colleges,
  overall_score decimal(3,1) DEFAULT 5.0,
  female_score decimal(3,1) DEFAULT 5.0,
  police_distance_km decimal(5,2),
  hospital_distance_km decimal(5,2),
  updated_at timestamp DEFAULT now()
);

-- TABLE 10: transactions
CREATE TABLE transactions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES users NOT NULL,
  amount integer NOT NULL,
  type varchar(30) NOT NULL,
  listing_id uuid REFERENCES listings,
  razorpay_payment_id varchar(100) UNIQUE,
  razorpay_order_id varchar(100),
  status varchar(20) DEFAULT 'pending',
  created_at timestamp DEFAULT now()
);

-- TABLE 11: visit_slots
CREATE TABLE visit_slots (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES listings NOT NULL,
  student_id uuid REFERENCES users NOT NULL,
  landlord_id uuid REFERENCES users NOT NULL,
  scheduled_date date NOT NULL,
  scheduled_time time NOT NULL,
  status varchar(20) DEFAULT 'scheduled',
  notes text,
  created_at timestamp DEFAULT now()
);

-- TABLE 12: notifications
CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES users NOT NULL,
  title varchar(100),
  body text,
  type varchar(30),
  read boolean DEFAULT false,
  link text,
  created_at timestamp DEFAULT now()
);

-- TABLE 13: community_posts
CREATE TABLE community_posts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  college_id uuid REFERENCES colleges,
  author_id uuid REFERENCES users NOT NULL,
  category varchar(30),
  title varchar(200) NOT NULL,
  body text NOT NULL,
  upvotes integer DEFAULT 0,
  created_at timestamp DEFAULT now()
);

-- TABLE 14: incident_reports
CREATE TABLE incident_reports (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id uuid REFERENCES listings,
  reporter_id uuid REFERENCES users,
  category varchar(50),
  description text,
  created_at timestamp DEFAULT now()
);

-- INDEXES
CREATE INDEX ON listings(status);
CREATE INDEX ON listings(landlord_id);
CREATE INDEX ON listings(city);
CREATE INDEX ON listings(locality);
CREATE INDEX ON listings(featured);
CREATE INDEX ON listings(price);
CREATE INDEX ON listing_unlocks(student_id);
CREATE INDEX ON listing_unlocks(listing_id);
CREATE INDEX ON transactions(user_id);
CREATE INDEX ON transactions(razorpay_payment_id);
CREATE INDEX ON notifications(user_id, read);
CREATE INDEX ON community_posts(college_id);

-- TRIGGER: update listings.updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$ language plpgsql;

CREATE TRIGGER listings_updated_at
BEFORE UPDATE ON listings
FOR EACH ROW EXECUTE PROCEDURE update_updated_at();\n