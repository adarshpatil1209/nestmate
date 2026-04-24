-- 15 Indian colleges with accurate coordinates
INSERT INTO colleges (name, city, latitude, longitude, student_count) VALUES
('Symbiosis Institute of Technology', 'Pune', 18.5679, 73.9143, 8000),
('Fergusson College', 'Pune', 18.5195, 73.8553, 12000),
('COEP Technological University', 'Pune', 18.5308, 73.8475, 6000),
('VIT Vellore', 'Vellore', 12.9692, 79.1559, 20000),
('Anna University', 'Chennai', 13.0101, 80.2352, 15000),
('Delhi University North Campus', 'Delhi', 28.6892, 77.2108, 25000),
('IIT Bombay', 'Mumbai', 19.1334, 72.9133, 10000),
('IIT Delhi', 'Delhi', 28.5456, 77.1926, 8000),
('Christ University', 'Bangalore', 12.9345, 77.6093, 18000),
('Manipal Institute of Technology', 'Manipal', 13.3525, 74.7934, 14000),
('Savitribai Phule Pune University', 'Pune', 18.5236, 73.8478, 30000),
('SRM University', 'Chennai', 12.8231, 80.0444, 22000),
('Amity University', 'Noida', 28.5444, 77.3330, 16000),
('BITS Pilani', 'Pilani', 28.3670, 73.1147, 7000),
('NIT Trichy', 'Trichy', 10.7633, 78.8128, 6000);

-- 6 sample listings near Symbiosis Pune
-- (use a placeholder landlord_id, will be replaced)
-- Add safety scores for Pune localities:
INSERT INTO safety_scores 
(locality_name, overall_score, female_score) VALUES
('Kothrud', 8.2, 7.9),
('Hinjewadi', 7.5, 7.1),
('Wakad', 7.8, 7.4),
('Viman Nagar', 8.5, 8.2),
('Baner', 8.0, 7.6),
('Aundh', 8.3, 8.0);\n