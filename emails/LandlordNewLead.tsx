import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr, Row, Column
} from '@react-email/components';

interface LandlordNewLeadProps {
  landlordName: string;
  studentCollege: string;
  studentYear: string;
  listingTitle: string;
}

export function LandlordNewLead({ 
  landlordName, 
  studentCollege, 
  studentYear, 
  listingTitle 
}: LandlordNewLeadProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>New lead: {studentCollege} student interested in {listingTitle}</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <Heading style={{ fontSize: '24px', fontWeight: '800', color: '#111827', margin: '0 0 16px' }}>Hi {landlordName}, you have a new lead! 🎉</Heading>
            <Text style={{ fontSize: '16px', color: '#4b5563', marginBottom: '24px' }}>
              A verified student just unlocked your contact details on NestMate.
            </Text>

            <Section style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '24px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
              <Text style={{ margin: '0', fontSize: '12px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Property</Text>
              <Text style={{ margin: '4px 0 0', fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>{listingTitle}</Text>
            </Section>

            <Section style={{ marginBottom: '24px' }}>
              <Heading as="h3" style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: '0 0 12px', textTransform: 'uppercase' }}>Student Profile</Heading>
              <Row>
                <Column>
                  <Text style={{ margin: '0', fontSize: '14px', color: '#64748b' }}>College</Text>
                  <Text style={{ margin: '2px 0 0', fontSize: '15px', color: '#111827', fontWeight: '600' }}>{studentCollege}</Text>
                </Column>
                <Column>
                  <Text style={{ margin: '0', fontSize: '14px', color: '#64748b' }}>Year</Text>
                  <Text style={{ margin: '2px 0 0', fontSize: '15px', color: '#111827', fontWeight: '600' }}>{studentYear} Year</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ backgroundColor: '#fef2f2', borderRadius: '16px', padding: '20px', marginBottom: '32px', border: '1px solid #fee2e2' }}>
              <Text style={{ margin: '0', fontSize: '14px', color: '#991b1b', fontWeight: '600' }}>
                Lead Fee: Rs 70 deducted
              </Text>
              <Text style={{ margin: '4px 0 0', fontSize: '13px', color: '#b91c1c' }}>
                This amount has been deducted from your NestMate wallet for this verified lead.
              </Text>
            </Section>

            <Section style={{ textAlign: 'center', marginBottom: '24px' }}>
              <Button
                href="https://nestmate.in/landlord/dashboard"
                style={{ backgroundColor: '#0D9488', color: '#ffffff', padding: '16px 32px', borderRadius: '12px', fontWeight: '700', fontSize: '16px', textDecoration: 'none', display: 'inline-block' }}
              >
                View Dashboard
              </Button>
            </Section>

            <Text style={{ fontSize: '14px', color: '#0D9488', fontWeight: '700', textAlign: 'center' }}>
              Pro Tip: Respond quickly — students often visit multiple listings in a single day!
            </Text>

            <Hr style={{ borderColor: '#f1f5f9', margin: '32px 0' }} />
            
            <Text style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              NestMate Housing · Viman Nagar, Pune
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default LandlordNewLead;