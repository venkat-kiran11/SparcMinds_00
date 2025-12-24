import React, { useState, ChangeEvent, useEffect } from "react";
import {
  Camera,
  User,
  BookOpen,
  Award,
  CreditCard,
  Briefcase,
  ShoppingCart,
  Verified,
  Mail,
  Phone,
  Trash2,
} from "lucide-react";
import { FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./StudentProfilePage.css";
import Logo from "../assets/logo.jpg";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";



/* ================= TYPES ================= */

type TabKey =
  | "overview"
  | "education"
  | "account"
  | "courses"
  | "payments"
  | "placement"
  | "progress"
  | "skills"
  | "projects"
  | "certifications"
  | "deleteAccount";

interface Profile {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  dob: string;
  gender: string;
  location: string;
  timezone: string;
}

interface Education {
  qualification: string;
  degree: string;
  institution: string;
  passingYear: string;
  status: string;
}

interface CourseDetails {
  courseName: string;
  batchName: string;
  startDate: string;
  endDate: string;
  courseStatus: string;
  skills: string;
}

interface AccountDetails {
  username: string;
  encryptedPassword: string;
  emailVerified: string;
  mobileVerified: string;
  accountStatus: string;
  registrationDate: string;
  lastLogin: string;
}

interface ProgressDetails {
  modulesCompleted: string;
  attendance: string;
  assignments: string;
  assessments: string;
  projectStatus: string;
  mentorName: string;
}

interface Skills {
  manualTesting: boolean;
  automationTesting: boolean;
  apiTesting: boolean;
  sqlTesting: boolean;
  webdev: boolean;
  cloud: boolean;
  analytics: boolean;
  devops: boolean;
  dataScience: boolean;
  generativeAIAdvanced: boolean;
  softSkills: boolean;
}

interface ProjectItem {
  title: string;
  description: string;
  technologies: string;
  link: string;
  completionDate: string;
}

interface Certification {
  courseCertificate: string;
  internshipCertificate: string;
  externalCertifications: string;
  verificationId: string;
}

interface PaymentDetails {
  courseFee: string;
  paymentStatus: string;
  subscriptionValidity: string;
}

interface PlacementDetails {
  jobReady: string;
  resumeLink: string;
  mockScore: string;
  companiesApplied: string;
  interviewStatus: string;
}

/* ================= COMPONENT ================= */

const StudentProfilePage: React.FC = () => {
  const navigate = useNavigate();
     const currentYear = new Date().getFullYear();

const minYearDate = new Date(currentYear - 10, 0, 1); // 10 years back
const maxYearDate = new Date(currentYear + 2, 11, 31); // 2 years ahead


const minDobDate = new Date(2020, 0, 1);   // Jan 1, 2020
const maxDobDate = new Date(2030, 11, 31); // Dec 31, 2030


  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const FILE_SIZE_LIMIT = 100 * 1024 * 1024; // 100 MB

  /* ================= STATE ================= */

  const [profile, setProfile] = useState<Profile>({
    fullName: "",
    studentId: "SM-2025-001",
    email: "",
    mobile: "",
    dob: "",
    gender: "",
    location: "",
    timezone: "",
  });

  const [education, setEducation] = useState<Education>({
    qualification: "",
    degree: "",
    institution: "",
    passingYear: "",
    status: "",
  });

  const [account, setAccount] = useState<AccountDetails>({
    username: "",
    encryptedPassword: "",
    emailVerified: "",
    mobileVerified: "",
    accountStatus: "",
    registrationDate: "",
    lastLogin: "",
  });

  const [progress, setProgress] = useState<ProgressDetails>({
    modulesCompleted: "",
    attendance: "",
    assignments: "",
    assessments: "",
    projectStatus: "",
    mentorName: "",
  });

  const [skillsState, setSkillsState] = useState<Skills>({
    manualTesting: false,
    automationTesting: false,
    apiTesting: false,
    sqlTesting: false,
    devops: false,

    webdev: false,
  cloud: false,
  analytics: false,
  dataScience: false,
  generativeAIAdvanced: false,

    softSkills: false,
  });

  const [projects, setProjects] = useState<ProjectItem[]>([{
    title: "",
    description: "",
    technologies: "",
    link: "",
    completionDate: "",
  }]);

  const [certifications, setCertifications] = useState<Certification>({
    courseCertificate: "",
    internshipCertificate: "",
    externalCertifications: "",
    verificationId: "",
  });

  const [course, setCourse] = useState<CourseDetails>({
    courseName: "",
    batchName: "",
    startDate: "",
    endDate: "",
    courseStatus: "",
    skills: "",
  });

  const [payment, setPayment] = useState<PaymentDetails>({
    courseFee: "",
    paymentStatus: "",
    subscriptionValidity: "",
  });

  const [placement, setPlacement] = useState<PlacementDetails>({
    jobReady: "",
    resumeLink: "",
    mockScore: "",
    companiesApplied: "",
    interviewStatus: "",
  });

  const [deleteAccountConfirm, setDeleteAccountConfirm] = useState(false);

  /* ================= HANDLERS ================= */

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > FILE_SIZE_LIMIT) {
      alert("Profile image must be 100MB or smaller");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setProfileImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleProfileChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleCertificationUpload = (field: keyof Certification, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > FILE_SIZE_LIMIT) {
      alert("File must be 100MB or smaller");
      e.target.value = "";
      return;
    }
    setCertifications((prev) => ({ ...prev, [field]: file.name }));
  };

  useEffect(() => {
    const fetchVerification = async () => {
      try {
        const res = await fetch("/api/user/verification");
        if (!res.ok) return;
        const data = await res.json();
        setAccount((prev) => ({
          ...prev,
          emailVerified: data.emailVerified ?? prev.emailVerified,
          mobileVerified: data.mobileVerified ?? prev.mobileVerified,
        }));
      } catch (e) {
        // backend optional — ignore failures in dev
      }
    };
    fetchVerification();
  }, []);

  /* ================= TABS ================= */

  const renderOverview = () => (
    <div className="box">
      <h3 className="section-title">Basic Information</h3>
      <div className="form-row mb-3">
        <label className="form-label">Full Name<span className="required">*</span></label>
        <input
          className="form-control"
          placeholder="Full Name"
          name="fullName"
          value={profile.fullName}
          onChange={handleProfileChange}
        />
      </div>


      <div className="form-row mb-3">
        <label className="form-label">Profile ID</label>
        <input className="form-control" placeholder="Student ID (auto-generated)" value={profile.studentId} disabled />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Email ID<span className="required">*</span></label>
        <input
          className="form-control"
          placeholder="Email Address"
          name="email"
          value={profile.email}
          onChange={handleProfileChange}
        />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Mobile Number<span className="required">*</span></label>
        <input
          className="form-control"
          placeholder="Mobile Number"
          name="mobile"
          value={profile.mobile}
          onChange={handleProfileChange}
        />
      </div>


<div className="form-row mb-3">
  <label className="form-label">
    Date of Birth <span className="required">*</span>
  </label>

  <div className="datepicker-wrapper">
    <DatePicker
      selected={profile.dob ? new Date(profile.dob) : null}
      onChange={(date: Date | null) => {
        if (!date) return;
        setProfile({
          ...profile,
          dob: date.toISOString().split("T")[0],
        });
      }}
      className="form-control"
      placeholderText="Select date of birth"
      dateFormat="dd MMM yyyy"
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      yearDropdownItemNumber={7}
      scrollableYearDropdown
      minDate={minDobDate}
      maxDate={maxDobDate}
    />
    <FaCalendarAlt className="datepicker-icon" />
  </div>
</div>



      <div className="form-row mb-3">
        <label className="form-label">Gender</label>
        <select
          className="form-select"
          name="gender"
          value={profile.gender}
          onChange={handleProfileChange}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Location</label>
        <input
          className="form-control"
          placeholder="Location"
          name="location"
          value={profile.location}
          onChange={handleProfileChange}
        />
      </div>

    
    </div>
  );

  const renderAccount = () => (
    <div className="box">
      <h3 className="section-title">Account & Login Details</h3>

      <div className="form-row mb-3">
        <label className="form-label">Username</label>
        <input
          className="form-control"
          placeholder="Username"
          value={account.username}
          onChange={(e) => setAccount({ ...account, username: e.target.value })}
        />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Encrypted Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Password"
          value={account.encryptedPassword}
          onChange={(e) => setAccount({ ...account, encryptedPassword: e.target.value })}
        />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Email Verified</label>
        <select className="form-select" value={account.emailVerified} onChange={(e) => setAccount({ ...account, emailVerified: e.target.value })}>
          <option value="">Select</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Mobile Verified</label>
        <select className="form-select" value={account.mobileVerified} onChange={(e) => setAccount({ ...account, mobileVerified: e.target.value })}>
          <option value="">Select</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Account Status</label>
        <select className="form-select" value={account.accountStatus} onChange={(e) => setAccount({ ...account, accountStatus: e.target.value })}>
          <option value="">Select</option>
          <option>Active</option>
          <option>Suspended</option>
          <option>Deactivated</option>
        </select>
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Registration Date</label>
        <input className="form-control" placeholder="Registration Date" value={account.registrationDate} onChange={(e) => setAccount({ ...account, registrationDate: e.target.value })} />
      </div>

      
    </div>
  );

  const renderProgress = () => (
    <div className="box">
      <h3 className="section-title">Learning Progress & Performance</h3>
      <div className="form-row mb-3">
        <label className="form-label">Modules Completed (%)</label>
        <input className="form-control" placeholder="Modules Completed (%)" value={progress.modulesCompleted} onChange={(e) => setProgress({ ...progress, modulesCompleted: e.target.value })} />
      </div>
      <div className="form-row mb-3">
        <label className="form-label">Attendance (%)</label>
        <input className="form-control" placeholder="Attendance (%)" value={progress.attendance} onChange={(e) => setProgress({ ...progress, attendance: e.target.value })} />
      </div>
      <div className="form-row mb-3">
        <label className="form-label">Assignments</label>
        <input className="form-control" placeholder="Assignments" value={progress.assignments} onChange={(e) => setProgress({ ...progress, assignments: e.target.value })} />
      </div>
      <div className="form-row mb-3">
        <label className="form-label">Assessments / Scores</label>
        <input className="form-control" placeholder="Assessments / Scores" value={progress.assessments} onChange={(e) => setProgress({ ...progress, assessments: e.target.value })} />
      </div>
      <div className="form-row mb-3">
        <label className="form-label">Project Status</label>
        <input className="form-control" placeholder="Project Status" value={progress.projectStatus} onChange={(e) => setProgress({ ...progress, projectStatus: e.target.value })} />
      </div>
      <div className="form-row">
        <label className="form-label">Mentor Name</label>
        <input className="form-control" placeholder="Mentor Name" value={progress.mentorName} onChange={(e) => setProgress({ ...progress, mentorName: e.target.value })} />
      </div>
    </div>
  );

  const renderSkills = () => (
    <div className="box">
      <h3 className="section-title">Skills<span className="required">*</span></h3>
      <div className="skills-grid">
        {[
          { key: "manualTesting", label: "Java Full Stack Development" },
          { key: "automationTesting", label: "Full Stack Testing" },
          { key: "apiTesting", label: "Cyber Security" },
          { key: "sqlTesting", label: "Generative AI" },
          { key: "devops", label: "DevOps with AWS" },
          { key: "webdev", label: "Web Development" },
          { key: "cloud", label: "Cloud Computing with AI" },
          { key: "analytics", label: "Data Analytics" },
          { key: "dataScience", label: "Data Science" },
          { key: "generativeAIAdvanced", label: "Generative AI Advanced" },
          { key: "softSkills", label: "Soft Skills" },
        ].map((s, i) => (
          <label className="skill-card" key={i}>
            <input
              type="checkbox"
              checked={(skillsState as any)[s.key] === true}
              onChange={(e) => setSkillsState({ ...skillsState, [s.key]: e.target.checked } as any)}
            />
            <span>{s.label}</span>
          </label>
        ))}
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="box">
      <h3 className="section-title">Projects & Internship</h3>
      {projects.map((p, idx) => (
        <div key={idx} className="project-item mb-3">
          <div className="form-row mb-2">
            <label className="form-label">Project Title</label>
            <input className="form-control" placeholder="Project Title" value={p.title} onChange={(e) => {
              const newProjects = [...projects]; newProjects[idx].title = e.target.value; setProjects(newProjects);
            }} />
          </div>
          <div className="form-row mb-2">
            <label className="form-label">Description</label>
            <textarea className="form-control" placeholder="Description" value={p.description} onChange={(e) => {
              const newProjects = [...projects]; newProjects[idx].description = e.target.value; setProjects(newProjects);
            }} />
          </div>
          <div className="form-row mb-2">
            <label className="form-label">Technologies Used</label>
            <input className="form-control" placeholder="Technologies Used" value={p.technologies} onChange={(e) => {
              const newProjects = [...projects]; newProjects[idx].technologies = e.target.value; setProjects(newProjects);
            }} />
          </div>
          <div className="form-row mb-2">
            <label className="form-label">GitHub / Portfolio Link</label>
            <input className="form-control" placeholder="GitHub / Portfolio Link" value={p.link} onChange={(e) => {
              const newProjects = [...projects]; newProjects[idx].link = e.target.value; setProjects(newProjects);
            }} />
          </div>
          <div className="form-row">
            <label className="form-label">Completion Date</label>
            <input className="form-control" placeholder="Completion Date" value={p.completionDate} onChange={(e) => {
              const newProjects = [...projects]; newProjects[idx].completionDate = e.target.value; setProjects(newProjects);
            }} />
          </div>
        </div>
      ))}
    </div>
  );

  const renderCertifications = () => (
    <div className="box">
      <h3 className="section-title">Certifications</h3>
      <div className="form-row mb-3">
        <label className="form-label">Course Certificate</label>
        <input type="file" className="form-control" onChange={(e) => handleCertificationUpload("courseCertificate", e)} />
      </div>
      <div className="form-row mb-3">
        <label className="form-label">Internship Certificate</label>
        <input type="file" className="form-control" onChange={(e) => handleCertificationUpload("internshipCertificate", e)} />
      </div>
      <div className="form-row mb-3">
        <label className="form-label">External Certifications</label>
        <input type="file" className="form-control" onChange={(e) => handleCertificationUpload("externalCertifications", e)} />
      </div>
      <div className="form-row">
        <label className="form-label">Certificate Verification ID</label>
        <input className="form-control" value={certifications.verificationId} onChange={(e) => setCertifications({ ...certifications, verificationId: e.target.value })} />
      </div>
    </div>
  );

 const renderEducation = () => (
  <div className="box">
    <h3 className="section-title">Educational Information</h3>

    {/* Highest Qualification */}
    <div className="form-row mb-3">
      <label className="form-label">
        Highest Qualification <span className="required">*</span>
      </label>
      <select
        className="form-select"
        value={education.qualification}
        onChange={(e) =>
          setEducation({ ...education, qualification: e.target.value })
        }
      >
        <option value="">Select Highest Qualification</option>
        <option>High School</option>
        <option>Diploma</option>
        <option>Bachelor's Degree</option>
        <option>Master's Degree</option>
        <option>PhD</option>
        <option>Other</option>
      </select>
    </div>

    {/* Degree & Specialization */}
    <div className="form-row mb-3">
      <label className="form-label">Degree & Specialization</label>
      <select
        className="form-control"
        value={education.degree}
        onChange={(e) =>
          setEducation({ ...education, degree: e.target.value })
        }
      >
        <option value="">-- Select Degree & Specialization --</option>

          <option>B.Tech – Computer Science Engineering</option>
          <option>B.Tech – Information Technology</option>
          <option>B.Tech – Electronics & Communication Engineering</option>
          <option>B.Tech – Electrical & Electronics Engineering</option>
          <option>B.Tech – Mechanical Engineering</option>
          <option>B.Tech – Civil Engineering</option>
          <option>B.Tech – Artificial Intelligence & Data Science</option>
       
          <option>M.Tech – Computer Science</option>
          <option>M.Tech – VLSI Design</option>
          <option>M.Tech – Power Systems</option>
          <option>M.Tech – Structural Engineering</option>

          <option>B.Sc – Computer Science</option>
          <option>B.Sc – Mathematics</option>
          <option>B.Sc – Physics</option>
          <option>B.Sc – Chemistry</option>
          <option>M.Sc – Computer Science</option>
          <option>M.Sc – Mathematics</option>
          <option>M.Sc – Physics</option>

          <option>B.Com – General</option>
          <option>B.Com – Computers</option>
          <option>B.Com – Accounting & Finance</option>
          <option>M.Com – Finance</option>

          <option>BA – English</option>
          <option>BA – Economics</option>
          <option>BA – Political Science</option>
          <option>BA – History</option>
          <option>MA – English</option>
          <option>MA – Economics</option>

          <option>MBA – Finance</option>
          <option>MBA – Marketing</option>
          <option>MBA – Human Resources</option>
          <option>MBA – Operations</option>
          <option>MCA – Computer Applications</option>
          <option>BCA – Computer Applications</option>

          <option>B.Pharmacy</option>
          <option>M.Pharmacy</option>
          <option>Diploma – Mechanical</option>
          <option>Diploma – Electrical</option>

        <option>Others</option>
      </select>
    </div>

    {/* College / University */}
    <div className="form-row mb-3">
      <label htmlFor="college" className="form-label">
        College / University
      </label>
      <select
        id="college"
        className="form-control"
        value={education.institution || ""}
        onChange={(e) =>
          setEducation({ ...education, institution: e.target.value })
        }
      >
        <option value="">-- Select Your College --</option>

          <option>Andhra University, Visakhapatnam</option>
          <option>Sri Venkateswara University, Tirupati</option>
          <option>JNTU Anantapur</option>
          <option>JNTU Kakinada</option>
          <option>Acharya Nagarjuna University, Guntur</option>
          <option>GITAM University, Visakhapatnam</option>
          <option>KL University, Vaddeswaram</option>
          <option>Vignan University, Guntur</option>
          <option>Aditya Engineering College, Surampalem</option>
          <option>SRKR Engineering College, Bhimavaram</option>

        
          <option>Osmania University, Hyderabad</option>
          <option>JNTU Hyderabad</option>
          <option>University of Hyderabad</option>
          <option>CBIT, Hyderabad</option>
          <option>Vasavi College of Engineering, Hyderabad</option>
          <option>VNR Vignana Jyothi, Hyderabad</option>
          <option>GRIET, Hyderabad</option>
          <option>SNIST, Hyderabad</option>
          <option>CVR College of Engineering, Hyderabad</option>
          <option>Anurag University, Hyderabad</option>
        

       
          <option>IIT Bombay</option>
          <option>IIT Delhi</option>
          <option>IIT Madras</option>
          <option>IIT Kanpur</option>
          <option>IIT Kharagpur</option>
          <option>IISc Bangalore</option>
          <option>NIT Trichy</option>
          <option>NIT Warangal</option>
          <option>NIT Surathkal</option>
          <option>Delhi University</option>
          <option>Jawaharlal Nehru University (JNU)</option>
          <option>Banaras Hindu University (BHU)</option>
          <option>Anna University</option>
          <option>VIT Vellore</option>
          <option>SRM University</option>
          <option>Other</option>
       
      </select>
    </div>

   {/* Year of Passing */}
<div className="form-row mb-3">
  <label className="form-label">Year of Passing</label>
  <select
    className="form-select"
    value={education.passingYear}
    onChange={(e) =>
      setEducation({ ...education, passingYear: e.target.value })
    }
  >
    <option value="">Select Year</option>
    <option>2020</option>
    <option>2021</option>
    <option>2022</option>
    <option>2023</option>
    <option>2024</option>
    <option>2025</option>
  </select>
</div>


    {/* Current Status */}
    <div className="form-row">
      <label className="form-label">Current Status</label>
      <select
        className="form-select"
        value={education.status}
        onChange={(e) =>
          setEducation({ ...education, status: e.target.value })
        }
      >
        <option value="">Current Status</option>
        <option>Fresher</option>
        <option>Graduate</option>
        <option>Working Professional</option>
      </select>
    </div>
  </div>
);


  const renderCourses = () => (
    <div className="box">
      <h3 className="section-title">Course Enrollment Details</h3>
      <div className="form-row mb-3">
        <label className="form-label">Course Name<span className="required">*</span></label>
        <input className="form-control" placeholder="Course Name" value={course.courseName} onChange={(e) => setCourse({ ...course, courseName: e.target.value })} />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Batch Name</label>
        <input className="form-control" placeholder="Batch Name" value={course.batchName} onChange={(e) => setCourse({ ...course, batchName: e.target.value })} />
      </div>



<div className="form-row mb-3">
  <label className="form-label">Start Date</label>

  <div className="datepicker-wrapper">
    <DatePicker 
      selected={course.startDate ? new Date(course.startDate) : null}
      onChange={(date: Date | null) => {
        if (!date) return;
        setCourse({
          ...course,
          startDate: date.toISOString().split("T")[0],
        });
      }}
      className="form-control"
      placeholderText="Select start date"
      dateFormat="dd MMM yyyy"
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      minDate={new Date(currentYear - 10, 0, 1)} // 👈 10 years back
      maxDate={new Date(currentYear + 2, 11, 31)} // 👈 2 years ahead
    />
    <FaCalendarAlt className="datepicker-icon" />
  </div>
</div>



<div className="form-row mb-3">
  <label className="form-label">End Date</label>

  <div className="datepicker-wrapper">
    <DatePicker
      selected={course.endDate ? new Date(course.endDate) : null}
      onChange={(date: Date | null) => {
        if (!date) return;
        setCourse({
          ...course,
          endDate: date.toISOString().split("T")[0],
        });
      }}
      className="form-control"
      placeholderText="Select end date"
      dateFormat="dd MMM yyyy"
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      minDate={
        course.startDate
          ? new Date(course.startDate)
          : minYearDate
      }               // 👈 cannot be before start date
      maxDate={maxYearDate}
    />
    <FaCalendarAlt className="datepicker-icon" />
  </div>
</div>




      <div className="form-row mb-3">
        <label className="form-label">Course Status</label>
        <select className="form-select" value={course.courseStatus} onChange={(e) => setCourse({ ...course, courseStatus: e.target.value })}>
          <option value="">Course Status</option>
          <option>Active</option>
          <option>Completed</option>
          <option>On Hold</option>
        </select>
      </div>

      <div className="form-row">
        <label className="form-label">Skills Covered</label>
        <input className="form-control" placeholder="Skills Covered (Comma Separated)" value={course.skills} onChange={(e) => setCourse({ ...course, skills: e.target.value })} />
      </div>
    </div>
  );

  const renderPayments = () => (
    <div className="box">
      <h3 className="section-title">Payment & Subscription</h3>

      <div className="form-row mb-3">
        <label className="form-label">Course Fee</label>
        <input className="form-control" placeholder="Course Fee" value={payment.courseFee} onChange={(e) => setPayment({ ...payment, courseFee: e.target.value })} />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Payment Status</label>
        <select className="form-select" value={payment.paymentStatus} onChange={(e) => setPayment({ ...payment, paymentStatus: e.target.value })}>
          <option value="">Payment Status</option>
          <option>Paid</option>
          <option>Pending</option>
          <option>Overdue</option>
        </select>
      </div>

      <div className="form-row">
        <label className="form-label">Subscription Validity</label>
        <input className="form-control" placeholder="Subscription Validity (e.g. 2026-12-31)" value={payment.subscriptionValidity} onChange={(e) => setPayment({ ...payment, subscriptionValidity: e.target.value })} />
      </div>
    </div>
  );

  const renderPlacement = () => (
    <div className="box">
      <h3 className="section-title">Placement & Career</h3>

      <div className="form-row mb-3">
        <label className="form-label">Job Ready Status</label>
        <select className="form-select" value={placement.jobReady} onChange={(e) => setPlacement({ ...placement, jobReady: e.target.value })}>
          <option value="">Job Ready Status</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Resume Upload / Link</label>
        <input className="form-control" placeholder="Resume Drive Link or Upload" value={placement.resumeLink} onChange={(e) => setPlacement({ ...placement, resumeLink: e.target.value })} />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Mock Interview Score</label>
        <input className="form-control" placeholder="Mock Interview Score (e.g. 7/10)" value={placement.mockScore} onChange={(e) => setPlacement({ ...placement, mockScore: e.target.value })} />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Companies Applied</label>
        <input className="form-control" placeholder="Companies Applied" value={placement.companiesApplied} onChange={(e) => setPlacement({ ...placement, companiesApplied: e.target.value })} />
      </div>

      <div className="form-row mb-3">
        <label className="form-label">Interview Status</label>
        <select className="form-select" value={placement.interviewStatus} onChange={(e) => setPlacement({ ...placement, interviewStatus: e.target.value })}>
          <option value="">Interview Status</option>
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>
      </div>
    </div>
  );

  const renderDeleteAccount = () => (
    <div className="box">
      <h3 className="section-title text-red-600">Delete Account</h3>
      <p className="delete-warning">⚠️ Permanently delete your account and all associated data. This action cannot be undone.</p>
      
      <div className="checkbox-row mt-4 mb-4">
        <input
          id="confirm-delete"
          type="checkbox"
          checked={deleteAccountConfirm}
          onChange={(e) => setDeleteAccountConfirm(e.target.checked)}
          className="checkbox-input"
        />
        <label htmlFor="confirm-delete" className="checkbox-label">
          I understand this action is permanent and cannot be reversed. I want to delete my account.
        </label>
      </div>

      <button
        type="button"
        onClick={handleDeleteAccount}
        disabled={!deleteAccountConfirm}
        className="btn btn-danger"
      >
        Delete Account
      </button>
    </div>
  );

  // Ordered tab list for Next navigation
  const tabOrder: TabKey[] = [
    "overview",
    "education",
    "account",
    "courses",
    "progress",
    "skills",
    "projects",
    "certifications",
    "payments",
    "placement",
  ];

  const handleNext = () => {
    const idx = tabOrder.indexOf(activeTab);
    if (idx === -1) return;
    const next = tabOrder[idx + 1];
    if (next) setActiveTab(next);
  };

  const isVerifiedValue = (val?: string | boolean) => {
    if (val === undefined || val === null) return false;
    const s = typeof val === 'string' ? val.toLowerCase() : String(val).toLowerCase();
    return s === 'yes' || s === 'true' || s === 'verified';
  };

  const goToPurchases = () => {
    setProfileMenuOpen(false);
    navigate("/purchases");
  };

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = () => {
    const errors: string[] = [];
    if (!profile.fullName) errors.push("Full Name is required");
    if (!profile.email || !validateEmail(profile.email)) errors.push("Valid Email is required");
    if (!profile.mobile || profile.mobile.replace(/\D/g, "").length < 7) errors.push("Valid Mobile is required");
    if (!course.courseName) errors.push("Course Name is required");
    if (!education.qualification) errors.push("Highest Qualification is required");
    const anySkillSelected = Object.values(skillsState).some((v) => v === true);
    if (!anySkillSelected) errors.push("At least one skill must be selected");

    if (errors.length) {
      alert("Please fix the following:\n" + errors.join("\n"));
      return;
    }

    console.log({ profile, account, education, course, progress, skillsState, projects, certifications, payment, placement });
    alert("Profile Updated successfully");
  };

  const handleDeleteAccount = async () => {
    if (!deleteAccountConfirm) {
      alert("Please check the confirmation box before deleting your account");
      return;
    }

    const confirmDelete = window.confirm(
      "⚠️ WARNING: This action cannot be undone. Your account and all associated data will be permanently deleted. Are you sure?"
    );

    if (!confirmDelete) return;

    try {
      // Call delete account endpoint
      const response = await fetch("/api/user/delete-account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: profile.studentId }),
      });

      if (response.ok) {
        alert("Account deleted successfully. You will be redirected to home.");
        navigate("/");
      } else {
        alert("Failed to delete account. Please try again.");
      }
    } catch (error) {
      alert("Error deleting account: " + (error instanceof Error ? error.message : "Unknown error"));
    }
  };

  const initials = () => {
    if (!profile.fullName) return "AJ";
    return profile.fullName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const goToMyProfile = () => {
    setProfileMenuOpen(false);
    navigate("/profile");
  };

  const handleLogoutClick = () => {
    setProfileMenuOpen(false);
    // simple navigation for logout; replace with real auth logout as needed
    navigate("/login");
  };

  const renderTab = () => {
    switch (activeTab) {
      case "overview":
        return renderOverview();
      case "education":
        return renderEducation();
      case "account":
        return renderAccount();
      case "progress":
        return renderProgress();
      case "skills":
        return renderSkills();
      case "projects":
        return renderProjects();
      case "certifications":
        return renderCertifications();
      case "courses":
        return renderCourses();
      case "payments":
        return renderPayments();
      case "placement":
        return renderPlacement();
      case "deleteAccount":
        return renderDeleteAccount();
      default:
        return null;
    }
  };

  /* ================= JSX ================= */

  return (
    <div className="min-vh-100 bg-warning">
      <div className="top-navbar bg-dark text-white">
        <div className="nav-left">
        <div className="flex items-center gap-3 footer-column">
  <img
    src={Logo}
    alt="SparcMinds Logo"
    className="w-12 h-12 object-cover rounded-lg"
  />

  <div className="flex flex-col leading-tight">
    <h5 className="m-0 text-white text-lg font-bold">
      Skillup.SPARCMINDS
    </h5>
    <span className=" text-white text-[10px] opacity-80 tracking-wide">
      Building Bright Path
    </span>
  </div>
</div>
        </div>

        <div className="nav-center">
          <h4 className="fw-bold">Student Profile</h4>
        </div>

        <div className="nav-right">
          <button onClick={() => navigate("/")} className="nav-btn">
            Home
          </button>
          <button onClick={() => navigate("/courses")} className="nav-btn">
            Courses
          </button>

          <button onClick={() => navigate('/cart')} className="nav-btn">
            <ShoppingCart size={16} />
          </button>

          <div className="avatar-wrapper">
            <button
              className="avatar-btn"
              onClick={() => setProfileMenuOpen((s) => !s)}
              aria-haspopup="true"
              aria-expanded={profileMenuOpen}
            >
              <div className="avatar-circle">
                {profileImage ? (
                  <img src={profileImage} className="avatar-img" alt="avatar" />
                ) : (
                  initials()
                )}
              </div>
            </button>

            {profileMenuOpen && (
              <div className="profile-dropdown bg-black text-warning">
                <button className="dropdown-item" onClick={goToPurchases}>
                  My Purchases
                </button>
                <button className="dropdown-item" onClick={goToMyProfile}>
                  My Profile
                </button>
                <div className="dropdown-divider" />
                <button className="dropdown-item" onClick={handleLogoutClick}>
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="row dashboard-layout">
          <div className="col-md-3">
            <div className="card-box text-center">
              <label className="profile-wrapper" title="Upload profile photo">
                <div className="profile-avatar">
                  {profileImage ? <img src={profileImage} /> : <User size={56} />}
                </div>
                <span className="profile-upload">
                  <Camera size={16} />
                </span>
                <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
              </label>

              <h5 className="fw-bold">
                {profile.fullName || "Student Name"}
              </h5>
              <p className="text-muted">{profile.studentId}</p>

              <div className="contact-info mt-3 text-left">
                <div className="contact-row">
                  <Mail size={14} />
                  <span className="contact-text">{profile.email || "Not provided"}</span>
                  {isVerifiedValue(account.emailVerified) ? (
                    <span className="verified"><Verified size={14} /></span>
                  ) : (
                    <span className="not-verified">Not verified</span>
                  )}
                </div>

                <div className="contact-row">
                  <Phone size={14} />
                  <span className="contact-text">{profile.mobile || "Not provided"}</span>
                  {isVerifiedValue(account.mobileVerified) ? (
                    <span className="verified"><Verified size={14} /></span>
                  ) : (
                    <span className="not-verified">Not verified</span>
                  )}
                </div>
              </div>

              <ul className="sidebar-nav list-unstyled">
                <li onClick={() => setActiveTab("overview")}>
                  <User size={16} /> Overview
                </li>
                <li onClick={() => setActiveTab("education")}>
                  <BookOpen size={16} /> Education
                </li>
                <li onClick={() => setActiveTab("account")}>
                  <User size={16} /> Account
                </li>
                <li onClick={() => setActiveTab("progress")}>
                  <BookOpen size={16} /> Progress
                </li>
                <li onClick={() => setActiveTab("courses")}>
                  <Award size={16} /> Courses
                </li>
                <li onClick={() => setActiveTab("skills")}>
                  <Award size={16} /> Skills
                </li>
                <li onClick={() => setActiveTab("payments")}>
                  <CreditCard size={16} /> Payments
                </li>
                <li onClick={() => setActiveTab("projects")}>
                  <Briefcase size={16} /> Projects
                </li>
                <li onClick={() => setActiveTab("certifications")}>
                  <Award size={16} /> Certifications
                </li>
                <li onClick={() => setActiveTab("placement")}>
                  <Briefcase size={16} /> Placement
                </li>
                <li onClick={() => setActiveTab("deleteAccount")} className="delete-account-nav">
                  <Trash2 size={16} /> Delete Account
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-9">
            <div className="main-panel">
              {renderTab()}
              <div className="form-actions mt-4 d-flex justify-content-end gap-2">
                {activeTab !== tabOrder[tabOrder.length - 1] && (
                  <button className="btn btn-dark px-4 py-2" onClick={handleNext} type="button">Next</button>
                )}
                {activeTab === tabOrder[tabOrder.length - 1] && (
                  <button className="btn btn-primary" onClick={handleSubmit} type="button">Submit</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfilePage;
