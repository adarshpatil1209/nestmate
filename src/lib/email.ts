import { Resend } from 'resend';

// Singleton instance
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  react,
}: {
  to: string;
  subject: string;
  react: React.ReactElement;
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'NestMate <hello@nestmate.in>',
      to,
      subject,
      react,
    });

    if (error) {
      console.error('Resend error:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Email sending failed:', error);
    return null;
  }
}

export async function sendWelcomeStudent(to: string, name: string) {
  const { WelcomeStudent } = await import('emails/WelcomeStudent');
  return sendEmail({ 
    to, 
    subject: `Welcome to NestMate, ${name}! 🏠`, 
    react: WelcomeStudent({ name }) 
  });
}

export async function sendWelcomeLandlord(to: string, name: string) {
  const { WelcomeLandlord } = await import('emails/WelcomeLandlord');
  return sendEmail({ 
    to, 
    subject: 'Ready to list your property on NestMate?', 
    react: WelcomeLandlord({ name }) 
  });
}

export async function sendLandlordNewLead(
  to: string,
  landlordName: string,
  studentCollege: string,
  studentYear: string,
  listingTitle: string
) {
  const { LandlordNewLead } = await import('emails/LandlordNewLead');
  return sendEmail({
    to,
    subject: `New lead: ${studentCollege} student interested in ${listingTitle}`,
    react: LandlordNewLead({ landlordName, studentCollege, studentYear, listingTitle }),
  });
}

export async function sendStudentUnlockConfirm(
  to: string,
  studentName: string,
  listingTitle: string,
  listingId: string,
  landlordName: string,
  landlordPhone: string,
  landlordAddress: string
) {
  const { StudentUnlockConfirm } = await import('emails/StudentUnlockConfirm');
  return sendEmail({
    to,
    subject: `Contact unlocked: ${listingTitle}`,
    react: StudentUnlockConfirm({ 
      studentName, 
      listingTitle, 
      listingId, 
      landlordName, 
      landlordPhone, 
      landlordAddress 
    }),
  });
}

export async function sendReviewReminder(
  to: string,
  studentName: string,
  listingTitle: string,
  listingId: string
) {
  const { ReviewReminder } = await import('emails/ReviewReminder');
  return sendEmail({
    to,
    subject: "How's your stay? Leave a review (30 days!)",
    react: ReviewReminder({ studentName, listingTitle, listingId }),
  });
}

export async function sendVideoExpiringSoon(
  to: string,
  landlordName: string,
  listingTitle: string,
  listingId: string
) {
  const { VideoExpiringSoon } = await import('emails/VideoExpiringSoon');
  return sendEmail({
    to,
    subject: "Action needed: Video expires in 5 days",
    react: VideoExpiringSoon({ landlordName, listingTitle, listingId }),
  });
}

export async function sendVisitConfirmation(
  to: string,
  recipientName: string,
  listingTitle: string,
  visitDate: string,
  visitTime: string,
  otherPartyName: string,
  otherPartyPhone: string,
  address: string,
  isLandlord: boolean
) {
  const { VisitConfirmation } = await import('emails/VisitConfirmation');
  return sendEmail({
    to,
    subject: `Visit confirmed: ${listingTitle} on ${visitDate}`,
    react: VisitConfirmation({ 
      recipientName, 
      listingTitle, 
      visitDate, 
      visitTime, 
      otherPartyName, 
      otherPartyPhone, 
      address, 
      isLandlord 
    }),
  });
}