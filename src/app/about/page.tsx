export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">About NestMate</h1>
        
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">What is NestMate?</h2>
          <div className="prose prose-slate lg:prose-lg max-w-none">
            <p className="text-slate-600 leading-relaxed mb-6">
              NestMate is India's first student-exclusive housing marketplace. We built this platform to solve the 
              most common problems students face when looking for accommodation: fake listings, unprofessional 
              landlords, and unsafe localities. Every property on NestMate is verified by our team, ensuring that 
              every listing includes a video walkthrough so you see exactly what you get before you even visit.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We work directly with verified landlords and property owners to bring you authentic listings. 
              No brokers, no middlemen, no hidden fees. Just students connecting directly with trusted landlords 
              in a safe and transparent environment.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Story</h2>
          <div className="prose prose-slate lg:prose-lg max-w-none">
            <p className="text-slate-600 leading-relaxed">
              NestMate was built by a CSE student who struggled to find a PG near college. After spending weeks 
              searching through fake listings, dealing with unresponsive brokers, and visiting properties that 
              looked nothing like their photos, I knew there had to be a better way.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The breaking point came when I paid a broker commission of ₹5,000 only to discover the property 
              was already occupied. That's when I decided to build NestMate - a platform where students can 
              find verified, video-documented properties directly from landlords, eliminating the entire broker 
              ecosystem and the problems that come with it.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-teal-600">01</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Search & Filter</h3>
              <p className="text-slate-600 text-sm">
                Filter by budget, distance from college, amenities. See only video-verified listings.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-teal-600">02</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Watch Video Walkthrough</h3>
              <p className="text-slate-600 text-sm">
                Every listing shows a landlord-recorded 3-minute walkthrough. No fake photos. Ever.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-teal-600">03</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Unlock Contact — Rs 149</h3>
              <p className="text-slate-600 text-sm">
                Pay once to get landlord's number directly. No subscription. No broker commission.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h2>
          <div className="prose prose-slate lg:prose-lg max-w-none">
            <p className="text-slate-600 leading-relaxed">
              Have questions, feedback, or need help with your search? We'd love to hear from you. 
              Email us at <a href="mailto:hello@nestmate.in" className="text-teal-600 hover:text-teal-700 font-medium">hello@nestmate.in</a> 
              and we'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}