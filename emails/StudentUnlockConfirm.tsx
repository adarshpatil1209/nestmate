import {
  Html, Head, Preview, Body, Container, Section,
  Heading, Text, Button, Hr, Row, Column
} from '@react-email/components';

interface StudentUnlockConfirmProps {
  studentName: string;
  listingTitle: string;
  listingId: string;
  landlordName: string;
  landlordPhone: string;
  landlordAddress: string;
}

export function StudentUnlockConfirm({ 
  studentName, 
  listingTitle, 
  listingId,
  landlordName, 
  landlordPhone,
  landlordAddress
}: StudentUnlockConfirmProps) {
  const whatsappUrl = `https://wa.me/${landlordPhone.replace(/[^0-9]/g, '')}?text=Hi, I found your property ${listingTitle} on NestMate and I am interested.`;

  return (
    <Html lang="en">
      <Head />
      <Preview>Contact unlocked: {listingTitle}</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <Heading style={{ fontSize: '24px', fontWeight: '800', color: '#111827', margin: '0 0 8px' }}>Hi {studentName}!</Heading>
            <Text style={{ fontSize: '16px', color: '#4b5563', marginBottom: '32px' }}>
              You've successfully unlocked the contact details for <strong>{listingTitle}</strong>.
            </Text>

            <Section style={{ backgroundColor: '#f0fdfa', borderRadius: '20px', padding: '32px', marginBottom: '32px', textAlign: 'center', border: '1px solid #ccfbf1' }}>
              <Text style={{ margin: '0', fontSize: '13px', color: '#0d9488', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Landlord Details</Text>
              <Text style={{ margin: '8px 0 0', fontSize: '20px', color: '#0f172a', fontWeight: '800' }}>{landlordName}</Text>
              
              <div style={{ margin: '20px 0' }}>
                <a href={`tel:${landlordPhone}`} style={{ fontSize: '32px', color: '#0D9488', fontWeight: '900', textDecoration: 'none', display: 'block' }}>
                  {landlordPhone}
                </a>
                <Text style={{ margin: '4px 0 0', fontSize: '12px', color: '#64748b' }}>Click number to call directly</Text>
              </div>

              <Button
                href={whatsappUrl}
                style={{ backgroundColor: '#25D366', color: '#ffffff', padding: '12px 24px', borderRadius: '12px', fontWeight: '700', fontSize: '15px', textDecoration: 'none', display: 'inline-block', marginBottom: '12px' }}
              >
                Chat on WhatsApp
              </Button>
              
              <Text style={{ margin: '16px 0 0', fontSize: '14px', color: '#475569' }}>
                <strong>Address:</strong> {landlordAddress}
              </Text>
            </Section>

            <Section style={{ textAlign: 'center', marginBottom: '40px' }}>
              <Button
                href={`https://nestmate.in/listings/${listingId}`}
                style={{ backgroundColor: '#0f172a', color: '#ffffff', padding: '14px 28px', borderRadius: '12px', fontWeight: '700', fontSize: '15px', textDecoration: 'none', display: 'inline-block' }}
              >
                Schedule a visit
              </Button>
            </Section>

            <Section style={{ marginBottom: '32px' }}>
              <Heading as="h3" style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: '0 0 16px' }}>Next Steps Checklist</Heading>
              <div style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.6' }}>
                <div style={{ marginBottom: '8px' }}>✅ 1. Call the landlord to arrange a visit</div>
                <div style={{ marginBottom: '8px' }}>✅ 2. Visit the property before paying any deposit</div>
                <div style={{ marginBottom: '8px' }}>✅ 3. Check the lease agreement carefully</div>
                <div style={{ marginBottom: '8px' }}>✅ 4. Never pay cash deposit without written agreement</div>
              </div>
            </Section>

            <Section style={{ backgroundColor: '#fff1f2', borderRadius: '16px', padding: '24px', border: '2px solid #fda4af' }}>
               <Heading as="h4" style={{ fontSize: '14px', fontWeight: '800', color: '#9f1239', margin: '0 0 8px', textTransform: 'uppercase' }}>⚠️ Safety Warning</Heading>
               <Text style={{ margin: '0', fontSize: '13px', color: '#be123c', lineHeight: '1.5' }}>
                 Never pay a deposit without a signed lease agreement. NestMate is not responsible for deposit disputes. 
                 Consider using our <strong>Digital Lease service (Rs 199)</strong> for full legal protection.
               </Text>
            </Section>

            <Hr style={{ borderColor: '#f1f5f9', margin: '40px 0' }} />
            
            <Text style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              NestMate Student Housing · Pune, India
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default StudentUnlockConfirm;