import React from "react";

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark font-sans py-5">
      {/* ================= Top Header ================= */}
      <header className="bg-gray-900 text-white text-sm py-5">
        <div className="max-w-7xl mx-auto px-4 font-semibold tracking-wide">
          SKILLUPSPARCMINDS EDU-TECH
        </div>
      </header>

      {/* ================= Yellow Banner ================= */}
      <section className="bg-yellow-400 py-6 text-center font-semibold">
        <h3 className="text-xl">Privacy Policy</h3>
        <p className="text-xs tracking-wide pb-3">
          SKILLUPSPARCMINDS EDU-TECH
        </p>
      </section>

      {/* ================= Main Content ================= */}
      <main className="max-w-6xl mx-auto px-4 ">
        <div className="bg-white rounded-lg shadow-lg p-8 -mt-6 mb-10 bg-dark">
          <h2 className="text-xl font-bold mb-4">
            Privacy Policy – SparcMinds Edu-Tech
          </h2>

          <p className="text-sm text-gray-700">
            <strong>Effective Date:</strong> 18/11/2025
          </p>
          <p className="text-sm text-gray-700 mb-6">
            <strong>Contact:</strong> 7997486159
          </p>

          {/* 1. Data We Collect */}
          <h3 className="font-bold text-sm mb-2">1. Data We Collect</h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Personal information: name, phone number, email.</li>
            <li>Usage data, activity logs, and learning progress.</li>
            <li>Device information: IP address, browser, operating system.</li>
            <li>Analytics and performance data.</li>
          </ul>

          {/* 2. Legal Basis */}
          <h3 className="font-bold text-sm mt-6 mb-2">2. Legal Basis</h3>
          <p className="text-sm text-gray-700">Data is processed according to:</p>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Information Technology Act, 2000</li>
            <li>IT (Reasonable Security Practices & Procedures) Rules, 2011</li>
            <li>Consumer Protection (E-Commerce) Rules</li>
          </ul>

          {/* 3. Data Usage */}
          <h3 className="font-bold text-sm mt-6 mb-2">3. Data Usage</h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>User account management</li>
            <li>Tracking learning progress and issuing certificates</li>
            <li>Sending notifications and communications</li>
            <li>Security monitoring and fraud prevention</li>
            <li>Legal and regulatory compliance</li>
          </ul>

          {/* 4. Data Sharing */}
          <h3 className="font-bold text-sm mt-6 mb-2">4. Data Sharing</h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Shared with payment processors</li>
            <li>Shared with hosting and cloud service providers</li>
            <li>Shared with government authorities when legally required</li>
            <li>
              <strong>We do not sell or rent your personal data</strong>
            </li>
          </ul>

          {/* 5. Security Measures */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            5. Security Measures
          </h3>
          <p className="text-sm text-gray-700">
            In compliance with Section 43A of the IT Act, SparcMinds Edu-Tech
            implements:
          </p>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Secure servers and access controls</li>
            <li>Encrypted data transmission</li>
            <li>Regular cybersecurity audits</li>
            <li>Advanced data protection safeguards</li>
          </ul>

          {/* 6. User Rights */}
          <h3 className="font-bold text-sm mt-6 mb-2">6. User Rights</h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Request access to your personal data</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of data (as permitted by law)</li>
          </ul>

          {/* 7. Data Retention */}
          <h3 className="font-bold text-sm mt-6 mb-2">7. Data Retention</h3>
          <p className="text-sm text-gray-700">
            Personal data is retained for operational purposes and legal
            compliance for a period of <strong>3 to 7 years</strong>.
          </p>

          {/* 8. Child Data Protection */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            8. Child Data Protection
          </h3>
          <p className="text-sm text-gray-700">
            SparcMinds Edu-Tech does not knowingly collect personal data from
            children without verified parental consent.
          </p>

          {/* 9. Grievance Redressal */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            9. Grievance Redressal
          </h3>
          <p className="text-sm text-gray-700">
            <strong>Grievance Officer</strong>
          </p>
          <p className="text-sm text-gray-700">Phone: 7997486159</p>
          <p className="text-sm text-gray-700">
            Response time: Within 48 hours.
          </p>

          {/* Closing */}
          <p className="text-sm text-gray-700 mt-6 font-semibold">
            By using our services, you acknowledge that you have read,
            understood, and agreed to this Privacy Policy.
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
            <p className="text-gray-600">Phone: 7997486159</p>
            <p className="text-gray-600">
              SKILLUPSPARCMINDS EDU-TECH, India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;