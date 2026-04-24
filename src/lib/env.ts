import { z } from 'zod';

const envSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string(),
  RAZORPAY_KEY_SECRET: z.string(),
  RAZORPAY_WEBHOOK_SECRET: z.string(),
  CLOUDFLARE_ACCOUNT_ID: z.string(),
  CLOUDFLARE_STREAM_API_TOKEN: z.string(),
  CLOUDFLARE_WEBHOOK_SECRET: z.string(),
  RESEND_API_KEY: z.string(),
  UPSTASH_REDIS_REST_URL: z.string(),
  UPSTASH_REDIS_REST_TOKEN: z.string(),
  ADMIN_PASSWORD: z.string(),
  CRON_SECRET: z.string(),
  INTERNAL_API_SECRET: z.string(),
  NEXT_PUBLIC_SUPABASE_URL: z.string(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string(),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
});

const envParsed = envSchema.safeParse(process.env);

if (!envParsed.success) {
  const missing = envParsed.error.errors.map((e) => e.path.join('.')).join(', ');
  throw new Error('Missing env var: ' + missing);
}

export const env = envParsed.data;\n