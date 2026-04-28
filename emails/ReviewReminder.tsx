import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr, Row, Column
} from '@react-email/components';

interface ReviewReminderProps {
  studentName: string;
  listingTitle: string;
  listingId: string;
}

export function ReviewReminder({ 
  studentName, 
  listingTitle, 
  listingId 
}: ReviewReminderProps) {
  const reviewUrl = `https://nestmate.in/listings/${listingId}/review`;

  const starStyle = {
    display: 'inline-block',
    width: '44px',
    height: '44px',
    lineHeight: '44px',
    textAlign: 'center' as const,
    fontSize: '24px',
    backgroundColor: '#f1f5f9',
    borderRadius: '8px',
    textDecoration: 'none',
    marginRight: '8px',
    color: '#fbbf24'
  };

  return (
    <Html lang="en">
      <Head />
      <Preview>How's your stay at {listingTitle}?</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
               <div style={{ backgroundColor: '#fef3c7', width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '32px' }}>⭐</span>
               </div>
            </div>

            <Heading style={{ fontSize: '24px', fontWeight: '800', color: '#111827', margin: '0 0 16px', textAlign: 'center' }}>Hi {studentName}!</Heading>
            <Text style={{ fontSize: '16px', color: '#4b5563', textAlign: 'center', marginBottom: '24px' }}>
              You moved into <strong>{listingTitle}</strong> about 30 days ago. How has your experience been so far?
            </Text>

            <Section style={{ backgroundColor: '#f8fafc', borderRadius: '20px', padding: '32px', marginBottom: '32px', textAlign: 'center' }}>
              <Text style={{ margin: '0 0 20px', fontSize: '15px', color: '#1e293b', fontWeight: '700' }}>Quick Rating</Text>
              
              <div style={{ marginBottom: '24px' }}>
                <a href={`${reviewUrl}?rating=1`} style={starStyle}>★</a>
                <a href={`${reviewUrl}?rating=2`} style={starStyle}>★</a>
                <a href={`${reviewUrl}?rating=3`} style={starStyle}>★</a>
                <a href={`${reviewUrl}?rating=4`} style={starStyle}>★</a>
                <a href={`${reviewUrl}?rating=5`} style={starStyle}>★</a>
              </div>

              <Text style={{ margin: '0', fontSize: '14px', color: '#64748b' }}>
                Your review helps 1,500+ students find safe and reliable housing.
              </Text>
            </Section>

            <Section style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Button
                href={reviewUrl}
                style={{ backgroundColor: '#0D9488', color: '#ffffff', padding: '14px 28px', borderRadius: '12px', fontWeight: '700', fontSize: '15px', textDecoration: 'none', display: 'inline-block' }}
              >
                Write full review
              </Button>
            </Section>

            <Hr style={{ borderColor: '#f1f5f9', margin: '32px 0' }} />
            
            <Text style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              NestMate Community · Built for Students by Students
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default ReviewReminder;