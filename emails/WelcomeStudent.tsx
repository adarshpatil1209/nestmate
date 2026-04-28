import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr, Img, Row, Column
} from '@react-email/components';

interface WelcomeStudentProps {
  name: string;
}

export function WelcomeStudent({ name }: WelcomeStudentProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Welcome to NestMate, {name}! 🏠</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          {/* Logo Section */}
          <Section style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ backgroundColor: '#0D9488', width: '48px', height: '48px', borderRadius: '12px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
               <span style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold', width: '100%', textAlign: 'center' }}>N</span>
            </div>
          </Section>

          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <Heading style={{ fontSize: '28px', fontWeight: '800', color: '#111827', margin: '0 0 16px', textAlign: 'center' }}>Welcome to NestMate! 🏠</Heading>
            <Text style={{ fontSize: '18px', color: '#4b5563', textAlign: 'center', marginBottom: '32px' }}>Hi {name}, we're excited to help you find your perfect student home.</Text>
            
            <Section style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
              <Heading as="h3" style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>3 Tips for Finding a Room</Heading>
              
              <Row style={{ marginBottom: '16px' }}>
                <Column style={{ width: '32px', verticalAlign: 'top' }}>
                  <div style={{ backgroundColor: '#0d9488', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold', lineHeight: '24px' }}>1</div>
                </Column>
                <Column>
                  <Text style={{ margin: '0', fontSize: '15px', color: '#334155', fontWeight: '600' }}>Watch the Video Walkthroughs</Text>
                  <Text style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748b' }}>Every listing has a verified video. It's the best way to see the actual room condition.</Text>
                </Column>
              </Row>

              <Row style={{ marginBottom: '16px' }}>
                <Column style={{ width: '32px', verticalAlign: 'top' }}>
                  <div style={{ backgroundColor: '#0d9488', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold', lineHeight: '24px' }}>2</div>
                </Column>
                <Column>
                  <Text style={{ margin: '0', fontSize: '15px', color: '#334155', fontWeight: '600' }}>Check Safety Scores</Text>
                  <Text style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748b' }}>We rate localities based on female safety, night lighting, and student reviews.</Text>
                </Column>
              </Row>

              <Row>
                <Column style={{ width: '32px', verticalAlign: 'top' }}>
                  <div style={{ backgroundColor: '#0d9488', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold', lineHeight: '24px' }}>3</div>
                </Column>
                <Column>
                  <Text style={{ margin: '0', fontSize: '15px', color: '#334155', fontWeight: '600' }}>Contact Landlords Directly</Text>
                  <Text style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748b' }}>Unlock contacts to talk to verified landlords. No brokers, no middlemen.</Text>
                </Column>
              </Row>
            </Section>

            <Section style={{ textAlign: 'center' }}>
              <Button
                href="https://nestmate.in/listings"
                style={{ backgroundColor: '#0D9488', color: '#ffffff', padding: '16px 32px', borderRadius: '12px', fontWeight: '700', fontSize: '16px', textDecoration: 'none' }}
              >
                Start searching
              </Button>
            </Section>
          </Section>

          <Section style={{ textAlign: 'center', marginTop: '32px' }}>
            <Text style={{ fontSize: '12px', color: '#94a3b8', margin: '0' }}>© 2026 NestMate Housing. Built for Indian Students.</Text>
            <Text style={{ fontSize: '12px', color: '#94a3b8', margin: '8px 0 0' }}>Viman Nagar, Pune, Maharashtra 411014</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default WelcomeStudent;