import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./LearnMore.css";
import cloud from "../assets/Cloud computing.png";

export default function LearnMoreComputing(): JSX.Element {
  return (
    <div>

      {/* HERO */}
      <div className="container hero-wrapper">
        <img
          src={cloud}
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
              CLOUD COMPUTING TRAINING PROGRAM WITH REAL-TIME PROJECTS &
              INDUSTRY CERTIFICATION
            </h2>

            <p className="page-text">
              Transform into an industry-ready Cloud Computing professional by
              mastering end-to-end cloud infrastructure and application
              deployment. This program delivers deep hands-on experience with
              cloud platforms, networking, virtualization, storage, security,
              monitoring, and automation using real-world projects.
            </p>

            <h5 className="section-title">Target Audience</h5>
            <ul>
              <li>Graduates and freshers starting Cloud careers</li>
              <li>IT professionals transitioning to Cloud Engineer roles</li>
              <li>System Administrators & Infrastructure Engineers</li>
              <li>Developers moving to cloud-native deployments</li>
            </ul>

            <h5 className="section-title">Course Outcomes</h5>
            <ul>
              <li>Design & deploy scalable cloud infrastructure</li>
              <li>Hands-on experience with AWS cloud services</li>
              <li>Real-time project implementation & interview readiness</li>
            </ul>

            <h5 className="section-title">Syllabus Breakdown</h5>
            <p>Below is a day-wise professional syllabus designed to take learners from cloud fundamentals to real-world projects.
              Each day includes hands-on labs, practical assignments, and interview-focused topics.</p>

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
                          <li><strong>Day 1:</strong> Introduction to Cloud Computing</li>
                          <li><strong>Day 2:</strong> Cloud Service Models — IaaS, PaaS, SaaS</li>
                          <li><strong>Day 3:</strong> Cloud Deployment Models</li>
                          <li><strong>Day 4:</strong> Virtualization Basics</li>
                          <li><strong>Day 5:</strong> Cloud Architecture Overview</li>
                          <li><strong>Day 6:</strong> Networking Basics</li>
                          <li><strong>Day 7:</strong> IP Addressing & DNS</li>
                          <li><strong>Day 8:</strong> Linux Introduction</li>
                          <li><strong>Day 9:</strong> Linux File System</li>
                          <li><strong>Day 10:</strong> Linux Commands</li>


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
                          <li><strong>Day 11:</strong> Linux Users & Permissions</li>
                          <li><strong>Day 12:</strong> Shell Scripting Basics</li>
                          <li><strong>Day 13:</strong> Version Control Introduction</li>
                          <li><strong>Day 14:</strong> Git Basics</li>
                          <li><strong>Day 15:</strong> GitHub Workflow</li>
                          <li><strong>Day 16:</strong> Cloud Providers Overview</li>
                          <li><strong>Day 17:</strong> AWS Account Setup</li>
                          <li><strong>Day 18:</strong> AWS Global Infrastructure</li>
                          <li><strong>Day 19:</strong> IAM Users & Roles</li>
                          <li><strong>Day 20:</strong> IAM Policies</li>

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
                          <li><strong>Day 21:</strong> EC2 Introduction</li>
                          <li><strong>Day 22:</strong> EC2 Instance Types</li>
                          <li><strong>Day 23:</strong> AMI & Key Pairs</li>
                          <li><strong>Day 24:</strong> Security Groups</li>
                          <li><strong>Day 25:</strong> Elastic IPs</li>
                          <li><strong>Day 26:</strong> EBS Volumes</li>
                          <li><strong>Day 27:</strong> Snapshots & Backup</li>
                          <li><strong>Day 28:</strong> Auto Scaling</li>
                          <li><strong>Day 29:</strong> Load Balancer</li>
                          <li><strong>Day 30:</strong> EC2 Hands-on Lab</li>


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
                          <li><strong>Day 31:</strong> S3 Introduction</li>
                          <li><strong>Day 32:</strong> Buckets & Objects</li>
                          <li><strong>Day 33:</strong> S3 Versioning & Lifecycle</li>
                          <li><strong>Day 34:</strong> S3 Security & Policies</li>
                          <li><strong>Day 35:</strong> Static Website Hosting</li>
                          <li><strong>Day 36:</strong> CloudFront CDN</li>
                          <li><strong>Day 37:</strong> RDS Introduction</li>
                          <li><strong>Day 38:</strong> RDS Engines</li>
                          <li><strong>Day 39:</strong> Backup & Recovery</li>
                          <li><strong>Day 40:</strong> DynamoDB Basics</li>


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
                          <li><strong>Day 41:</strong> NoSQL Concepts</li>
                          <li><strong>Day 42:</strong> VPC Introduction</li>
                          <li><strong>Day 43:</strong> Subnets & Route Tables</li>
                          <li><strong>Day 44:</strong> Internet & NAT Gateways</li>
                          <li><strong>Day 45:</strong> VPC Peering</li>
                          <li><strong>Day 46:</strong> Cloud Monitoring Overview</li>
                          <li><strong>Day 47:</strong> CloudWatch Metrics</li>
                          <li><strong>Day 48:</strong> CloudWatch Logs</li>
                          <li><strong>Day 49:</strong> CloudTrail</li>
                          <li><strong>Day 50:</strong> AWS Config</li>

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

                          <li><strong>Day 51:</strong> Serverless Computing</li>
                          <li><strong>Day 52:</strong> AWS Lambda</li>
                          <li><strong>Day 53:</strong> API Gateway</li>
                          <li><strong>Day 54:</strong> Step Functions</li>
                          <li><strong>Day 55:</strong> EventBridge</li>
                          <li><strong>Day 56:</strong> Container Basics</li>
                          <li><strong>Day 57:</strong> Docker Introduction</li>
                          <li><strong>Day 58:</strong> Docker Images & Containers</li>
                          <li><strong>Day 59:</strong> Docker Compose</li>
                          <li><strong>Day 60:</strong> ECR & ECS</li>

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
                          <li><strong>Day 61:</strong> Kubernetes Introduction</li>
                          <li><strong>Day 62:</strong> Pods & Services</li>
                          <li><strong>Day 63:</strong> Deployments & Scaling</li>
                          <li><strong>Day 64:</strong> CI/CD Concepts</li>
                          <li><strong>Day 65:</strong> Jenkins Introduction</li>
                          <li><strong>Day 66:</strong> Jenkins Pipelines</li>
                          <li><strong>Day 67:</strong> CI/CD with AWS</li>
                          <li><strong>Day 68:</strong> Infrastructure as Code</li>
                          <li><strong>Day 69:</strong> Terraform Basics</li>
                          <li><strong>Day 70:</strong> Cloud Security Overview</li>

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
                          <li><strong>Day 71:</strong> AWS Shared Responsibility Model</li>
                          <li><strong>Day 72:</strong> Encryption & KMS</li>
                          <li><strong>Day 73:</strong> Security Best Practices</li>
                          <li><strong>Day 74:</strong> Cost Management Tools</li>
                          <li><strong>Day 75:</strong> AWS Billing & Pricing</li>
                          <li><strong>Day 76:</strong> High Availability Design</li>
                          <li><strong>Day 77:</strong> Disaster Recovery</li>
                          <li><strong>Day 78:</strong> Performance Optimization</li>
                          <li><strong>Day 79:</strong> Cloud Migration Strategies</li>
                          <li><strong>Day 80:</strong> Hybrid Cloud Concepts</li>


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
                      Day 81 – Day 90
                    </button>
                    <div id="cloud9" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li><strong>Day 81:</strong> Cloud Project Planning</li>
                          <li><strong>Day 82:</strong> Architecture Design</li>
                          <li><strong>Day 83:</strong> Resource Provisioning</li>
                          <li><strong>Day 84:</strong> Application Deployment</li>
                          <li><strong>Day 85:</strong> Monitoring & Logging</li>
                          <li><strong>Day 86:</strong> Security Hardening</li>
                          <li><strong>Day 87:</strong> Cost Optimization</li>
                          <li><strong>Day 88:</strong> Final Project Testing</li>
                          <li><strong>Day 89:</strong> Documentation & Review</li>
                          <li><strong>Day 90:</strong> Interview Preparation & Wrap-up</li>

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
}