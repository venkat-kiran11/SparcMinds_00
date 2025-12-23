import React from "react";

const HelpCenter: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark font-sans">
      {/* ================= Top Header ================= */}
      <header className="bg-gray-900 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 font-semibold tracking-wide">
          SKILLUP.SPARCMINDS EDU-TECH
        </div>
      </header>

      {/* ================= Yellow Banner ================= */}
      <section className="bg-yellow-400 py-6 text-center font-semibold">
        <h1>Help Center</h1>
        <p className="text-xs tracking-wide pb-3">
          SKILLUP.SPARCMINDS EDU-TECH
        </p>
      </section>

      {/* ================= Main Content ================= */}
      <main className="max-w-6xl mx-auto px-4 ">
        <div className="bg-white rounded-lg shadow-lg p-8 -mt-6 mb-10 bg-dark">
          <h2 className="text-xl font-bold mb-4">
            Help Center – SparcMinds Edu-Tech
          </h2>

          <p className="text-sm text-gray-700 mb-4">
            Welcome to the SparcMinds Edu-Tech Help Center. This section is
            designed to provide reliable support and essential information to
            learners, applicants, and partners using our platform.
          </p>

          <p className="text-sm text-gray-700 mb-6">
            We are committed to delivering transparent assistance to ensure a
            smooth and informed learning experience.
          </p>

          {/* Support Services */}
          <h3 className="font-bold text-sm mb-2">Support Services We Offer</h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Course enrollment, access, and program details</li>
            <li>Internship, certification, and assessment queries</li>
            <li>Payment processing, invoices, and refund-related requests</li>
            <li>Account login, profile management, and platform usage</li>
            <li>Technical issues during live or recorded sessions</li>
            <li>General inquiries about SparcMinds Edu-Tech services</li>
          </ul>

          <p className="text-xs text-gray-600 mt-3">
            Note: Support services are limited to official offerings published
            on the SparcMinds Edu-Tech website and platforms.
          </p>

          {/* Contact Info */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            Contact Information
          </h3>

          <p className="text-sm text-gray-700">
            <strong>Email:</strong> support@sparcmindsedutech.com
          </p>
          <p className="text-sm text-gray-700">
            <strong>Phone / WhatsApp:</strong> +91 7997486159
          </p>
          <p className="text-sm text-gray-700">
            <strong>Support Hours:</strong> Monday to Saturday, 10:00 AM – 6:00
            PM (IST)
          </p>
          <p className="text-xs text-gray-600">
            (Excluding public holidays)
          </p>

          {/* Response Time */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            Response Time Commitment
          </h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Email queries: 24–48 business hours</li>
            <li>Phone / WhatsApp queries: Within the same business day</li>
          </ul>

          {/* FAQ */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            Frequently Asked Questions (FAQs)
          </h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Course structure, duration, and eligibility</li>
            <li>Certification issuance and verification</li>
            <li>Internship opportunities and learning outcomes</li>
            <li>Refund, cancellation, and rescheduling policies</li>
            <li>Platform access and technical requirements</li>
          </ul>

          {/* Disclaimer */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            Legal Disclaimer
          </h3>
          <p className="text-sm text-gray-700">
            SparcMinds Edu-Tech provides educational and skill-development
            services only. We do not guarantee employment, salary levels, or job
            placement outcomes unless explicitly stated in a written agreement.
          </p>

          <p className="text-sm text-gray-700 mt-2">
            All programs, policies, pricing, and content are subject to change
            without prior notice.
          </p>

          {/* Data Privacy */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            Data Privacy & Security
          </h3>
          <p className="text-sm text-gray-700">
            All user communications and personal data are handled in accordance
            with our Privacy Policy and applicable data protection laws.
          </p>

          {/* Closing */}
          <p className="text-sm text-gray-700 mt-6 font-semibold">
            We are committed to building bright paths through transparent
            support and learner-first practices.
          </p>
        </div>
      </main>

      {/* ================= Footer ================= */}
      <footer className="bg-white border-t py-6 text-sm">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <h4 className="font-bold mb-2">SKILLUP</h4>
            <p className="text-gray-600">
              Transforming learners into industry-ready professionals.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-2">Quick Links</h4>
            <ul className="text-gray-600 space-y-1">
              <li>About</li>
              <li>Courses</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-2">Support</h4>
            <ul className="text-gray-600 space-y-1">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-2">Contact</h4>
            <p className="text-gray-600">Phone: +91 7997486159</p>
            <p className="text-gray-600">
              SKILLUPSPARCMINDS EDU-TECH, India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HelpCenter;