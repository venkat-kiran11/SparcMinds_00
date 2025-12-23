import React from "react";

const RefundPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark font-sans">
      {/* ================= Top Header ================= */}
      <header className="bg-gray-900 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 font-semibold tracking-wide">
          SKILLUPSPARCMINDS EDU-TECH
        </div>
      </header>

      {/* ================= Yellow Banner ================= */}
      <section className="bg-yellow-400 py-6 text-center font-semibold">
        <p className="text-xl">Refund Policy</p>
        <p className="text-xs tracking-wide pb-3">
          SKILLUPSPARCMINDS EDU-TECH
        </p>
      </section>

      {/* ================= Main Content ================= */}
      <main className="max-w-6xl mx-auto px-4 ">
        <div className="bg-white rounded-lg shadow-lg p-8 -mt-6 mb-10 bg-dark">
          <h2 className="text-xl font-bold mb-2">
            Refund Policy – SparcMinds Edu-Tech
          </h2>

          <p className="text-sm text-gray-700">
            <strong>Effective Date:</strong> 18/11/2025
          </p>
          <p className="text-sm text-gray-700 mb-6">
            <strong>Contact:</strong> 7997486159
          </p>

          {/* 1. Introduction */}
          <h3 className="font-bold text-sm mb-2">1. Introduction</h3>
          <p className="text-sm text-gray-700">
            SparcMinds Edu-Tech is committed to delivering quality education and
            professional training services. This Refund Policy outlines the
            terms and conditions under which learners may request refunds.
          </p>

          {/* 2. Scope */}
          <h3 className="font-bold text-sm mt-6 mb-2">2. Scope</h3>
          <p className="text-sm text-gray-700">
            This policy applies to all online, offline, and hybrid courses,
            certification programs, workshops, and training services.
          </p>

          {/* 3. Refund Eligibility Period */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            3. Refund Eligibility Period
          </h3>
          <p className="text-sm text-gray-700">
            Learners may request a refund within{" "}
            <strong>5 to 7 calendar days</strong> from the date of registration.
          </p>

          {/* 4. Eligibility Conditions */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            4. Eligibility Conditions
          </h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Request submitted within the refund window.</li>
            <li>Less than 20% course content accessed.</li>
            <li>No certificate or internship benefits issued.</li>
            <li>Compliance with Terms & Code of Conduct.</li>
          </ul>

          {/* 5. Non-Refundable Cases */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            5. Non-Refundable Cases
          </h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Requests after 7 days.</li>
            <li>Significant course usage.</li>
            <li>Personal or technical issues.</li>
            <li>Discounted or promotional enrollments.</li>
            <li>Certificate issuance or completion.</li>
            <li>Policy violations.</li>
          </ul>

          {/* 6. Refund Request Process */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            6. Refund Request Process
          </h3>
          <ol className="list-decimal text-sm text-gray-700 pl-5 space-y-1">
            <li>Submit a written request via official channels.</li>
            <li>Provide registration and course details.</li>
            <li>Ensure eligibility compliance.</li>
          </ol>

          {/* 7. Review and Approval */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            7. Review and Approval
          </h3>
          <p className="text-sm text-gray-700">
            Refund requests are reviewed within 5–7 business days. Approval is
            at the sole discretion of SparcMinds Edu-Tech.
          </p>

          {/* 8. Refund Processing */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            8. Refund Processing
          </h3>
          <ul className="list-disc text-sm text-gray-700 pl-5 space-y-1">
            <li>Processed within 7–10 business days.</li>
            <li>Credited to original payment method.</li>
            <li>Gateway or tax deductions may apply.</li>
          </ul>

          {/* 9. Course Cancellation */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            9. Course Cancellation
          </h3>
          <p className="text-sm text-gray-700">
            If SparcMinds Edu-Tech cancels a course, learners receive a full
            refund or transfer option.
          </p>

          {/* 10. Legal */}
          <h3 className="font-bold text-sm mt-6 mb-2">
            10. Legal Compliance
          </h3>
          <p className="text-sm text-gray-700">
            Governed by Indian laws including the Consumer Protection Act, 2019
            and IT Act, 2000.
          </p>

          {/* Closing */}
          <p className="text-sm text-gray-700 mt-6 font-semibold">
            By enrolling, learners acknowledge acceptance of this Refund Policy.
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

export default RefundPolicy;