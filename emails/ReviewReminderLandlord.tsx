import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr
} from 'react-email';

interface ReviewReminderLandlordProps {
  landlordName: string;
  studentName: string;
  listingTitle: string;
}

export function ReviewReminderLandlord({ landlordName, studentName, listingTitle }: ReviewReminderLandlordProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Get more reviews for your listing on NestMate</Preview>
      <Body style={{ backgroundColor: '#F8FAFC', fontFamily: 'Inter, sans-serif' }}>
        <Container style={{ maxWidth: '560px', margin: '0 auto', padding: '40px 0' }}>
          <Section style={{ backgroundColor: '#0D9488', borderRadius: '16px 16px 0 0', padding: '24px', textAlign: 'center' }}>
            <Heading style={{ color: '#fff', fontSize: '28px', fontWeight: '800', margin: 0 }}>🏠 NestMate</Heading>
          </Section>
          <Section style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '0 0 16px 16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <Heading style={{ fontSize: '24px', color: '#0F172A', fontWeight: '700' }}>Hello {landlordName}! 👋</Heading>
            <Text style={{ color: '#475569', lineHeight: '1.7', fontSize: '16px' }}>
              It's been a month since <strong>{studentName}</strong> unlocked your listing <strong>"{listingTitle}"</strong>.
            </Text>
            <Text style={{ color: '#475569', lineHeight: '1.7', fontSize: '16px' }}>
              Listings with more reviews get 3x more interest from students. If they've moved in, now is a great time to ask them for a review!
            </Text>
            <Button
              href="https://nestmate.in/landlord/dashboard"
              style={{ backgroundColor: '#0D9488', color: '#fff', padding: '14px 28px', borderRadius: '12px', fontWeight: '700', fontSize: '16px', textDecoration: 'none', display: 'inline-block', marginTop: '16px' }}
            >
              Go to Dashboard →
            </Button>
            <Hr style={{ borderColor: '#E2E8F0', margin: '32px 0' }} />
            <Text style={{ color: '#94A3B8', fontSize: '13px' }}>NestMate For Landlords · Unsubscribe</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
