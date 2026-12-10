import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function JobSeekerProfilePage() {
  const { id } = useParams();
  const savedProfile = (() => {
    try {
      const profiles = JSON.parse(
        window.localStorage.getItem("softkingo-job-seeker-profiles") || "[]",
      );
      return Array.isArray(profiles)
        ? profiles.find((profile) => String(profile.id) === String(id)) || null
        : null;
    } catch {
      return null;
    }
  })();
  const directoryCandidates = [
    {
      id: 1,
      name: "Aarav Mehta",
      email: "aarav.m@gmail.com",
      role: "Senior React Developer",
      company: "Infosys Ltd.",
      location: "Bengaluru",
      experience: "5.4 yrs",
    },
    {
      id: 2,
      name: "Sneha Iyer",
      email: "sneha.iyer@swiggy.in",
      role: "Product Designer",
      company: "Swiggy",
      location: "Bengaluru",
      experience: "4.0 yrs",
    },
    {
      id: 3,
      name: "Rohit Sharma",
      email: "rohit.sharma@tcs.com",
      role: "Technical Lead",
      company: "Tata Consultancy Services",
      location: "Mumbai",
      experience: "8.2 yrs",
    },
    {
      id: 4,
      name: "Priya Nair",
      email: "priya.nair@wipro.com",
      role: "Cloud Architect",
      company: "Wipro Technologies",
      location: "Hyderabad",
      experience: "6.5 yrs",
    },
    {
      id: 5,
      name: "Imran Qureshi",
      email: "imran.q@flipkart.com",
      role: "Full Stack Engineer",
      company: "Flipkart",
      location: "Delhi NCR",
      experience: "3.5 yrs",
    },
    {
      id: 6,
      name: "Kavya Reddy",
      email: "kavya.reddy@amazon.in",
      role: "HR Business Partner",
      company: "Amazon India",
      location: "Hyderabad",
      experience: "7.0 yrs",
    },
    {
      id: 7,
      name: "Vikram Singh",
      email: "vikram.singh@jio.ril.com",
      role: "Data Scientist",
      company: "Reliance Jio",
      location: "Mumbai",
      experience: "4.8 yrs",
    },
    {
      id: 8,
      name: "Ananya Das",
      email: "ananya.das@nykaa.com",
      role: "Marketing Specialist",
      company: "Nykaa",
      location: "Pune",
      experience: "2.9 yrs",
    },
  ];
  const directoryCandidate = directoryCandidates.find(
    (candidate) => String(candidate.id) === String(id),
  );
  const candidate = { ...directoryCandidate, ...savedProfile };
  const candidateName = candidate.name || "Rajesh Sharma";
  const candidateEmail = candidate.email || "rajesh.sharma@cloudinfra.io";
  const candidatePhone = candidate.phone || "+91 98765 45210";
  const candidateLocation = candidate.location || "Hyderabad, Telangana";
  const candidateHeadline =
    candidate.role ||
    "Senior DevOps & Cloud Architect | AWS & Kubernetes Certified";
  const resumeFileName = `${candidateName.replace(/\s+/g, "_")}_Resume.pdf`;
  const [copiedField, setCopiedField] = useState("");
  const [candidateStatus, setCandidateStatus] = useState(
    savedProfile?.adminStatus || "Active & Verified",
  );
  const [noteInput, setNoteInput] = useState("");
  const [notesList, setNotesList] = useState([
    {
      id: 1,
      author: "Paras (Superadmin)",
      date: "20 Nov 2026, 11:20 AM",
      text: "Candidate cleared technical phone screening with an A+ rating. Strong hands-on Kubernetes and Terraform architecture background. Notice period can be negotiated down to 15 days upon compensation sign-off.",
    },
    {
      id: 2,
      author: "Priya (Senior Talent Partner)",
      date: "16 Nov 2026, 03:45 PM",
      text: "Verified AWS Solutions Architect Professional credential directly on AWS Credly verification portal. Candidate is perfectly aligned for senior cloud architect mandates at Finovate Pay and CloudScale.",
    },
  ]);
  const [noteSavedAlert, setNoteSavedAlert] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");

  const copyToClipboard = (text, fieldName) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(""), 2500);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    const newNote = {
      id: Date.now(),
      author: "Admin (You)",
      date: "Just now",
      text: noteInput.trim(),
    };
    setNotesList([newNote, ...notesList]);
    setNoteInput("");
    setNoteSavedAlert(true);
    setTimeout(() => setNoteSavedAlert(false), 3000);
  };

  const experienceList = [
    {
      id: 1,
      role: "Senior Cloud Engineer",
      company: "CloudMatrix Tech",
      location: "Hyderabad, Telangana",
      period: "Jan 2020 – Present",
      duration: "4 yrs 11 mos",
      type: "Full-time · Hybrid",
      isCurrent: true,
      bullets: [
        "Architected, provisioned, and scaled 6 multi-tenant AWS EKS Kubernetes clusters serving 15M+ monthly active requests with 99.99% production SLA uptime.",
        "Engineered declarative GitOps continuous deployment workflows using ArgoCD, Helm, and Jenkins, accelerating release frequency by 300% with automated zero-downtime canary rollouts.",
        "Led AWS FinOps cloud governance program utilizing AWS Graviton3 instances, EC2 Spot fleets, and automated rightsizing, yielding $380,000 in annual infrastructure savings (34% cost reduction).",
        "Authored enterprise disaster recovery runbooks utilizing AWS Route 53 latency routing, cross-region S3 replication, and DynamoDB global tables (achieving RTO < 15 mins, RPO < 5 mins).",
        "Mentored and conducted technical architecture code reviews for a high-performing squad of 8 DevOps and platform engineers.",
      ],
    },
    {
      id: 2,
      role: "Systems DevOps Specialist",
      company: "InfraLab Ltd",
      location: "Bengaluru, Karnataka",
      period: "Mar 2018 – Dec 2020",
      duration: "2 yrs 10 mos",
      type: "Full-time · On-site",
      isCurrent: false,
      bullets: [
        "Spearheaded the containerization and migration of 32 legacy Java and Node.js monolithic services onto Docker and orchestrated clusters on AWS ECS and Kubernetes.",
        "Standardized infrastructure provisioning using Terraform and Packer across 400+ virtual machines in multiple AWS VPCs with strict zero-trust IAM security baselines.",
        "Built full-stack observability pipelines using Prometheus, Grafana, Alertmanager, and ELK stack (Elasticsearch, Logstash, Kibana) for real-time latency and trace monitoring.",
        "Authored 50+ reusable Ansible playbooks for automated operating system security hardening, patch management, and vulnerability compliance remediation.",
      ],
    },
    {
      id: 3,
      role: "Junior Infrastructure Engineer",
      company: "NetSphere Solutions",
      location: "Hyderabad, Telangana",
      period: "Jun 2016 – Feb 2018",
      duration: "1 yr 9 mos",
      type: "Full-time · On-site",
      isCurrent: false,
      bullets: [
        "Administered heterogeneous enterprise Linux servers (RHEL, CentOS, Ubuntu), configured DNS zones via AWS Route 53, and managed SSL/TLS certificate lifecycles.",
        "Automated scheduled offsite database backups and disaster recovery verification procedures using custom Python and Bash automation scripts, cutting administrative overhead by 60%.",
        "Maintained AWS CloudWatch alarms, security group firewall boundaries, and assisted software development squads with staging deployment rollouts.",
      ],
    },
    {
      id: 4,
      role: "Associate DevOps Engineer",
      company: "TechCorp Solutions",
      location: "Hyderabad, Telangana",
      period: "Jul 2015 – May 2016",
      duration: "11 mos",
      type: "Full-time · On-site",
      isCurrent: false,
      bullets: [
        "Supported continuous integration build runners with Jenkins and Apache Subversion/Git webhooks, streamlining developer code integrations.",
        "Conducted automated weekly storage volume audits, server health diagnostics, and log rotations across pre-production staging servers.",
      ],
    },
    {
      id: 5,
      role: "Linux Systems Engineering Trainee",
      company: "OpenCloud Labs",
      location: "Hyderabad, Telangana",
      period: "May 2014 – Apr 2015",
      duration: "1 yr",
      type: "Traineeship · On-site",
      isCurrent: false,
      bullets: [
        "Configured LAMP/LEMP web server stacks, Nginx reverse proxy routing, and automated MySQL database backup cron jobs on Debian distributions.",
        "Drafted foundational internal engineering documentation, standard operating procedures (SOPs), and system security hardening checklists.",
      ],
    },
  ];

  const educationCredentials = [
    {
      type: "degree",
      title: "B.Tech in Computer Science",
      institution: "NIT Warangal",
      period: "2012 – 2016",
      details:
        "National Institute of Technology Warangal · First Class with Distinction (CGPA: 8.8/10)",
      status: "Verified Record",
      statusColor: "emerald",
    },
    {
      type: "cert",
      title: "AWS Certified Solutions Architect – Professional (AWS)",
      institution: "Amazon Web Services",
      period: "Issued Nov 2023 · Valid thru Nov 2026",
      details:
        "Credential ID: AWS-PSA-948123 · Active Credly Digital Badge Verification",
      status: "Verified Credential",
      statusColor: "emerald",
    },
    {
      type: "cert",
      title: "Certified Kubernetes Administrator (CKA)",
      institution: "Linux Foundation & CNCF",
      period: "Issued Jan 2023 · Valid thru Jan 2026",
      details:
        "Credential ID: CKA-2490192 · Cloud Native Computing Foundation Verified",
      status: "Verified Credential",
      statusColor: "emerald",
    },
  ];

  const skillTags = [
    {
      name: "Kubernetes (Must!)",
      isMust: true,
      level: "Expert",
      exp: "7+ Yrs",
    },
    { name: "AWS", isMust: false, level: "Expert", exp: "8+ Yrs" },
    { name: "Terraform", isMust: false, level: "Advanced", exp: "6+ Yrs" },
    { name: "Docker", isMust: false, level: "Expert", exp: "8+ Yrs" },
    { name: "CI/CD", isMust: false, level: "Advanced", exp: "7+ Yrs" },
    { name: "Jenkins", isMust: false, level: "Advanced", exp: "6+ Yrs" },
    { name: "Python", isMust: false, level: "Proficient", exp: "5+ Yrs" },
    { name: "Linux & Shell", isMust: false, level: "Expert", exp: "8+ Yrs" },
    { name: "Ansible", isMust: false, level: "Advanced", exp: "5+ Yrs" },
    {
      name: "Prometheus & Grafana",
      isMust: false,
      level: "Advanced",
      exp: "5+ Yrs",
    },
    { name: "Microservices", isMust: false, level: "Expert", exp: "7+ Yrs" },
  ];

  const displayedExperience = savedProfile?.experiences?.length
    ? savedProfile.experiences.map((job, index) => ({
        id: job.id || index,
        role: job.title || job.role || "Role",
        company: job.company || candidate.company || "Company not provided",
        location: job.location || candidateLocation,
        period: job.dates || "",
        duration: "",
        type: job.type || "",
        isCurrent: /present|current/i.test(job.dates || "") || index === 0,
        bullets: (job.description || "").split("\n").filter(Boolean),
      }))
    : experienceList;
  const displayedCredentials = savedProfile?.credentials?.length
    ? savedProfile.credentials.map((item) => ({
        type: /graduation|degree/i.test(item.type || "") ? "degree" : "cert",
        title: item.title,
        institution: item.institution,
        period: item.grade || "",
        details: item.grade || "",
      }))
    : educationCredentials;
  const displayedSkills = savedProfile?.skills?.length
    ? savedProfile.skills.map((name, index) => ({
        name,
        isMust: index === 0,
        level: "",
        exp: "",
      }))
    : skillTags;

  const applicationsList = [
    {
      id: 1,
      role: "Principal Cloud Architect",
      company: "Finovate Pay",
      appliedDate: "18 Nov 2026",
      status: "Interview Scheduled",
      statusTheme: "emerald",
      ctc: "₹45-48 LPA",
      location: "Hyderabad (Hybrid)",
    },
    {
      id: 2,
      role: "Lead DevOps & Site Reliability Engineer",
      company: "CloudScale Technologies",
      appliedDate: "12 Nov 2026",
      status: "Technical Round 2",
      statusTheme: "blue",
      ctc: "₹42-45 LPA",
      location: "Bengaluru (On-site)",
    },
    {
      id: 3,
      role: "Staff Kubernetes Platform Engineer",
      company: "NextGen Dataworks",
      appliedDate: "04 Nov 2026",
      status: "Offer Extended",
      statusTheme: "emerald",
      ctc: "₹48-52 LPA",
      location: "Remote (India)",
    },
    {
      id: 4,
      role: "Infrastructure Automation Lead",
      company: "HyperMatrix Corp",
      appliedDate: "28 Oct 2026",
      status: "Under Review",
      statusTheme: "amber",
      ctc: "₹36-40 LPA",
      location: "Hyderabad (Hybrid)",
    },
  ];

  const completenessBreakdown = [
    {
      category: "Personal Profile",
      score: 20,
      max: 20,
      pct: "100%",
      color: "bg-emerald-500",
    },
    {
      category: "Work Experience",
      score: 20,
      max: 20,
      pct: "100%",
      color: "bg-emerald-500",
    },
    {
      category: "Education & Certifications",
      score: 15,
      max: 15,
      pct: "100%",
      color: "bg-emerald-500",
    },
    {
      category: "Core & Technical Skills",
      score: 20,
      max: 20,
      pct: "100%",
      color: "bg-emerald-500",
    },
    {
      category: "Job Preferences",
      score: 20,
      max: 25,
      pct: "80%",
      color: "bg-blue-600",
    },
  ];

  return (
    <div className="p-8 space-y-6">
      <Link
        to="/job-seekers"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Job Seekers
      </Link>
      {/* Top Header & Breadcrumb Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
          <Link
            to="/job-seekers"
            className="hover:text-blue-600 transition flex items-center gap-1.5"
          >
            <svg
              className="w-3.5 h-3.5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            Job Seekers
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-700 font-medium">{candidateName}</span>
          <span className="text-slate-300">/</span>
          <span className="text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-md">
            Profile
          </span>
        </nav>

        {/* Profile Header Details */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Avatar Circle with initials "RS" (bg-red-100 text-red-700) */}
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-full bg-red-100 text-red-700 font-bold text-2xl flex items-center justify-center border-4 border-white shadow-2xs ring-1 ring-red-200">
                RS
              </div>
              <span
                className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white ring-1 ring-emerald-200"
                title="Online & Active"
              ></span>
            </div>

            {/* Name, Headline & Metadata */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {candidateName}
                </h1>
                {/* Status: "Active & Verified" green badge */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active & Verified
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                  <svg
                    className="w-3 h-3 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Immediate to 30d Joiner
                </span>
              </div>

              {/* Headline */}
              <p className="text-sm font-medium text-slate-600">
                {candidateHeadline}
              </p>

              {/* Contact & Location Chips */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => copyToClipboard(candidateEmail, "email")}
                  className="flex items-center gap-1.5 hover:text-blue-600 transition group"
                  title="Click to copy email"
                >
                  <svg
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{candidateEmail}</span>
                  {copiedField === "email" && (
                    <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Copied!
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyToClipboard(candidatePhone, "phone")}
                  className="flex items-center gap-1.5 hover:text-blue-600 transition group"
                  title="Click to copy phone"
                >
                  <svg
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>{candidatePhone}</span>
                  {copiedField === "phone" && (
                    <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Copied!
                    </span>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{candidateLocation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* LEFT COLUMN (2 Columns Wide on Desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Professional Executive Summary Card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Professional Executive Summary
                  </h2>
                  <p className="text-xs text-slate-400">
                    High-level architectural expertise & leadership overview
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                8+ Years Hands-on
              </span>
            </div>

            <div className="text-sm text-slate-600 leading-relaxed space-y-3">
              <p>
                Accomplished Senior DevOps and Cloud Infrastructure Architect
                with over 8 years of hands-on expertise designing, deploying,
                and operating mission-critical distributed systems across Amazon
                Web Services (AWS) and production-grade Kubernetes (EKS). Proven
                authority in modernizing legacy monolithic applications into
                highly scalable, containerized microservices with zero downtime.
              </p>
              <p>
                Demonstrated excellence in declarative Infrastructure-as-Code
                (IaC) using Terraform, automated cloud provisioning, and
                architecting automated CI/CD release engineering pipelines with
                Jenkins, Helm, and GitOps ArgoCD. Passionate advocate for
                enterprise cloud security governance, FinOps cloud cost
                optimization (reducing compute expenditures by 34%), and robust
                observability stacks through Prometheus, Grafana, and
                distributed tracing.
              </p>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">
                  Cloud Platform
                </span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  AWS Advanced Pro
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">
                  Containerization
                </span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  Kubernetes (CKA)
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">
                  Deployments
                </span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  25+ Daily Releases
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">
                  Uptime SLA
                </span>
                <span className="text-sm font-bold text-emerald-700 mt-0.5 block">
                  99.99% Reliability
                </span>
              </div>
            </div>
          </section>

          {/* 2. Experience & Employment History Card (5 positions) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Experience & Employment History
                  </h2>
                  <p className="text-xs text-slate-400">
                    Detailed track record across 5 progressive industry
                    positions
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                5 Recorded Roles
              </span>
            </div>

            {/* Timeline */}
            <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
              {displayedExperience.map((job) => (
                <div key={job.id} className="relative flex items-start gap-4">
                  {/* Timeline Dot */}
                  <div
                    className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-2 border-white shadow-2xs ${
                      job.isCurrent
                        ? "bg-blue-600 text-white ring-4 ring-blue-100"
                        : "bg-slate-100 text-slate-500 ring-2 ring-slate-100"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${job.isCurrent ? "bg-white" : "bg-slate-400"}`}
                    ></div>
                  </div>

                  {/* Position Details Card */}
                  <div className="flex-1 bg-slate-50/70 border border-slate-100 rounded-xl p-4 hover:border-slate-200 transition">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {job.role}
                        </h3>
                        <span className="text-slate-400 text-xs">@</span>
                        <span className="text-xs font-semibold text-blue-600">
                          {job.company}
                        </span>
                        {job.isCurrent && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                        <svg
                          className="w-3.5 h-3.5 text-slate-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span>{job.period}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-600 font-semibold">
                          {job.duration}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500 mb-3 flex items-center gap-3">
                      <span>{job.location}</span>
                      <span className="text-slate-300">•</span>
                      <span>{job.type}</span>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {job.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-blue-500 font-bold shrink-0 mt-0.5">
                            •
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Education & Credentials Card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Education & Credentials
                  </h2>
                  <p className="text-xs text-slate-400">
                    Formal engineering degrees & active industry certifications
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                3 Verified Credentials
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              {displayedCredentials.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col justify-between hover:border-slate-200 transition"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-blue-600 flex items-center justify-center font-bold text-xs shadow-2xs">
                        {item.type === "degree" ? "NIT" : "CERT"}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <svg
                          className="w-3 h-3 text-emerald-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        Verified
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600">
                      {item.institution}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-200/60 text-[11px] font-medium text-slate-400">
                    {item.period}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Technical & Core Skill Tags (10 tags) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Technical & Core Skill Tags
                  </h2>
                  <p className="text-xs text-slate-400">
                    11 evaluated core capabilities with production verification
                  </p>
                </div>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                100% Verified Match
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {displayedSkills.map((skill) => (
                <div
                  key={skill.name}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border shadow-2xs transition ${
                    skill.isMust
                      ? "bg-blue-600 text-white border-blue-600 shadow-blue-100 ring-2 ring-blue-100"
                      : "bg-white text-slate-800 border-slate-200 hover:border-blue-300 hover:bg-blue-50/30"
                  }`}
                >
                  {skill.isMust ? (
                    <svg
                      className="w-3.5 h-3.5 text-amber-300 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  )}
                  <span className="font-semibold">{skill.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${
                      skill.isMust
                        ? "bg-blue-700 text-blue-100"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {skill.level} · {skill.exp}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Recent Applications List */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Recent Applications
                  </h2>
                  <p className="text-xs text-slate-400">
                    Live submission pipeline and interview schedules
                  </p>
                </div>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-medium">
                {["All", "Active", "Offers"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      selectedFilter === tab
                        ? "bg-white text-slate-900 font-semibold shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {applicationsList.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        {app.role}
                      </h3>
                      <span className="text-xs text-slate-400 font-medium">
                        @
                      </span>
                      <span className="text-xs font-semibold text-blue-600">
                        {app.company}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <svg
                          className="w-3.5 h-3.5 text-slate-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        Applied on {app.appliedDate}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span>{app.location}</span>
                      <span className="text-slate-300">•</span>
                      <span className="font-semibold text-slate-700">
                        {app.ctc}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                        app.statusTheme === "emerald"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : app.statusTheme === "blue"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          app.statusTheme === "emerald"
                            ? "bg-emerald-500"
                            : app.statusTheme === "blue"
                              ? "bg-blue-500"
                              : "bg-amber-500"
                        }`}
                      ></span>
                      {app.status}
                    </span>

                    <button
                      type="button"
                      className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition"
                      title="View application details"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (Completeness & Sidebar Cards) */}
        <div className="space-y-6">
          {/* Completeness Score Card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                Completeness Score
              </h2>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                95 / 100 Pts
              </span>
            </div>

            {/* Circular Ring Gauge & Label */}
            <div className="flex flex-col items-center justify-center text-center pt-2">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 100 100"
                >
                  {/* Background Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-100"
                    fill="none"
                  />
                  {/* Foreground 95% Arc */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={251.327}
                    strokeDashoffset={251.327 * (1 - 0.95)}
                    strokeLinecap="round"
                    className="text-emerald-500 transition-all duration-700 ease-out"
                    fill="none"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-extrabold text-slate-900 leading-none">
                    95%
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                    Rating
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                  <svg
                    className="w-3.5 h-3.5 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Ready for Top Recommendations
                </span>
                <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
                  Profile meets high-priority enterprise verification criteria
                  and is surfaced first to premium hiring partners.
                </p>
              </div>
            </div>

            {/* Points Breakdown */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Points Breakdown
              </span>

              <div className="space-y-2.5">
                {completenessBreakdown.map((item) => (
                  <div key={item.category} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">
                        {item.category}
                      </span>
                      <span className="font-bold text-slate-900">
                        {item.score}/{item.max}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: item.pct }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 1. KYC & Verification Card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  KYC & Verification
                </h2>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">
                2 of 3 Done
              </span>
            </div>

            <div className="space-y-3 pt-1">
              {/* Aadhaar */}
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Aadhaar Identity
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      UIDAI OTP e-KYC Authenticated
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  <svg
                    className="w-3 h-3 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Verified ✓
                </span>
              </div>

              {/* Degree Records */}
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Degree Records
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      NIT Warangal Alumni Registry
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  <svg
                    className="w-3 h-3 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Verified ✓
                </span>
              </div>

              {/* Background Verification */}
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Background Verification
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      AuthBridge Agency Check in progress
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  Pending
                </span>
              </div>
            </div>
          </section>

          {/* 2. Resume Documents Card */}
          <section
            id="resume-documents"
            className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Resume Documents
                </h2>
              </div>
              <span className="text-[11px] font-medium text-slate-400">
                2 files attached
              </span>
            </div>

            <div className="space-y-3 pt-1">
              {/* Primary Resume */}
              <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/30 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {resumeFileName}
                        </p>
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded shrink-0">
                          Primary
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        1.4 MB • Updated 10 Nov 2026
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-blue-100">
                  <button
                    type="button"
                    onClick={() => alert(`Downloading ${resumeFileName}`)}
                    className="flex-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      alert(`Opening preview for ${resumeFileName}`)
                    }
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    Preview
                  </button>
                </div>
              </div>

              {/* Cover Letter Link */}
              <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0">
                    DOC
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      Cover Letter - Senior Cloud Architect
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Word Document • 420 KB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    alert("Opening candidate cover letter preview")
                  }
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 shrink-0"
                >
                  <span>View</span>
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </section>

          {/* 3. Recruitment Preferences Card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recruitment Preferences
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                Placement Criteria
              </span>
            </div>

            <div className="space-y-3 pt-1 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 font-medium">Expected CTC</span>
                <span className="font-bold text-slate-900 text-sm">
                  ₹35 – 50 LPA
                </span>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 font-medium">
                  Preferred Locations
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium text-[11px]">
                    Hyderabad
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium text-[11px]">
                    Bengaluru
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 font-medium">
                  Notice Period
                </span>
                <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full font-semibold">
                  30 Days
                </span>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 font-medium">
                  Employment Type
                </span>
                <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full font-medium">
                  Full-time
                </span>
              </div>

              <div className="flex items-center justify-between py-1.5">
                <span className="text-slate-500 font-medium">Current CTC</span>
                <span className="font-semibold text-slate-700">₹28.5 LPA</span>
              </div>
            </div>
          </section>

          {/* 4. Admin Internal Notes Card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Admin Internal Notes
                </h2>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">
                Recruitment Team Only
              </span>
            </div>

            {/* Existing Notes Feed */}
            <div className="space-y-3 pt-1 max-h-56 overflow-y-auto pr-1">
              {notesList.map((note) => (
                <div
                  key={note.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-800">
                      {note.author}
                    </span>
                    <span className="text-slate-400">{note.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {note.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Note Input Box */}
            <form
              onSubmit={handleAddNote}
              className="space-y-2 pt-2 border-t border-slate-100"
            >
              <label
                htmlFor="admin-note-input"
                className="block text-xs font-semibold text-slate-700"
              >
                Add New Note
              </label>
              <textarea
                id="admin-note-input"
                rows="3"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Log candidate call summary, interview remarks, or salary concessions..."
                className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition resize-none"
              />

              <div className="flex items-center justify-between pt-1">
                {noteSavedAlert ? (
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Note saved successfully!
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400">
                    Notes are private to admins
                  </span>
                )}

                <button
                  type="submit"
                  disabled={!noteInput.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-2xs transition flex items-center gap-1"
                >
                  <span>Post Note</span>
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
