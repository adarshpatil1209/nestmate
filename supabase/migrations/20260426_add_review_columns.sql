-- Add columns for review tracking to listing_unlocks
ALTER TABLE listing_unlocks 
ADD COLUMN IF NOT EXISTS moved_in_at timestamp,
ADD COLUMN IF NOT EXISTS review_reminded_at timestamp;

-- Add index for cron performance
CREATE INDEX IF NOT EXISTS idx_listing_unlocks_review_remind 
ON listing_unlocks(moved_in_at, review_reminded_at);
