import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr, Row, Column
} from '@react-email/components';

interface WelcomeLandlordProps {
  name: string;
}

export function WelcomeLandlord({ name }: WelcomeLandlordProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Ready to list your property on NestMate?</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Section style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ backgroundColor: '#0D9488', width: '48px', height: '48px', borderRadius: '12px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
               <span style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold', width: '100%', textAlign: 'center' }}>N</span>
            </div>
          </Section>

          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <Heading style={{ fontSize: '28px', fontWeight: '800', color: '#111827', margin: '0 0 16px' }}>Welcome, {name}! 🏠</Heading>
            <Text style={{ fontSize: '18px', color: '#4b5563', marginBottom: '32px' }}>NestMate is the easiest way to find verified student tenants without paying heavy brokerage.</Text>
            
            <Section style={{ marginBottom: '32px' }}>
              <Heading as="h3" style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: '0 0 20px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>How it works</Heading>
              
              <div style={{ marginBottom: '20px' }}>
                <Text style={{ margin: '0', fontSize: '15px', color: '#334155', fontWeight: '600' }}>1. List Your Property</Text>
                <Text style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748b' }}>Add photos and details. Our team will verify your Aadhaar for student trust.</Text>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <Text style={{ margin: '0', fontSize: '15px', color: '#334155', fontWeight: '600' }}>2. Upload a Walkthrough Video</Text>
                <Text style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748b' }}>Record a 3-minute video of the rooms. Verified videos get 5x more leads.</Text>
              </div>

              <div>
                <Text style={{ margin: '0', fontSize: '15px', color: '#334155', fontWeight: '600' }}>3. Get Verified Leads</Text>
                <Text style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748b' }}>Pay only when a student unlocks your contact. Simple and transparent.</Text>
              </div>
            </Section>

            <Section style={{ backgroundColor: '#f0fdfa', borderRadius: '16px', padding: '24px', marginBottom: '32px', border: '1px solid #ccfbf1' }}>
              <Text style={{ margin: '0', fontSize: '14px', color: '#0f766e', fontWeight: '700', textTransform: 'uppercase' }}>Transparent Pricing</Text>
              <Text style={{ margin: '8px 0 0', fontSize: '24px', color: '#111827', fontWeight: '800' }}>Rs 70 <span style={{ fontSize: '16px', fontWeight: '500', color: '#64748b' }}>per lead</span></Text>
              <Text style={{ margin: '8px 0 0', fontSize: '14px', color: '#374151' }}>No subscription fees. No brokerage. No hidden costs. You only pay for performance.</Text>
            </Section>

            <Section style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Button
                href="https://nestmate.in/landlord/listings/new"
                style={{ backgroundColor: '#0D9488', color: '#ffffff', padding: '16px 32px', borderRadius: '12px', fontWeight: '700', fontSize: '16px', textDecoration: 'none', display: 'inline-block' }}
              >
                Create your first listing
              </Button>
            </Section>

            <Hr style={{ borderColor: '#f1f5f9', margin: '32px 0' }} />
            
            <Text style={{ fontSize: '14px', color: '#64748b', textAlign: 'center' }}>
              Need help? Reply to this email or WhatsApp us at <strong>+91 98765 43210</strong>
            </Text>
          </Section>

          <Section style={{ textAlign: 'center', marginTop: '32px' }}>
            <Text style={{ fontSize: '12px', color: '#94a3b8', margin: '0' }}>© 2026 NestMate Housing. The safe way to rent to students.</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default WelcomeLandlord;