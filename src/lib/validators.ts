import { z } from 'zod';

// Property types enum
const PropertyType = z.enum(['pg', 'flat', 'studio', '1bhk', '2bhk', '3bhk']);

// Gender preference enum
const GenderPreference = z.enum(['male', 'female', 'any']);

// Unlock type enum
const UnlockType = z.enum(['single', 'duo', 'bundle', 'week']);

// CreateListingSchema
export const CreateListingSchema = z.object({
  type: PropertyType,
  title: z.string().min(10, 'Title must be at least 10 characters').max(100, 'Title must be less than 100 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters').max(1000, 'Description must be less than 1000 characters'),
  price: z.number().min(1000, 'Price must be at least ₹1000').max(100000, 'Price must be less than ₹100000'),
  deposit: z.number().min(0, 'Deposit must be non-negative'),
  address: z.string().min(10, 'Address must be at least 10 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  locality: z.string().min(2, 'Locality must be at least 2 characters'),
  gender_pref: GenderPreference,
  available_from: z.string().min(1, 'Available from date is required')
});

// UnlockPaymentSchema
export const UnlockPaymentSchema = z.object({
  listing_id: z.string().uuid('Invalid listing ID'),
  unlock_type: UnlockType
});

// ReviewSchema
export const ReviewSchema = z.object({
  listing_id: z.string().uuid('Invalid listing ID'),
  rating: z.number().min(1, 'Rating must be at least 1').max(5, 'Rating must be at most 5'),
  body: z.string().min(20, 'Review must be at least 20 characters').max(1000, 'Review must be less than 1000 characters')
});