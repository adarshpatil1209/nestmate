import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr, Row, Column
} from '@react-email/components';

interface VisitConfirmationProps {
  recipientName: string;
  listingTitle: string;
  visitDate: string;
  visitTime: string;
  otherPartyName: string;
  otherPartyPhone: string;
  address: string;
  isLandlord: boolean;
}

export function VisitConfirmation({ 
  recipientName, 
  listingTitle, 
  visitDate, 
  visitTime,
  otherPartyName,
  otherPartyPhone,
  address,
  isLandlord
}: VisitConfirmationProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Visit confirmed: {listingTitle} on {visitDate}</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
               <div style={{ backgroundColor: '#f0fdf4', width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '32px' }}>📅</span>
               </div>
            </div>

            <Heading style={{ fontSize: '24px', fontWeight: '800', color: '#111827', margin: '0 0 16px', textAlign: 'center' }}>
              Visit Confirmed!
            </Heading>
            
            <Text style={{ fontSize: '16px', color: '#4b5563', textAlign: 'center', marginBottom: '32px' }}>
              Hi {recipientName}, your visit to <strong>{listingTitle}</strong> has been scheduled.
            </Text>

            <Section style={{ backgroundColor: '#f8fafc', borderRadius: '20px', padding: '32px', marginBottom: '32px' }}>
              <Row style={{ marginBottom: '20px' }}>
                <Column>
                  <Text style={{ margin: '0', fontSize: '12px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Date</Text>
                  <Text style={{ margin: '4px 0 0', fontSize: '16px', color: '#0f172a', fontWeight: '700' }}>{visitDate}</Text>
                </Column>
                <Column>
                  <Text style={{ margin: '0', fontSize: '12px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Time</Text>
                  <Text style={{ margin: '4px 0 0', fontSize: '16px', color: '#0f172a', fontWeight: '700' }}>{visitTime}</Text>
                </Column>
              </Row>

              <div style={{ marginBottom: '20px' }}>
                <Text style={{ margin: '0', fontSize: '12px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Location</Text>
                <Text style={{ margin: '4px 0 0', fontSize: '16px', color: '#0f172a', fontWeight: '700' }}>{address}</Text>
              </div>

              <Hr style={{ borderColor: '#e2e8f0', margin: '20px 0' }} />

              <Row>
                <Column>
                  <Text style={{ margin: '0', fontSize: '12px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>
                    {isLandlord ? 'Student' : 'Landlord'}
                  </Text>
                  <Text style={{ margin: '4px 0 0', fontSize: '16px', color: '#0f172a', fontWeight: '700' }}>{otherPartyName}</Text>
                </Column>
                <Column>
                  <Text style={{ margin: '0', fontSize: '12px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Contact</Text>
                  <a href={`tel:${otherPartyPhone}`} style={{ margin: '4px 0 0', fontSize: '16px', color: '#0D9488', fontWeight: '700', textDecoration: 'none', display: 'block' }}>
                    {otherPartyPhone}
                  </a>
                </Column>
              </Row>
            </Section>

            <Section style={{ textAlign: 'center' }}>
              <Button
                href="https://nestmate.in/dashboard"
                style={{ backgroundColor: '#0f172a', color: '#ffffff', padding: '14px 28px', borderRadius: '12px', fontWeight: '700', fontSize: '15px', textDecoration: 'none', display: 'inline-block' }}
              >
                View Details
              </Button>
            </Section>

            <Hr style={{ borderColor: '#f1f5f9', margin: '32px 0' }} />
            
            <Text style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              NestMate Appointments · Helping you find home.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default VisitConfirmation;