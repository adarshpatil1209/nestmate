-- RPC to handle complex listing queries with PostGIS distance and joins
-- Run this in your Supabase SQL Editor

CREATE OR REPLACE FUNCTION get_listings_v2(
  p_college_id uuid DEFAULT NULL,
  p_budget_min integer DEFAULT 0,
  p_budget_max integer DEFAULT 1000000,
  p_type text DEFAULT NULL,
  p_gender_pref text DEFAULT NULL,
  p_wifi boolean DEFAULT NULL,
  p_ac boolean DEFAULT NULL,
  p_geyser boolean DEFAULT NULL,
  p_laundry boolean DEFAULT NULL,
  p_parking boolean DEFAULT NULL,
  p_mess boolean DEFAULT NULL,
  p_page integer DEFAULT 1,
  p_sort text DEFAULT 'default'
) RETURNS TABLE (
  id uuid,
  landlord_id uuid,
  type varchar(20),
  title varchar(100),
  description text,
  price integer,
  deposit integer,
  address text,
  city varchar(50),
  locality varchar(50),
  gender_pref varchar(10),
  diet_pref varchar(20),
  occupants_max smallint,
  available_from date,
  video_url text,
  video_uid varchar(100),
  video_verified boolean,
  status varchar(20),
  featured boolean,
  created_at timestamp,
  distance_km double precision,
  amenities_obj jsonb,
  safety_score numeric,
  female_safety_score numeric,
  media_arr jsonb
) AS $$
DECLARE
  v_lat double precision;
  v_lng double precision;
  v_offset integer := (p_page - 1) * 20;
BEGIN
  -- Fetch college coordinates if college_id is provided
  IF p_college_id IS NOT NULL THEN
    SELECT latitude, longitude INTO v_lat, v_lng FROM colleges WHERE id = p_college_id;
  END IF;

  RETURN QUERY
  SELECT 
    l.id,
    l.landlord_id,
    l.type,
    l.title,
    l.description,
    l.price,
    l.deposit,
    l.address,
    l.city,
    l.locality,
    l.gender_pref,
    l.diet_pref,
    l.occupants_max,
    l.available_from,
    l.video_url,
    l.video_uid,
    l.video_verified,
    l.status,
    l.featured,
    l.created_at,
    CASE 
      WHEN v_lat IS NOT NULL AND v_lng IS NOT NULL THEN
        ST_Distance(l.location::geography, ST_Point(v_lng, v_lat)::geography) / 1000
      ELSE NULL
    END as distance_km,
    to_jsonb(a.*) as amenities_obj,
    ss.overall_score::numeric as safety_score,
    ss.female_score::numeric as female_safety_score,
    COALESCE(
      (SELECT jsonb_agg(m.*) FROM listing_media m WHERE m.listing_id = l.id),
      '[]'::jsonb
    ) as media_arr
  FROM listings l
  LEFT JOIN amenities a ON a.listing_id = l.id
  LEFT JOIN safety_scores ss ON ss.locality_name = l.locality
  WHERE l.status = 'live'
    AND l.price >= p_budget_min
    AND l.price <= p_budget_max
    AND (p_type IS NULL OR l.type = p_type)
    AND (p_gender_pref IS NULL OR p_gender_pref = 'any' OR l.gender_pref = p_gender_pref)
    AND (p_wifi IS NULL OR a.wifi = p_wifi)
    AND (p_ac IS NULL OR a.ac = p_ac)
    AND (p_geyser IS NULL OR a.geyser = p_geyser)
    AND (p_laundry IS NULL OR a.laundry = p_laundry)
    AND (p_parking IS NULL OR a.parking = p_parking)
    AND (p_mess IS NULL OR a.mess = p_mess)
  ORDER BY
    CASE WHEN p_sort = 'price_asc' THEN l.price END ASC,
    CASE WHEN p_sort = 'price_desc' THEN l.price END DESC,
    CASE WHEN p_sort = 'newest' THEN l.created_at END DESC,
    CASE WHEN p_sort = 'featured' THEN l.featured END DESC,
    CASE WHEN p_sort = 'default' THEN l.featured END DESC,
    CASE WHEN p_sort = 'distance' OR p_sort = 'default' THEN 
      CASE WHEN v_lat IS NOT NULL AND v_lng IS NOT NULL THEN 
        ST_Distance(l.location::geography, ST_Point(v_lng, v_lat)::geography) 
      ELSE NULL END
    END ASC NULLS LAST
  LIMIT 20 OFFSET v_offset;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
