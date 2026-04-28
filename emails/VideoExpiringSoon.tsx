import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr
} from '@react-email/components';

interface VideoExpiringSoonProps {
  landlordName: string;
  listingTitle: string;
  listingId: string;
}

export function VideoExpiringSoon({ 
  landlordName, 
  listingTitle, 
  listingId 
}: VideoExpiringSoonProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Action needed: Video expires in 5 days for {listingTitle}</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
               <div style={{ backgroundColor: '#fff7ed', width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '32px' }}>⌛</span>
               </div>
            </div>

            <Heading style={{ fontSize: '24px', fontWeight: '800', color: '#111827', margin: '0 0 16px', textAlign: 'center' }}>Hi {landlordName}, action required!</Heading>
            
            <Section style={{ backgroundColor: '#fff7ed', borderRadius: '16px', padding: '24px', marginBottom: '32px', border: '1px solid #ffedd5', textAlign: 'center' }}>
              <Text style={{ margin: '0', fontSize: '18px', color: '#9a3412', fontWeight: '800' }}>
                Video expires in 5 days
              </Text>
              <Text style={{ margin: '8px 0 0', fontSize: '15px', color: '#c2410c' }}>
                The walkthrough video for <strong>{listingTitle}</strong> is reaching its 6-month validity limit.
              </Text>
            </Section>

            <Text style={{ fontSize: '16px', color: '#4b5563', marginBottom: '24px' }}>
              To ensure students see the most accurate and up-to-date state of your property, we require a fresh video walkthrough every 6 months.
            </Text>

            <Section style={{ marginBottom: '32px' }}>
              <Heading as="h3" style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 12px', textTransform: 'uppercase' }}>Instructions</Heading>
              <Text style={{ margin: '0 0 8px', fontSize: '14px', color: '#475569' }}>1. Record a new 3-minute continuous video of the property.</Text>
              <Text style={{ margin: '0 0 8px', fontSize: '14px', color: '#475569' }}>2. Ensure all rooms and bathrooms are visible.</Text>
              <Text style={{ margin: '0', fontSize: '14px', color: '#475569' }}>3. Upload directly via your dashboard below.</Text>
            </Section>

            <Section style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Button
                href={`https://nestmate.in/landlord/listings/${listingId}/edit`}
                style={{ backgroundColor: '#0D9488', color: '#ffffff', padding: '14px 28px', borderRadius: '12px', fontWeight: '700', fontSize: '15px', textDecoration: 'none', display: 'inline-block' }}
              >
                Upload New Video
              </Button>
            </Section>

            <Text style={{ fontSize: '14px', color: '#9f1239', fontWeight: '700', textAlign: 'center' }}>
              ⚠️ If no new video is uploaded, your listing will automatically go offline on the expiry date.
            </Text>

            <Hr style={{ borderColor: '#f1f5f9', margin: '32px 0' }} />
            
            <Text style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              NestMate Verification Team · Quality Assured
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default VideoExpiringSoon;