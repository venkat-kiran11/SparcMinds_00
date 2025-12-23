import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./LearnMore.css";
import cyber from "../assets/cyber security (2).png";

const LearnMoreCyber: React.FC = (): JSX.Element => {
  return (
    <div>
      {/* HERO */}
      <div className="container hero-wrapper">
        <img
          src={cyber}
          alt="Cloud Computing Training"
          className="w-100 hero-image"
          height={600}
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="container mt-5">
        <div className="row">
          {/* LEFT CONTENT */}
          <div className="col-lg-8">
            <h2 className="page-title">
              CYBER SECURITY TRAINING PROGRAM WITH REAL-TIME PROJECTS & INDUSTRY
              CERTIFICATION
            </h2>

            <p className="page-text">
              Transform into an industry-ready Cyber Security professional by
              mastering end-to-end security concepts, tools, and practices. This
              program delivers deep hands-on experience in network security,
              system hardening, threat detection, vulnerability assessment,
              penetration testing, incident response, and security monitoring
              through real-world projects and practical labs.
            </p>

            <h5 className="section-title">Target Audience</h5>
            <ul>
              <li>Graduates and freshers aspiring to start a career in Cyber Security</li>
              <li>IT professionals transitioning into Cyber Security roles</li>
              <li>System and Network Administrators looking to enhance security skills</li>
              <li>Developers interested in application and web security</li>
              <li>SOC analysts, security analysts, and aspiring ethical hackers</li>
              <li>Professionals aiming for roles in penetration testing and threat analysis</li>
            </ul>

            <h5 className="section-title">Course Outcomes</h5>
            <ul>
              <li>Understand and apply core cyber security concepts and best practices</li>
              <li>Identify, analyze, and mitigate cyber threats and vulnerabilities</li>
              <li>Hands-on experience with security tools, labs, and real-world attack scenarios</li>
              <li>Perform vulnerability assessment and penetration testing</li>
              <li>Gain practical knowledge in network, web, and cloud security</li>
              <li>Incident response, log analysis, and security monitoring skills</li>
              <li>Real-time project implementation and interview readiness for cyber security roles</li>
            </ul>

            <h5 className="section-title">Syllabus Breakdown</h5>
            <p>
              Below is a day-wise professional Cyber Security syllabus designed to
              take learners from foundational security concepts to real-world
              defensive and offensive security projects. Each day includes
              hands-on labs, practical assignments, real-time attack and defense
              scenarios, and interview-focused topics.
            </p>

            {/* ACCORDIONS */}
            <div className="row mt-4">
              <div className="col-md-6">
                <div className="accordion">
                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud1"
                    >
                      Day 1 – Day 10
                    </button>
                    <div id="cloud1" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li>Day 1: Introduction to Cyber Security</li>
                          <li>Day 2: Cyber Threat Landscape</li>
                          <li>Day 3: CIA Triad</li>
                          <li>Day 4: Types of Hackers</li>
                          <li>Day 5: Cyber Ethics & Laws</li>
                          <li>Day 6: Networking Basics</li>
                          <li>Day 7: OSI Model</li>
                          <li>Day 8: TCP/IP Model</li>
                          <li>Day 9: IP Addressing</li>
                          <li>Day 10: Ports & Protocols</li>

                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud2"
                    >
                      Day 11 – Day 20
                    </button>
                    <div id="cloud2" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li>Day 11: Linux Introduction</li>
                          <li>Day 12: Linux File System</li>
                          <li>Day 13: Linux Commands</li>
                          <li>Day 14: Users & Permissions</li>
                          <li>Day 15: Linux Networking</li>
                          <li>Day 16: Windows Architecture</li>
                          <li>Day 17: Windows Security Basics</li>
                          <li>Day 18: Malware Overview</li>
                          <li>Day 19: Virus & Worms</li>
                          <li>Day 20: Trojans & Ransomware</li>

                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud3"
                    >
                      Day 21 – Day 30
                    </button>
                    <div id="cloud3" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li>Day 21: Password Attacks</li>
                          <li>Day 22: Brute Force Attacks</li>
                          <li>Day 23: Dictionary Attacks</li>
                          <li>Day 24: Cryptography Basics</li>
                          <li>Day 25: Symmetric Encryption</li>
                          <li>Day 26: Asymmetric Encryption</li>
                          <li>Day 27: Hashing & Digital Signatures</li>
                          <li>Day 28: PKI Concepts</li>
                          <li>Day 29: Web Application Basics</li>
                          <li>Day 30: HTTP & HTTPS</li>


                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud4"
                    >
                      Day 31 – Day 40
                    </button>
                    <div id="cloud4" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>

                          <li>Day 31: OWASP Top 10 Overview</li>
                          <li>Day 32: SQL Injection</li>
                          <li>Day 33: Cross Site Scripting (XSS)</li>
                          <li>Day 34: CSRF Attacks</li>
                          <li>Day 35: Authentication Issues</li>
                          <li>Day 36: Authorization Issues</li>
                          <li>Day 37: Security Testing Methodology</li>
                          <li>Day 38: Footprinting</li>
                          <li>Day 39: Reconnaissance</li>
                          <li>Day 40: Scanning Techniques</li>


                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud5"
                    >
                      Day 41 – Day 50
                    </button>
                    <div id="cloud5" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li>Day 41: Nmap Deep Dive</li>
                          <li>Day 42: Vulnerability Assessment</li>
                          <li>Day 43: Penetration Testing Lifecycle</li>
                          <li>Day 44: Exploitation Techniques</li>
                          <li>Day 45: Metasploit Framework</li>
                          <li>Day 46: Post Exploitation</li>
                          <li>Day 47: Privilege Escalation</li>
                          <li>Day 48: Social Engineering Attacks</li>
                          <li>Day 49: Phishing Techniques</li>
                          <li>Day 50: Email Security</li>

                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="accordion">
                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud6"
                    >
                      Day 51 – Day 60
                    </button>
                    <div id="cloud6" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>

                          <li>Day 51: Firewall Concepts</li>
                          <li>Day 52: IDS & IPS</li>
                          <li>Day 53: SIEM Fundamentals</li>
                          <li>Day 54: Log Analysis</li>
                          <li>Day 55: Incident Response</li>
                          <li>Day 56: Digital Forensics Basics</li>
                          <li>Day 57: Disk Forensics</li>
                          <li>Day 58: Memory Forensics</li>
                          <li>Day 59: Network Forensics</li>
                          <li>Day 60: Cloud Security Basics</li>

                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud7"
                    >
                      Day 61 – Day 70
                    </button>
                    <div id="cloud7" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li>Day 61: AWS Security Overview</li>
                          <li>Day 62: IAM & Access Control</li>
                          <li>Day 63: Cloud Network Security</li>
                          <li>Day 64: Encryption & KMS</li>
                          <li>Day 65: Security Compliance</li>
                          <li>Day 66: Risk Management</li>
                          <li>Day 67: Security Auditing</li>
                          <li>Day 68: SOC Operations</li>
                          <li>Day 69: Threat Intelligence</li>
                          <li>Day 70: Advanced Persistent Threats</li>

                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud8"
                    >
                      Day 71 – Day 80
                    </button>
                    <div id="cloud8" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>

                          <li>Day 71: Zero Trust Security</li>
                          <li>Day 72: Endpoint Security</li>
                          <li>Day 73: Web Application Security Testing</li>
                          <li>Day 74: API Security</li>
                          <li>Day 75: Mobile Security Basics</li>
                          <li>Day 76: DevSecOps Introduction</li>
                          <li>Day 77: CI/CD Security</li>
                          <li>Day 78: Cyber Security Project Planning</li>
                          <li>Day 79: Threat Modeling</li>
                          <li>Day 80: Project Implementation</li>

                        </ul>
                      </div>
                    </div>
                  </div>


                  <div className="accordion-item">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#cloud9"
                    >
                      Day 81 – Day 87
                    </button>
                    <div id="cloud9" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li>Day 81: Project Testing</li>
                          <li>Day 82: Project Documentation</li>
                          <li>Day 83: Resume Preparation</li>
                          <li>Day 84: Mock Interviews</li>
                          <li>Day 85: Certification Guidance</li>
                          <li>Day 86: Career Roadmap</li>
                          <li>Day 87: Final Assessment</li>
                        </ul>
                      </div>
                    </div>
                  </div>



                </div>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="col-lg-4">
            <div className="card sidebar-card">
              <div className="card-body">
                <h6>Course Highlights</h6>
                <ul>
                  <li>Live Instructor-led Training</li>
                  <li>Hands-on Real-Time Projects</li>
                  <li>Interview & Placement Support</li>
                </ul>

                <h6 className="mt-3">Duration</h6>
                <ul>
                  <li>10–12 Weeks</li>
                  <li>Recorded Sessions Available</li>
                </ul>

                <a href="#contact" className="btn btn-warning w-100 mt-3">
                  Enroll Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div className="container contact-section" id="contact">
        <div className="contact-box text-center">
          <h2>Contact Us</h2>
          <p>For more information about SKILLUP.SPARCMINDS</p>
          <a className="btn btn-warning btn-lg" href="tel:+917997486159">
            +91 7997486159
          </a>
        </div>
      </div>

      <div className="page-bottom-space"></div>
    </div>
  );
};

export default LearnMoreCyber;