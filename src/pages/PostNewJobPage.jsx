import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function PostNewJobPage() {
  const navigate = useNavigate();

  // Step 1: Basic Job Information
  const [jobTitle, setJobTitle] = useState(
    "Lead Cloud Infrastructure Architect (Data Engineering)",
  );
  const [company] = useState("Innovate Labs Pvt Ltd"); // Locked
  const [department, setDepartment] = useState(
    "Engineering & Cloud Infrastructure",
  );
  const [employmentTypes, setEmploymentTypes] = useState(["Full-Time"]);
  const [locations, setLocations] = useState([
    "Bengaluru",
    "Mumbai",
    "Hyderabad",
  ]);
  const [newLocationInput, setNewLocationInput] = useState("");
  const [showAddLocation, setShowAddLocation] = useState(false);
  const [vacancies, setVacancies] = useState("3");
  const [openRemote, setOpenRemote] = useState(true);

  // Step 2: Compensation & Notice Period Expectations
  const [currency, setCurrency] = useState("INR (₹)");
  const [minCtc, setMinCtc] = useState("₹18,00,000");
  const [maxCtc, setMaxCtc] = useState("₹28,00,000");
  const [publicSalary, setPublicSalary] = useState(true);
  const [minExp, setMinExp] = useState("4");
  const [maxExp, setMaxExp] = useState("7");
  const [noticePeriod, setNoticePeriod] = useState("Max 30 Days (Standard)");

  // Step 3: Job Description & Responsibilities
  const [description, setDescription] = useState(
    `Role Overview:
Innovate Labs is seeking a Lead Cloud Infrastructure Architect to architect, scale, and secure our enterprise multi-region Kubernetes estate running mission-critical workloads. In this role, you will lead the cloud architecture vision, establish FinOps governance, and guide high-velocity engineering squads across production environments.

Key Responsibilities:
• Design, configure, and operate multi-tenant AWS EKS clusters hosting 400+ microservices across US, EU, and APAC regions.
• Pioneer automated GitOps deployment methodologies utilizing ArgoCD, Helm, and Crossplane.
• Drive cloud FinOps optimization frameworks to lower compute spend while ensuring strict 99.99% system availability SLA.
• Conduct deep dive root-cause architectural reviews and engineer telemetry instrumentation with Prometheus, Thanos, and Grafana.
• Mentor a distributed team of 8 Senior DevOps Engineers across Bengaluru and Pune development centers.
• Establish zero-trust network architectures utilizing AWS VPC Lattice, Istio service mesh, and AWS IAM Identity Center.
• Author architectural decision records (ADRs) and collaborate with security leads on SOC2 Type II compliance.`,
  );

  // Step 4: Skills & Competencies
  const [skills, setSkills] = useState([
    { name: "AWS", level: "Expert", isMust: true },
    { name: "Kubernetes (Must!)", level: "Expert", isMust: true },
    { name: "Terraform", level: "Advanced", isMust: true },
    { name: "Docker", level: "Advanced", isMust: false },
    { name: "CI/CD", level: "Intermediate", isMust: false },
  ]);
  const [newSkillInput, setNewSkillInput] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState("Advanced");
  const [showAddSkillInput, setShowAddSkillInput] = useState(false);
  const [selectedProficiencyFilter, setSelectedProficiencyFilter] =
    useState("All");

  // Step 5: Candidate Screening Questions
  const [questions, setQuestions] = useState([
    {
      id: 1,
      title: "Production Kubernetes Cluster Upgrades",
      question:
        "How many years of hands-on production experience do you have with Kubernetes cluster upgrades and multi-region AWS cloud deployments?",
      type: "Numeric Value",
      minimum: "4 Years",
      dealBreaker: true,
      tag: "MANDATORY RESPONSE",
      ruleText: "Auto-reject applicant if experience < 4 years",
    },
    {
      id: 2,
      title: "Campus Hybrid Attendance Policy",
      question:
        "Are you comfortable working in a hybrid arrangement (minimum 3 days on-site at Bengaluru Bellandur campus)?",
      type: "Binary Choice (Yes/No)",
      passing: "Yes",
      dealBreaker: true,
      tag: "MANDATORY RESPONSE",
      ruleText: "Candidate flagged as deal-breaker if response is No",
    },
  ]);
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [newQTitle, setNewQTitle] = useState("");
  const [newQText, setNewQText] = useState("");
  const [newQType, setNewQType] = useState("Numeric Value");
  const [newQDealBreaker, setNewQDealBreaker] = useState(true);
  const [hackerRankEnabled, setHackerRankEnabled] = useState(true);

  // Step 6: Educational Requirements & Benefits
  const [qualification, setQualification] = useState(
    "B.Tech / B.E. / M.Tech in Computer Science, IT, or related engineering discipline",
  );
  const [benefits, setBenefits] = useState({
    healthInsurance: true,
    flexibleRemote: true,
    learningStipends: true,
    stockOptions: true,
  });

  // Sidebar States
  const reqCode = "REQ-2026-9482";
  const appStatus = "Draft";
  const startDate = "Today, 20 Nov 2026";
  const [deadline, setDeadline] = useState("2026-12-31");
  const [autoExpireWindow, setAutoExpireWindow] = useState("30 Days");
  const [assignedRecruiter, setAssignedRecruiter] = useState("Sneha Verma");
  const [showRecruiterSelect, setShowRecruiterSelect] = useState(false);
  const [emailNoticeCampaign, setEmailNoticeCampaign] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  // Handlers for Locations
  const handleRemoveLocation = (city) => {
    setLocations(locations.filter((c) => c !== city));
  };

  const handleAddLocation = (e) => {
    if (e.key === "Enter" && newLocationInput.trim()) {
      e.preventDefault();
      if (!locations.includes(newLocationInput.trim())) {
        setLocations([...locations, newLocationInput.trim()]);
      }
      setNewLocationInput("");
      setShowAddLocation(false);
    }
  };

  // Handlers for Employment Types
  const toggleEmploymentType = (type) => {
    if (employmentTypes.includes(type)) {
      if (employmentTypes.length > 1) {
        setEmploymentTypes(employmentTypes.filter((t) => t !== type));
      }
    } else {
      setEmploymentTypes([...employmentTypes, type]);
    }
  };

  // Handlers for Skills
  const handleRemoveSkill = (skillName) => {
    setSkills(skills.filter((s) => s.name !== skillName));
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim()) {
      if (
        !skills.some(
          (s) => s.name.toLowerCase() === newSkillInput.trim().toLowerCase(),
        )
      ) {
        setSkills([
          ...skills,
          {
            name: newSkillInput.trim(),
            level: newSkillLevel,
            isMust: false,
          },
        ]);
      }
      setNewSkillInput("");
      setShowAddSkillInput(false);
    }
  };

  // Handlers for Questions
  const handleRemoveQuestion = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    if (!newQTitle.trim() || !newQText.trim()) return;

    setQuestions([
      ...questions,
      {
        id: Date.now(),
        title: newQTitle.trim(),
        question: newQText.trim(),
        type: newQType,
        dealBreaker: newQDealBreaker,
        tag: "MANDATORY RESPONSE",
        ruleText: newQDealBreaker
          ? "Mandatory knockout criteria"
          : "Scored evaluation response",
      },
    ]);
    setNewQTitle("");
    setNewQText("");
    setShowAddQuestionModal(false);
  };

  // Handlers for Publish & Save
  const handlePublish = () => {
    const newJob = {
      id: `SKJ-${Math.floor(10000 + Math.random() * 90000)}`,
      title: jobTitle,
      company: company,
      category: department,
      location: locations.join(", ") + (openRemote ? " (Remote Eligible)" : ""),
      salary: `${minCtc} – ${maxCtc} P.A.`,
      apps: 0,
      status: "Active",
      minExperience: minExp,
      maxExperience: maxExp,
      vacancies: Number(vacancies),
      primarySkills: skills.map((s) => s.name),
      secondarySkills: ["Istio", "Prometheus", "FinOps"],
      description: description,
      postedDate: "Today",
      deadline: deadline,
      recruiter: assignedRecruiter,
    };

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("softkingo-jobs") || "[]",
      );
      window.localStorage.setItem(
        "softkingo-jobs",
        JSON.stringify([newJob, ...existing]),
      );
    } catch {
      // fallback
    }

    setToastMessage({
      type: "success",
      title: "Job Requisition Published!",
      message: `Requisition ${reqCode} is now active and live across all recruitment channels.`,
    });

    setTimeout(() => {
      navigate("/jobs");
    }, 1200);
  };

  const handleSaveDraft = () => {
    setToastMessage({
      type: "draft",
      title: "Draft Saved Successfully",
      message: `Requisition ${reqCode} saved as draft in your recruitment pipeline.`,
    });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveDraftAndExit = () => {
    setToastMessage({
      type: "draft",
      title: "Draft Saved",
      message: "Saving changes and returning to Jobs list...",
    });
    setTimeout(() => {
      navigate("/jobs");
    }, 900);
  };

  const filteredSkills =
    selectedProficiencyFilter === "All"
      ? skills
      : skills.filter(
          (s) =>
            s.level.toLowerCase() === selectedProficiencyFilter.toLowerCase(),
        );

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between shadow-sm transition-all animate-fadeIn ${
            toastMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-blue-50 border-blue-200 text-blue-900"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                toastMessage.type === "success"
                  ? "bg-emerald-600 text-white"
                  : "bg-blue-600 text-white"
              }`}
            >
              {toastMessage.type === "success" ? (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                  />
                </svg>
              )}
            </div>
            <div>
              <p className="text-sm font-bold">{toastMessage.title}</p>
              <p className="text-xs opacity-90">{toastMessage.message}</p>
            </div>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-slate-600 text-xs font-semibold px-2 py-1"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Header & Breadcrumb */}
      <div>
        <nav className="text-xs font-semibold tracking-wide uppercase text-slate-400 mb-1.5 flex items-center gap-2">
          <Link to="/jobs" className="hover:text-blue-600 transition">
            Jobs
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-600">Post New Job</span>
          <span className="text-slate-300">/</span>
          <span className="text-blue-600 font-bold">Requisition Builder</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mt-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Post New Job Requisition
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Configure role specifications, compensation bounds, candidate
              screening criteria, and auto-distribution workflows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Green Publish Job Requisition Button */}
            <button
              type="button"
              onClick={handlePublish}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm shadow-emerald-600/20 flex items-center gap-2 text-xs transition cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Publish Job Requisition</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content (2-column: form LEFT ~65%, sidebar RIGHT ~35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Form sections with numbered steps (col-span-8 is ~66.7%) */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Basic Job Information (Step 1 of 6) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Basic Job Information
                  </h2>
                  <p className="text-xs text-slate-500">
                    Core requisition identification and structural department
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Step 1 of 6
              </span>
            </div>

            {/* Job Requisition Title input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Job Requisition Title <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded font-medium">
                  High-intent keyword title
                </span>
              </div>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Lead Cloud Infrastructure Architect (Data Engineering)"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Hiring Company & Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Hiring Company / Client dropdown (locked) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Hiring Company / Client{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded font-medium border border-amber-200/50">
                    <svg
                      className="w-3 h-3 text-amber-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Locked
                  </span>
                </div>
                <div className="relative">
                  <select
                    disabled
                    value={company}
                    className="w-full px-3.5 py-2.5 bg-slate-100/80 border border-slate-200 rounded-xl text-sm text-slate-600 font-medium cursor-not-allowed appearance-none"
                  >
                    <option value="Innovate Labs Pvt Ltd">
                      Innovate Labs Pvt Ltd
                    </option>
                  </select>
                  <div className="absolute right-3 top-3 pointer-events-none text-slate-400">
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
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Locked to authenticated employer organization workspace
                </p>
              </div>

              {/* Category & Department dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Category & Department <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition appearance-none cursor-pointer"
                  >
                    <option value="Engineering & Cloud Infrastructure">
                      Engineering & Cloud Infrastructure
                    </option>
                    <option value="IT Software & Architecture">
                      IT Software & Architecture
                    </option>
                    <option value="DevSecOps & Platform Reliability">
                      DevSecOps & Platform Reliability
                    </option>
                    <option value="Data Engineering & Analytics">
                      Data Engineering & Analytics
                    </option>
                    <option value="Product & Technical Program">
                      Product & Technical Program
                    </option>
                  </select>
                  <div className="absolute right-3.5 top-3.5 pointer-events-none text-slate-400">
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
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Routes talent matching to specialized technical recruiters
                </p>
              </div>
            </div>

            {/* Employment Type checkboxes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Employment Type <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    id: "Full-Time",
                    label: "Full-Time",
                    desc: "Permanent Staff",
                  },
                  {
                    id: "Contract",
                    label: "Contract",
                    desc: "Fixed Term / C2H",
                  },
                  { id: "Intern", label: "Intern", desc: "Student / Co-op" },
                  {
                    id: "Freelance",
                    label: "Freelance",
                    desc: "Project Delivery",
                  },
                ].map((item) => {
                  const isChecked = employmentTypes.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleEmploymentType(item.id)}
                      className={`p-3 rounded-xl border text-left transition flex items-start gap-2.5 cursor-pointer ${
                        isChecked
                          ? "bg-blue-50/70 border-blue-500/80 ring-1 ring-blue-500"
                          : "bg-slate-50/70 border-slate-200 hover:bg-slate-100/70"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 transition ${
                          isChecked
                            ? "bg-blue-600 text-white"
                            : "border border-slate-300 bg-white"
                        }`}
                      >
                        {isChecked && (
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="3"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div
                          className={`text-xs font-bold ${isChecked ? "text-blue-900" : "text-slate-800"}`}
                        >
                          {item.label}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {item.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Job Locations multi-select with chips & Total Vacancies */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Primary Job Locations{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Multi-hub hiring supported
                  </span>
                </div>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap items-center gap-2 min-h-[44px]">
                  {locations.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-800 px-3 py-1 rounded-lg text-xs font-semibold shadow-xs"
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
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span>{city}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveLocation(city)}
                        className="text-slate-400 hover:text-red-600 transition ml-0.5 cursor-pointer text-xs font-bold"
                        title="Remove location"
                      >
                        ×
                      </button>
                    </span>
                  ))}

                  {showAddLocation ? (
                    <input
                      type="text"
                      autoFocus
                      placeholder="Type city & enter"
                      value={newLocationInput}
                      onChange={(e) => setNewLocationInput(e.target.value)}
                      onKeyDown={handleAddLocation}
                      onBlur={() => setShowAddLocation(false)}
                      className="px-2.5 py-1 text-xs bg-white border border-blue-400 rounded-lg outline-none w-36 shadow-xs"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowAddLocation(true)}
                      className="text-xs text-blue-600 hover:text-blue-700 font-semibold px-2 py-1 flex items-center gap-1 cursor-pointer"
                    >
                      <span>+ Add Location</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Total Vacancies */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Total Vacancies <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={vacancies}
                    onChange={(e) => setVacancies(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                  <span className="absolute right-3.5 top-3 text-xs text-slate-400 font-medium">
                    Seats
                  </span>
                </div>
              </div>
            </div>

            {/* "Open to 100% Remote & Virtual Candidates" toggle switch */}
            <div className="pt-1">
              <div
                onClick={() => setOpenRemote(!openRemote)}
                className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/70 transition"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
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
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Open to 100% Remote &amp; Virtual Candidates
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Broadens sourcing reach beyond designated hubs for senior
                      candidates across all zones.
                    </div>
                  </div>
                </div>

                <div
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 shrink-0 ${
                    openRemote ? "bg-emerald-600" : "bg-slate-300"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      openRemote ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Compensation & Notice Period Expectations (Step 2 of 6) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Compensation &amp; Notice Period Expectations
                  </h2>
                  <p className="text-xs text-slate-500">
                    Define salary brackets, transparency rules, and candidate
                    join timeline
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Step 2 of 6
              </span>
            </div>

            {/* Annual CTC Range with Min and Max */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700">
                  Annual CTC Range <span className="text-red-500">*</span>
                </label>
                <span className="text-xs font-semibold text-slate-500">
                  Preview:{" "}
                  <span className="text-blue-600 font-bold">
                    {minCtc} – {maxCtc}
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  >
                    <option value="INR (₹)">INR (₹) - Indian Rupee</option>
                    <option value="USD ($)">USD ($) - US Dollar</option>
                    <option value="EUR (€)">EUR (€) - Euro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Minimum CTC (Annual) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={minCtc}
                    onChange={(e) => setMinCtc(e.target.value)}
                    placeholder="₹18,00,000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Maximum CTC (Annual) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={maxCtc}
                    onChange={(e) => setMaxCtc(e.target.value)}
                    placeholder="₹28,00,000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
              </div>
            </div>

            {/* Public Salary Range Checkbox */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
              <input
                id="publicSalaryCheckbox"
                type="checkbox"
                checked={publicSalary}
                onChange={(e) => setPublicSalary(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label
                htmlFor="publicSalaryCheckbox"
                className="cursor-pointer select-none"
              >
                <div className="text-xs font-bold text-slate-800">
                  Publicly display salary range to candidates on job board &amp;
                  search snippets
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Requisitions with disclosed compensation receive up to 2.4x
                  higher response rates from qualified senior talent.
                </div>
              </label>
            </div>

            {/* Experience Range & Notice Period */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Required Experience Range */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Required Experience Range (Years){" "}
                  <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={minExp}
                      onChange={(e) => setMinExp(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="absolute right-3 top-2 text-[10px] text-slate-400 font-medium">
                      Min Yrs
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-semibold">
                    to
                  </span>
                  <div className="relative flex-1">
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={maxExp}
                      onChange={(e) => setMaxExp(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="absolute right-3 top-2 text-[10px] text-slate-400 font-medium">
                      Max Yrs
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Target seniority bracket: 4 to 7 years in cloud engineering
                </p>
              </div>

              {/* Notice Period Preference radio */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Notice Period Preference{" "}
                  <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {[
                    {
                      id: "Immediate",
                      label: "Immediate Joiner (< 15 Days)",
                      badge: "Preferred",
                    },
                    {
                      id: "Max 30 Days (Standard)",
                      label: "Max 30 Days (Standard)",
                      badge: "Default",
                    },
                    {
                      id: "60 Days",
                      label: "60 Days (Buyout Eligible)",
                      badge: "Negotiable",
                    },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                        noticePeriod === option.id
                          ? "bg-blue-50 border-blue-400 text-blue-900 font-semibold"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/60"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="noticePeriod"
                          value={option.id}
                          checked={noticePeriod === option.id}
                          onChange={(e) => setNoticePeriod(e.target.value)}
                          className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500"
                        />
                        <span>{option.label}</span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {option.badge}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Job Description & Responsibilities (Step 3 of 6) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Job Description &amp; Responsibilities
                  </h2>
                  <p className="text-xs text-slate-500">
                    Rich-text specification rendered on candidate portal and
                    partner boards
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setToastMessage({
                      type: "draft",
                      title: "AI Tone Enhancer",
                      message:
                        "Job description aligned with market benchmarks and SEO optimized.",
                    });
                    setTimeout(() => setToastMessage(null), 3000);
                  }}
                  className="text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200 flex items-center gap-1.5 transition cursor-pointer"
                >
                  <svg
                    className="w-3.5 h-3.5 text-indigo-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  <span>✨ AI Optimize</span>
                </button>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  Step 3 of 6
                </span>
              </div>
            </div>

            {/* Rich text editor toolbar */}
            <div className="border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition">
              <div className="bg-slate-50 border-b border-slate-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between text-slate-600 text-xs gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title="Bold"
                    className="p-1.5 hover:bg-slate-200 rounded font-bold text-slate-800 transition"
                  >
                    B
                  </button>
                  <button
                    type="button"
                    title="Italic"
                    className="p-1.5 hover:bg-slate-200 rounded italic text-slate-800 transition"
                  >
                    I
                  </button>
                  <button
                    type="button"
                    title="Underline"
                    className="p-1.5 hover:bg-slate-200 rounded underline text-slate-800 transition"
                  >
                    U
                  </button>
                  <span className="w-px h-4 bg-slate-300 mx-1" />
                  <button
                    type="button"
                    title="Heading 1"
                    className="px-2 py-1 hover:bg-slate-200 rounded font-bold text-xs text-slate-800 transition"
                  >
                    H1
                  </button>
                  <button
                    type="button"
                    title="Heading 2"
                    className="px-2 py-1 hover:bg-slate-200 rounded font-bold text-xs text-slate-800 transition"
                  >
                    H2
                  </button>
                  <span className="w-px h-4 bg-slate-300 mx-1" />
                  <button
                    type="button"
                    title="Bullet List"
                    className="px-2 py-1 hover:bg-slate-200 rounded text-xs text-slate-800 flex items-center gap-1 transition"
                  >
                    <span>• List</span>
                  </button>
                  <button
                    type="button"
                    title="Numbered List"
                    className="px-2 py-1 hover:bg-slate-200 rounded text-xs text-slate-800 flex items-center gap-1 transition"
                  >
                    <span>1. Number</span>
                  </button>
                  <button
                    type="button"
                    title="Code"
                    className="px-2 py-1 hover:bg-slate-200 rounded font-mono text-xs text-slate-800 transition"
                  >
                    &lt;/&gt;
                  </button>
                  <button
                    type="button"
                    title="Insert Link"
                    className="p-1.5 hover:bg-slate-200 rounded text-slate-800 transition"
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
                        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                      />
                    </svg>
                  </button>
                </div>

                <div className="text-[11px] font-mono text-slate-500">
                  {description.trim().split(/\s+/).filter(Boolean).length} words
                  · Markdown supported
                </div>
              </div>

              <textarea
                rows={11}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 text-xs font-sans text-slate-800 leading-relaxed outline-none resize-y min-h-[220px]"
                placeholder="Enter comprehensive role overview, daily responsibilities, and architecture mandates..."
              />
            </div>
          </section>

          {/* 4. Skills & Competencies (Step 4 of 6) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Skills &amp; Competencies
                  </h2>
                  <p className="text-xs text-slate-500">
                    Powers semantic resume parsing, candidate scoring, and
                    automated requisition matching
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Step 4 of 6
              </span>
            </div>

            {/* Proficiency Filter Pills */}
            <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
                  Filter Level:
                </span>
                {["All", "Expert", "Advanced", "Intermediate"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedProficiencyFilter(lvl)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      selectedProficiencyFilter === lvl
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowAddSkillInput(true)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
              >
                <span>+ Add more skills</span>
              </button>
            </div>

            {/* Primary Mandatory Skills tags */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700">
                  Primary Mandatory Skills Tags{" "}
                  <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-slate-400">
                  {skills.length} mandatory tags configured
                </span>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap items-center gap-2.5 min-h-[52px]">
                {filteredSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold shadow-xs hover:border-slate-300 transition"
                  >
                    <span className="text-blue-600">#</span>
                    <span>{skill.name}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        skill.level === "Expert"
                          ? "bg-purple-50 text-purple-700 border border-purple-200"
                          : skill.level === "Advanced"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {skill.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill.name)}
                      className="text-slate-400 hover:text-red-600 transition ml-0.5 cursor-pointer text-xs"
                      title="Remove skill"
                    >
                      ×
                    </button>
                  </div>
                ))}

                {showAddSkillInput && (
                  <div className="inline-flex items-center gap-2 bg-white border border-blue-400 p-1 rounded-xl shadow-xs">
                    <input
                      type="text"
                      autoFocus
                      placeholder="Skill name..."
                      value={newSkillInput}
                      onChange={(e) => setNewSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                      className="px-2 py-1 text-xs text-slate-800 outline-none w-32 font-medium"
                    />
                    <select
                      value={newSkillLevel}
                      onChange={(e) => setNewSkillLevel(e.target.value)}
                      className="text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none"
                    >
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddSkillInput(false)}
                      className="text-slate-400 hover:text-slate-600 text-xs px-1"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="flex items-center gap-2 flex-wrap pt-1 text-xs text-slate-500">
              <span className="text-[11px] font-medium text-slate-400">
                Suggested tags:
              </span>
              {["Prometheus", "ArgoCD", "FinOps", "Golang", "Helm"].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      if (!skills.some((s) => s.name === tag)) {
                        setSkills([
                          ...skills,
                          { name: tag, level: "Advanced", isMust: false },
                        ]);
                      }
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer"
                  >
                    + {tag}
                  </button>
                ),
              )}
            </div>
          </section>

          {/* 5. Candidate Screening Questions (Step 5 of 6) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  5
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Candidate Screening Questions
                  </h2>
                  <p className="text-xs text-slate-500">
                    Automated gating criteria and knockout thresholds for
                    incoming applicants
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddQuestionModal(true)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl border border-blue-200 flex items-center gap-1.5 transition cursor-pointer"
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <span>+ New Question</span>
                </button>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  Step 5 of 6
                </span>
              </div>
            </div>

            {/* Questions list */}
            <div className="space-y-3">
              {questions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 bg-slate-50/80 border border-slate-200 rounded-xl space-y-2.5 hover:border-slate-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                        Q{idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {q.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* MANDATORY RESPONSE badge */}
                      <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">
                        {q.tag || "MANDATORY RESPONSE"}
                      </span>
                      {q.dealBreaker && (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-semibold">
                          Deal-Breaker
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(q.id)}
                        className="text-slate-400 hover:text-red-500 p-1 transition cursor-pointer"
                        title="Delete Question"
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-800 font-medium leading-relaxed pl-7">
                    {q.question}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[11px] pl-7">
                    <div className="text-slate-500">
                      Type:{" "}
                      <span className="font-semibold text-slate-700">
                        {q.type}
                      </span>
                      {q.minimum && (
                        <span className="ml-2">
                          • Threshold:{" "}
                          <span className="font-semibold text-slate-800">
                            {q.minimum}
                          </span>
                        </span>
                      )}
                      {q.passing && (
                        <span className="ml-2">
                          • Pass Response:{" "}
                          <span className="font-semibold text-emerald-700">
                            {q.passing}
                          </span>
                        </span>
                      )}
                    </div>
                    <span className="text-red-600 font-medium">
                      {q.ruleText}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Inline Add Question Modal / Form */}
            {showAddQuestionModal && (
              <form
                onSubmit={handleCreateQuestion}
                className="p-4 bg-blue-50/50 border border-blue-200 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-blue-900">
                    Add New Screening Question
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAddQuestionModal(false)}
                    className="text-slate-400 hover:text-slate-600 text-xs font-bold"
                  >
                    ✕
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Question Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Terraform Modular Experience"
                      value={newQTitle}
                      onChange={(e) => setNewQTitle(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Response Type
                    </label>
                    <select
                      value={newQType}
                      onChange={(e) => setNewQType(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none"
                    >
                      <option value="Numeric Value">
                        Numeric Value (Years / Rating)
                      </option>
                      <option value="Binary Choice (Yes/No)">
                        Binary Choice (Yes/No)
                      </option>
                      <option value="Single Choice">
                        Single Choice Dropdown
                      </option>
                      <option value="Free Text Response">
                        Free Text Response
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Full Question Prompt
                  </label>
                  <input
                    type="text"
                    placeholder="Enter candidate question clearly..."
                    value={newQText}
                    onChange={(e) => setNewQText(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={newQDealBreaker}
                      onChange={(e) => setNewQDealBreaker(e.target.checked)}
                      className="rounded text-red-600 focus:ring-red-500"
                    />
                    <span>Mark as Knock-out Deal-Breaker criteria</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddQuestionModal(false)}
                      className="px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                    >
                      Save Question
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* HackerRank Technical Assessment link (ENABLED) */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                  HR
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      HackerRank Technical Assessment
                    </span>
                    <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      ENABLED
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Cloud Infrastructure &amp; Kubernetes Architect Assessment
                    (60 Mins · Auto-invite on screening pass)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setHackerRankEnabled(!hackerRankEnabled)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                    hackerRankEnabled
                      ? "bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-100"
                      : "bg-slate-100 border-slate-300 text-slate-600"
                  }`}
                >
                  {hackerRankEnabled
                    ? "Assessment Linked ✓"
                    : "Link Assessment"}
                </button>
              </div>
            </div>
          </section>

          {/* 6. Educational Requirements & Company Benefits (Step 6 of 6) */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  6
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Educational Requirements &amp; Company Benefits
                  </h2>
                  <p className="text-xs text-slate-500">
                    Prerequisites and compensation value propositions
                    highlighted on listing
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Step 6 of 6
              </span>
            </div>

            {/* Minimum Academic Qualification dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Minimum Academic Qualification{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition appearance-none cursor-pointer"
                >
                  <option value="B.Tech / B.E. / M.Tech in Computer Science, IT, or related engineering discipline">
                    B.Tech / B.E. / M.Tech in Computer Science, IT, or related
                    engineering discipline
                  </option>
                  <option value="Master of Computer Applications (MCA) / M.Sc Computer Science">
                    Master of Computer Applications (MCA) / M.Sc Computer
                    Science
                  </option>
                  <option value="Bachelor's Degree in Science / Mathematics / Engineering">
                    Bachelor's Degree in Science / Mathematics / Engineering
                  </option>
                  <option value="Doctorate / Ph.D. in Computer Science or Distributed Systems">
                    Doctorate / Ph.D. in Computer Science or Distributed Systems
                  </option>
                  <option value="Any Graduate with Equivalent Industry Track Record">
                    Any Graduate with Equivalent Industry Track Record
                  </option>
                </select>
                <div className="absolute right-3.5 top-3.5 pointer-events-none text-slate-400">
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
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Benefits checkboxes: Health Insurance, Flexible Remote Policy, Learning Stipends, Stock Options */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700">
                  Company Benefits Included in Requisition
                </label>
                <span className="text-[11px] text-slate-400">
                  All 4 highlighted on public listing
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  {
                    key: "healthInsurance",
                    title: "Health Insurance",
                    subtitle:
                      "Comprehensive coverage ₹10 Lakhs for family & parents",
                    icon: (
                      <svg
                        className="w-4 h-4 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    ),
                  },
                  {
                    key: "flexibleRemote",
                    title: "Flexible Remote Policy",
                    subtitle:
                      "Hybrid 2-3 work from home allowance with flexible hours",
                    icon: (
                      <svg
                        className="w-4 h-4 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    ),
                  },
                  {
                    key: "learningStipends",
                    title: "Learning Stipends",
                    subtitle:
                      "Annual ₹50,000 certification & AWS/K8s conference budget",
                    icon: (
                      <svg
                        className="w-4 h-4 text-purple-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                      </svg>
                    ),
                  },
                  {
                    key: "stockOptions",
                    title: "Stock Options",
                    subtitle:
                      "Tier-1 high potential pool allocation with 4-year vesting",
                    icon: (
                      <svg
                        className="w-4 h-4 text-amber-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    ),
                  },
                ].map((b) => {
                  const isChecked = benefits[b.key];
                  return (
                    <label
                      key={b.key}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition select-none ${
                        isChecked
                          ? "bg-slate-50 border-slate-300"
                          : "bg-white border-slate-200 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) =>
                          setBenefits({
                            ...benefits,
                            [b.key]: e.target.checked,
                          })
                        }
                        className="w-4 h-4 mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {b.icon}
                          <span className="text-xs font-bold text-slate-900">
                            {b.title}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {b.subtitle}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Sidebar (col-span-4 is ~33.3%) */}
        <div className="lg:col-span-4 space-y-6">
          {/* 1. Requisition Details card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-slate-500"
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
                <span className="text-xs font-bold text-slate-900 tracking-wider uppercase">
                  Requisition Details
                </span>
              </div>
              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full uppercase">
                {appStatus}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {/* Requisition Code: auto-generated */}
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">
                  Requisition Code
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                    #{reqCode}
                  </span>
                  <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-semibold">
                    Auto-gen
                  </span>
                </div>
              </div>

              {/* Application Status */}
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">
                  Application Status
                </span>
                <span className="font-bold text-slate-800">Draft Listing</span>
              </div>

              {/* Start Date */}
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Start Date</span>
                <span className="font-bold text-slate-800">{startDate}</span>
              </div>

              {/* Application Deadline: configurable */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-400 font-medium">
                  Application Deadline
                </span>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none cursor-pointer"
                />
              </div>

              {/* Auto-Expire Window: 30 Days */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-400 font-medium">
                  Auto-Expire Window
                </span>
                <select
                  value={autoExpireWindow}
                  onChange={(e) => setAutoExpireWindow(e.target.value)}
                  className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none cursor-pointer"
                >
                  <option value="15 Days">15 Days</option>
                  <option value="30 Days">30 Days (Standard)</option>
                  <option value="45 Days">45 Days</option>
                  <option value="60 Days">60 Days</option>
                </select>
              </div>
            </div>
          </div>

          {/* 2. Recruiter Assignment card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-slate-500"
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
                <span className="text-xs font-bold text-slate-900 tracking-wider uppercase">
                  Recruiter Assignment
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowRecruiterSelect(!showRecruiterSelect)}
                className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                Change Assignment
              </button>
            </div>

            {/* Recruiter with Avatar */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                SV
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {assignedRecruiter}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  Lead Talent Partner (Cloud &amp; Platform)
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
                  ● Active in Bengaluru HQ
                </div>
              </div>
            </div>

            {/* Hiring Manager note */}
            <div className="flex items-center gap-3 p-2.5 bg-slate-50/60 rounded-xl text-xs">
              <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                PV
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-slate-800 truncate">
                  Paras Varma
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  VP, Cloud &amp; Infrastructure Architecture
                </div>
              </div>
            </div>

            {showRecruiterSelect && (
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <label className="text-[11px] font-bold text-slate-600">
                  Assign To Lead:
                </label>
                <select
                  value={assignedRecruiter}
                  onChange={(e) => {
                    setAssignedRecruiter(e.target.value);
                    setShowRecruiterSelect(false);
                  }}
                  className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg p-2"
                >
                  <option value="Sneha Verma">
                    Sneha Verma (Lead Talent Partner)
                  </option>
                  <option value="Vikram Malhotra">
                    Vikram Malhotra (Senior Tech Recruiter)
                  </option>
                  <option value="Ananya Roy">
                    Ananya Roy (Enterprise Staffing)
                  </option>
                </select>
              </div>
            )}
          </div>

          {/* 3. Email Campaign on Notice card with toggle */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-blue-600"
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
                <span className="text-xs font-bold text-slate-900 tracking-wider uppercase">
                  Email Campaign on Notice
                </span>
              </div>
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                Auto-Dispatch
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Automatically trigger personalized outreach emails to verified
                notice-serving candidates currently open to AWS &amp; Kubernetes
                lead opportunities.
              </p>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-800">
                    Notice-Period Outreach
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Estimated reach: 420+ matching profiles
                  </div>
                </div>

                <div
                  onClick={() => setEmailNoticeCampaign(!emailNoticeCampaign)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${
                    emailNoticeCampaign ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                      emailNoticeCampaign ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
