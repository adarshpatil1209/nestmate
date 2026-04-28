export default function Privacy() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">Privacy Policy</h1>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
          <div className="prose prose-slate lg:prose-lg max-w-none">
            <p className="text-slate-500 mb-8">Last Updated: April 2026</p>
            
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
            <p className="text-slate-600 mb-4">
              We collect information you provide directly to us, such as when you create an account, list a property, 
              or contact a landlord. This includes:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, email address, phone number</li>
              <li><strong>Location Data:</strong> College location, preferred areas for accommodation</li>
              <li><strong>Identity Documents:</strong> For landlords - Aadhaar card, PAN card for verification</li>
              <li><strong>Payment Information:</strong> Razorpay payment details (processed securely by Razorpay)</li>
              <li><strong>Usage Data:</strong> How you interact with our platform, search preferences</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="text-slate-600 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Provide and maintain our services</li>
              <li>Verify user identities and property authenticity</li>
              <li>Facilitate connections between students and landlords</li>
              <li>Send important notifications (visit confirmations, payment receipts)</li>
              <li>Improve our platform and user experience</li>
              <li>Prevent fraud and ensure platform safety</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Third-Party Services</h2>
            <p className="text-slate-600 mb-4">
              We use the following third-party services to operate our platform:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li><strong>Razorpay:</strong> For secure payment processing</li>
              <li><strong>Cloudflare:</strong> For video hosting and CDN services</li>
              <li><strong>Supabase:</strong> For database and authentication services</li>
              <li><strong>Google OAuth:</strong> For user authentication</li>
              <li><strong>Resend:</strong> For email notifications</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Data Sharing</h2>
            <p className="text-slate-600 mb-4">
              We only share your contact details with other users when you explicitly authorize it:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Student contact details are shared with landlords only after payment</li>
              <li>Landlord contact details are shared with students only after payment</li>
              <li>We do not sell your personal data to third parties</li>
              <li>We do not share your data with advertisers</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Data Security</h2>
            <p className="text-slate-600 mb-6">
              We implement appropriate security measures to protect your personal information, including:
              encryption in transit and at rest, secure authentication, and regular security audits.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. Data Retention</h2>
            <p className="text-slate-600 mb-6">
              We retain your personal information only as long as necessary to provide our services and comply 
              with legal obligations. You can request data deletion at any time.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">7. Your Rights</h2>
            <p className="text-slate-600 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Delete your account and data</li>
              <li>Opt-out of marketing communications</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">8. Data Deletion Request</h2>
            <p className="text-slate-600 mb-6">
              To request data deletion, email us at <a href="mailto:hello@nestmate.in" className="text-teal-600 hover:text-teal-700 font-medium">hello@nestmate.in</a> 
              with "Data Deletion Request" in the subject line. We will process your request within 30 days.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">9. Contact Us</h2>
            <p className="text-slate-600">
              If you have any questions about this Privacy Policy, please contact us at 
              <a href="mailto:hello@nestmate.in" className="text-teal-600 hover:text-teal-700 font-medium"> hello@nestmate.in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}