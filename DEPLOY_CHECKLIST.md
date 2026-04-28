# NestMate Deployment Checklist

## Supabase Setup
- [ ] Run schema.sql in SQL Editor
- [ ] Run rls.sql in SQL Editor  
- [ ] Run seed.sql in SQL Editor
- [ ] Enable PostGIS extension
- [ ] Google OAuth configured (Client ID + Secret)
- [ ] SMTP configured for auth emails
- [ ] Enable Row Level Security (RLS) on all tables
- [ ] Set up storage buckets for media files
- [ ] Configure CORS settings for storage

## Vercel Deployment
- [ ] Import GitHub repository to Vercel
- [ ] Add all environment variables from env_template.txt
- [ ] Configure build settings (already in vercel.json)
- [ ] Deploy to preview environment first
- [ ] Test all functionality on preview
- [ ] Deploy to production
- [ ] Test live URL loads correctly
- [ ] Verify cron jobs are scheduled

## Razorpay Configuration
- [ ] Create Razorpay account (if not already)
- [ ] Add webhook URL: `https://[domain]/api/payments/webhook`
- [ ] Select webhook events: `payment.captured`, `payment.failed`
- [ ] Copy webhook secret to `RAZORPAY_WEBHOOK_SECRET`
- [ ] Test with test keys first
- [ ] Switch to live keys before launch
- [ ] Verify test card: `4111 1111 1111 1111`

## Cloudflare Stream Setup
- [ ] Create Cloudflare Stream account
- [ ] Add webhook: `https://[domain]/api/video/webhook`
- [ ] Copy webhook secret to `CLOUDFLARE_WEBHOOK_SECRET`
- [ ] Configure video upload limits
- [ ] Set up custom domain if needed

## Resend Email Service
- [ ] Create Resend account
- [ ] Verify domain: `hello@nestmate.in`
- [ ] Copy API key to `RESEND_API_KEY`
- [ ] Test email templates (7 total)

## Upstash Redis (Rate Limiting)
- [ ] Create Upstash Redis database
- [ ] Copy REST URL to `UPSTASH_REDIS_REST_URL`
- [ ] Copy REST token to `UPSTASH_REDIS_REST_TOKEN`
- [ ] Test rate limiting functionality

## Environment Variables Checklist
- [ ] `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- [ ] `SUPABASE_SERVICE_ROLE_KEY` - Supabase service key (server only)
- [ ] `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Razorpay public key
- [ ] `RAZORPAY_KEY_SECRET` - Razorpay secret key
- [ ] `RAZORPAY_WEBHOOK_SECRET` - Razorpay webhook signature
- [ ] `CLOUDFLARE_ACCOUNT_ID` - Cloudflare account ID
- [ ] `CLOUDFLARE_STREAM_API_TOKEN` - Cloudflare Stream API token
- [ ] `CLOUDFLARE_WEBHOOK_SECRET` - Cloudflare webhook signature
- [ ] `RESEND_API_KEY` - Resend email API key
- [ ] `UPSTASH_REDIS_REST_URL` - Redis REST URL
- [ ] `UPSTASH_REDIS_REST_TOKEN` - Redis REST token
- [ ] `ADMIN_PASSWORD` - Admin panel password
- [ ] `CRON_SECRET` - Cron job security secret
- [ ] `INTERNAL_API_SECRET` - Internal API authentication
- [ ] `NEXT_PUBLIC_POSTHOG_KEY` - Analytics key (optional)

## Testing Checklist

### Student Flow
- [ ] Student signup with Google OAuth
- [ ] Search listings by college/location
- [ ] Filter by budget, type, amenities
- [ ] View listing details and video walkthrough
- [ ] Save listings to bookmarks
- [ ] Pay to unlock contact (test with Razorpay)
- [ ] Schedule a visit
- [ ] Submit a review
- [ ] Flag inappropriate listings

### Landlord Flow  
- [ ] Landlord signup with Google OAuth
- [ ] Complete profile verification
- [ ] Create new listing
- [ ] Upload video walkthrough
- [ ] Set listing live
- [ ] View leads and analytics
- [ ] Manage visit requests
- [ ] Respond to reviews

### Payment Testing
- [ ] Test successful payment (card: 4111 1111 1111 1111)
- [ ] Test failed payment scenarios
- [ ] Verify webhook receives events
- [ ] Check transaction records in database
- [ ] Test refund scenarios

### Email Testing
- [ ] Welcome email after signup
- [ ] Payment confirmation email
- [ ] Visit confirmation email
- [ ] Review notification email
- [ ] Lead notification to landlord
- [ ] Password reset email
- [ ] Admin notification emails

### Admin Testing
- [ ] Admin panel login (/admin)
- [ ] View system statistics
- [ ] Manage user accounts
- [ ] Review flagged content
- [ ] Monitor system health

### Mobile Testing
- [ ] Test on real mobile device
- [ ] Verify responsive design
- [ ] Test mobile filters bottom sheet
- [ ] Test fixed unlock button on listing detail
- [ ] Test mobile navigation and usability

### Security Testing
- [ ] Verify API authentication on all routes
- [ ] Test rate limiting on payment/upload routes
- [ ] Verify webhook signature validation
- [ ] Test RLS policies on database
- [ ] Check for exposed service keys in client code
- [ ] Verify no console.log with user data

## Final Launch Checklist
- [ ] All tests passing on production
- [ ] SSL certificate installed
- [ ] Domain configured correctly
- [ ] Error monitoring set up
- [ ] Analytics configured
- [ ] Backup strategy in place
- [ ] Performance optimization complete
- [ ] Accessibility compliance checked
- [ ] Legal pages (Privacy, Terms) published
- [ ] Contact information verified

## Post-Launch Monitoring
- [ ] Monitor error rates
- [ ] Track user signups and engagement
- [ ] Monitor payment success rates
- [ ] Check email deliverability
- [ ] Monitor database performance
- [ ] Track video upload success rates
- [ ] Monitor rate limiting effectiveness
- [ ] Set up alerts for critical issues

## Emergency Rollback Plan
- [ ] Database backup before launch
- [ ] Previous version tagged in Git
- [ ] Rollback procedure documented
- [ ] Communication plan for users
- [ ] Emergency contact list established

---

**Important Notes:**
- Always deploy to preview/staging first
- Test all webhook endpoints after deployment
- Monitor system closely for first 24 hours
- Have rollback plan ready
- Keep documentation updated
