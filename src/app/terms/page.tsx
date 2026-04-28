export default function Terms() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">Terms of Service</h1>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
          <div className="prose prose-slate lg:prose-lg max-w-none">
            <p className="text-slate-500 mb-8">Last Updated: April 2026</p>
            
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-slate-600 mb-6">
              By accessing or using NestMate, you agree to be bound by these Terms of Service. If you do not agree 
              to these terms, please do not use our platform.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Platform Role</h2>
            <p className="text-slate-600 mb-4">
              NestMate is a marketplace that connects students with landlords. We are not a party to any rental 
              agreement and do not guarantee the accuracy of listings. While we verify properties, the final 
              rental relationship is between you and the landlord.
            </p>
            <p className="text-slate-600 mb-6">
              <strong>Important:</strong> We are not responsible for deposit disputes, rental agreements, or any 
              issues that arise between students and landlords after contact is made.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. User Responsibilities</h2>
            <p className="text-slate-600 mb-4">
              As a user of NestMate, you agree to:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Provide accurate, truthful information when creating an account</li>
              <li>Landlords must ensure all property details, photos, and videos are authentic and up-to-date</li>
              <li>Students must use the platform for legitimate housing searches only</li>
              <li>Not share unlocked contact details with others who haven't paid</li>
              <li>Respect the privacy and rights of other users</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Video Content Policy</h2>
            <p className="text-slate-600 mb-4">
              All video walkthroughs must:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Accurately represent the current condition of the property</li>
              <li>Be recorded by the landlord or authorized representative</li>
              <li>Not contain misleading or deceptive content</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>
            <p className="text-slate-600 mb-6">
              Violations may result in listing removal and account suspension.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Payment Terms</h2>
            <p className="text-slate-600 mb-4">
              Contact unlock fees are processed through Razorpay and are:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Non-refundable once contact details are revealed</li>
              <li>Subject to Razorpay's terms and conditions</li>
              <li>Refundable only in cases of verified fraudulent listings</li>
              <li>Valid for one-time access to landlord contact information</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. User Conduct</h2>
            <p className="text-slate-600 mb-4">
              You agree not to:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2">
              <li>Use the platform for illegal or unauthorized purposes</li>
              <li>Harass, threaten, or abuse other users</li>
              <li>Post false or misleading information</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">7. Intellectual Property</h2>
            <p className="text-slate-600 mb-6">
              All content on NestMate, including text, graphics, logos, and software, is owned by NestMate or 
              our licensors and is protected by copyright and other intellectual property laws.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">8. Dispute Resolution</h2>
            <p className="text-slate-600 mb-6">
              Any disputes between users should be resolved directly between the parties involved. NestMate is not 
              responsible for mediating disputes between students and landlords. For issues with the platform 
              itself, please contact our support team.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">9. Limitation of Liability</h2>
            <p className="text-slate-600 mb-6">
              NestMate is not liable for any direct, indirect, incidental, or consequential damages arising from 
              your use of the platform, including but not limited to damages from rental disputes, property issues, 
              or financial losses.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">10. Termination</h2>
            <p className="text-slate-600 mb-6">
              We reserve the right to suspend or terminate accounts that violate these terms. Users may also 
              delete their accounts at any time through their account settings.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">11. Changes to Terms</h2>
            <p className="text-slate-600 mb-6">
              We may update these terms from time to time. Changes will be effective immediately upon posting. 
              Your continued use of the platform constitutes acceptance of any changes.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">12. Contact Information</h2>
            <p className="text-slate-600">
              If you have questions about these Terms of Service, please contact us at 
              <a href="mailto:hello@nestmate.in" className="text-teal-600 hover:text-teal-700 font-medium"> hello@nestmate.in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}