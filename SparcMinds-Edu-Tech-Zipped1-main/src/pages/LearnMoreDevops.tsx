import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./LearnMore.css";
import devops from "../assets/AWS.png";

export default function LearnMoreDevops(): JSX.Element {
  return (
    <div>

      {/* HERO */}
      <div className="container hero-wrapper">
        <img
          src={devops}
          alt="DevOps with AWS Training"
          className="w-100 hero-image"
          height={0}
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="container mt-5">
        <div className="row">

          {/* LEFT CONTENT */}
          <div className="col-lg-8">
            <h2 className="page-title">
              DEVOPS WITH AWS TRAINING PROGRAM WITH REAL-TIME PROJECTS &
              INDUSTRY CERTIFICATION
            </h2>

            <p className="page-text">
              Become a job-ready DevOps Engineer by mastering modern DevOps
              practices and AWS cloud services. This hands-on program focuses
              on CI/CD pipelines, infrastructure automation, containerization,
              and scalable cloud deployments using real-time industry projects.
            </p>

            <h5 className="section-title">Target Audience</h5>
            <ul>
              <li>Graduates and freshers</li>
              <li>System Administrators</li>
              <li>Developers transitioning to DevOps</li>
              <li>AWS Cloud professionals</li>
            </ul>

            <h5 className="section-title">Course Outcomes</h5>
            <ul>
              <li>End-to-end CI/CD pipelines</li>
              <li>AWS production deployments</li>
              <li>Container orchestration with Kubernetes</li>
            </ul>

            <h5 className="section-title">Syllabus Breakdown</h5>
            <p>
              This structured DevOps with AWS syllabus is designed to take learners from DevOps fundamentals
              to real-time AWS deployment and automation projects.
              Each phase includes hands-on labs, real-world scenarios, and interview-oriented practice.
            </p>
            <div className="row mt-4">
              <div className="col-md-6">
                <div className="accordion">
                  <div className="accordion-item">
                    <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#d1">
                      Day 1 – Day 10
                    </button>
                    <div id="d1" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li><strong>Day 1:</strong> What is DevOps? Why DevOps</li>
                          <li><strong>Day 2:</strong> What is SDLC — Phases of SDLC, How DevOps fits</li>
                          <li><strong>Day 3:</strong> Absolute prerequisites for learning DevOps</li>
                          <li><strong>Day 4:</strong> Create VMs — AWS & Azure; Intro to API testing</li>
                          <li><strong>Day 5:</strong> Login to VM and install essential tools</li>
                          <li><strong>Day 6:</strong> Linux basics — Linux vs Windows, Linux architecture</li>
                          <li><strong>Day 7:</strong> Shell scripting for DevOps — Part 1</li>
                          <li><strong>Day 8:</strong> Shell scripting for DevOps — Part 2</li>
                          <li><strong>Day 9:</strong> Shell scripting interview questions</li>
                          <li><strong>Day 10:</strong> Live AWS project using shell scripting</li>

                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#d2">
                      Day 11 – Day 20
                    </button>
                    <div id="d2" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li><strong>Day 11:</strong> Real-time shell scripting project</li>
                          <li><strong>Day 12:</strong> Networking fundamentals</li>
                          <li><strong>Day 13:</strong> Git & GitHub — beginner's guide</li>
                          <li><strong>Day 14:</strong> Best branching strategy</li>
                          <li><strong>Day 15:</strong> Git commands, interview Q&A, Rebase vs Merge (demo)</li>
                          <li><strong>Day 16:</strong> Deploy your first application on AWS</li>
                          <li><strong>Day 17:</strong> Top 15 AWS services used by DevOps engineers</li>
                          <li><strong>Day 18:</strong> Configuration management using Ansible</li>
                          <li><strong>Day 19:</strong> Ansible beginner-level hands-on project</li>
                          <li><strong>Day 20:</strong> Infrastructure as Code using Terraform — concepts</li>

                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#d3">
                      Day 21 – Day 30
                    </button>
                    <div id="d3" className="accordion-collapse collapse">
                      <div className="accordion-body">
                        <ul>
                          <li><strong>Day 21:</strong> Terraform crash course — hands-on</li>
                          <li><strong>Day 22:</strong> What is CI/CD? Detailed explanation</li>
                          <li><strong>Day 23:</strong> Jenkins — zero to hero (setup & pipelines)</li>
                          <li><strong>Day 24:</strong> GitHub Actions in 20 mins — comparison with Jenkins + 3 real projects</li>
                          <li><strong>Day 25:</strong> GitHub Actions — self-hosted runners on AWS EC2</li>
                          <li><strong>Day 26:</strong> Most asked CI/CD interview questions</li>
                          <li><strong>Day 27:</strong> Project management tools for DevOps</li>
                          <li><strong>Day 28:</strong> JIRA workflow in real-time for DevOps projects</li>
                          <li><strong>Day 29:</strong> Introduction to containers</li>
                          <li><strong>Day 30:</strong> Docker fundamentals — installation & basic usage</li>

                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6 ">
                <div className="accordion ">


                  <div className="accordion-item">
                    <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#d4">
                      Day 31 – Day 40
                    </button>
                    <div id="d4" className="accordion-collapse collapse">
                      <div className="accordion-body ms-4">
                        <li><strong>Day 31:</strong> Containerize a Django application</li>
                        <li><strong>Day 32:</strong> Docker multi-stage build (reduce image size)</li>
                        <li><strong>Day 33:</strong> Docker volumes & bind mounts</li>
                        <li><strong>Day 34:</strong> Docker networking</li>
                        <li><strong>Day 35:</strong> Popular Docker interview Q&A</li>
                        <li><strong>Day 36:</strong> Docker Compose in one hour</li>
                        <li><strong>Day 37:</strong> Introduction to Kubernetes</li>
                        <li><strong>Day 38:</strong> Kubernetes architecture explained</li>
                        <li><strong>Day 39:</strong> How K8s clusters are managed in real time</li>
                        <li><strong>Day 40:</strong> Deploy your first pod in K8s</li>

                        <li><strong>Day 51:</strong> Deploy app & Apache HTTPD on AWS</li>
                        <li><strong>Day 52:</strong> OSI Model (networking deep-dive)</li>
                        <li><strong>Day 53:</strong> The ultimate real-time CI/CD pipeline (end-to-end project)</li>
                        <li><strong>Day 54:</strong> The end of free DevOps course — next steps & certification guidance</li>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#d5">
                      Day 41 – Day 50
                    </button>
                    <div id="d5" className="accordion-collapse collapse">
                      <div className="accordion-body ms-4">
                        <li><strong>Day 41:</strong> Kubernetes deployment</li>
                        <li><strong>Day 42:</strong> Kubernetes service in one video</li>
                        <li><strong>Day 43:</strong> (Reserved / advanced topics)</li>
                        <li><strong>Day 44:</strong> Beginners level Kubernetes interview questions</li>
                        <li><strong>Day 45:</strong> Kubernetes services deep dive</li>
                        <li><strong>Day 46:</strong> Kubernetes Ingress deep dive</li>
                        <li><strong>Day 47:</strong> Kubernetes RBAC deep dive</li>
                        <li><strong>Day 48:</strong> Kubernetes custom resources deep dive</li>
                        <li><strong>Day 49:</strong> Kubernetes ConfigMaps & Secrets</li>
                        <li><strong>Day 50:</strong> Kubernetes monitoring using Prometheus & Grafana</li>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#d6">
                      Day 51 – Day 54
                    </button>
                    <div id="d6" className="accordion-collapse collapse">
                      <div className="accordion-body ms-4">

                        <li><strong>Day 51:</strong> Deploy app & Apache HTTPD on AWS</li>
                        <li><strong>Day 52:</strong> OSI Model (networking deep-dive)</li>
                        <li><strong>Day 53:</strong> The ultimate real-time CI/CD pipeline (end-to-end project)</li>
                        <li><strong>Day 54:</strong> The end of free DevOps course — next steps & certification guidance</li>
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
                  <li>Real-time Projects</li>
                  <li>Interview Preparation</li>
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