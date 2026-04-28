-- SQL function to handle payment success transactionally
CREATE OR REPLACE FUNCTION handle_payment_success(
  p_listing_id uuid,
  p_student_id uuid,
  p_payment_id text,
  p_order_id text,
  p_amount integer,
  p_unlock_type text
) RETURNS void AS $$
DECLARE
  v_landlord_id uuid;
BEGIN
  -- 1. Get landlord_id
  SELECT landlord_id INTO v_landlord_id FROM listings WHERE id = p_listing_id;

  -- 2. Insert into listing_unlocks
  INSERT INTO listing_unlocks (student_id, listing_id, unlock_type, amount_paid, razorpay_payment_id)
  VALUES (p_student_id, p_listing_id, p_unlock_type, p_amount, p_payment_id)
  ON CONFLICT (student_id, listing_id) DO NOTHING;

  -- 3. Insert into transactions
  INSERT INTO transactions (user_id, amount, type, listing_id, razorpay_payment_id, razorpay_order_id, status)
  VALUES (p_student_id, p_amount, 'unlock_' || p_unlock_type, p_listing_id, p_payment_id, p_order_id, 'success');

  -- 4. Insert into leads
  INSERT INTO leads (listing_id, student_id, landlord_id, charged_amount)
  VALUES (p_listing_id, p_student_id, v_landlord_id, 7000);

END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
