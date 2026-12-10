import React, { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

export default function ApplicationDetailsPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const fallbackApplications = {
    1: {
      id: 1,
      name: "Aarav Mehta",
      email: "aarav.m@gmail.com",
      role: "Full Stack React Lead",
      company: "Pixel Forge",
      date: "18 Nov 2026",
      status: "Interview",
    },
    2: {
      id: 2,
      name: "Sneha Iyer",
      email: "sneha.iyer@swiggy.in",
      role: "Senior Product Designer",
      company: "Swiggy",
      date: "17 Nov 2026",
      status: "Shortlisted",
    },
    3: {
      id: 3,
      name: "Rohit Sharma",
      email: "rohit.sharma@tcs.com",
      role: "Lead Cloud Architect",
      company: "TCS",
      date: "16 Nov 2026",
      status: "Under review",
    },
    4: {
      id: 4,
      name: "Priya Nair",
      email: "priya.nair@wipro.com",
      role: "Senior DevOps Engineer",
      company: "Zentra Systems",
      date: "15 Nov 2026",
      status: "Shortlisted",
    },
    5: {
      id: 5,
      name: "Vikram Singh",
      email: "vikram.singh@jio.ril.com",
      role: "Quantitative Risk Analyst",
      company: "QuickFin Capital",
      date: "14 Nov 2026",
      status: "Hired",
    },
    6: {
      id: 6,
      name: "Kavya Reddy",
      email: "kavya.r@amazon.in",
      role: "HR Business Partner",
      company: "Amazon India",
      date: "12 Nov 2026",
      status: "Rejected",
    },
    7: {
      id: 7,
      name: "Imran Qureshi",
      email: "imran.q@flipkart.com",
      role: "Senior Backend Engineer",
      company: "Orbit Logistics",
      date: "10 Nov 2026",
      status: "Applied",
    },
    8: {
      id: 8,
      name: "Ananya Das",
      email: "ananya.d@nykaa.com",
      role: "Growth Marketing Manager",
      company: "Nykaa",
      date: "09 Nov 2026",
      status: "Interview",
    },
  };
  const application =
    state?.application || fallbackApplications[id] || fallbackApplications[1];
  const candidateName = application.name || "Candidate";
  const candidateInitials = (
    application.avatar ||
    candidateName
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
  )
    .slice(0, 2)
    .toUpperCase();
  const resumeFileName = `${candidateName.replace(/\s+/g, "_")}_Resume.pdf`;
  const stageIndexes = {
    applied: 0,
    "under review": 2,
    shortlisted: 3,
    interview: 4,
    hired: 6,
    rejected: 6,
  };
  const [currentStageIndex, setCurrentStageIndex] = useState(
    stageIndexes[application.status?.toLowerCase()] ?? 0,
  );
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [interviewStatus, setInterviewStatus] = useState("Scheduled");
  const [modalAction, setModalAction] = useState(null); // 'reschedule' | 'cancel' | null
  const [notification, setNotification] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState("2024-11-26");
  const [rescheduleTime, setRescheduleTime] = useState("15:00");

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const pipelineStages = [
    { id: "applied", label: "Applied", date: application.date },
    { id: "screening", label: "Screening", date: currentStageIndex >= 1 ? "Completed" : "Pending" },
    { id: "under_review", label: "Under Review", date: currentStageIndex >= 2 ? "Completed" : "Pending" },
    { id: "shortlisted", label: "Shortlisted", date: currentStageIndex >= 3 ? "Completed" : "Pending" },
    { id: "interview", label: "Interview", date: currentStageIndex >= 4 ? "In progress" : "Pending" },
    { id: "offer", label: "Offer", date: currentStageIndex >= 5 ? "In progress" : "Pending" },
    { id: "hired", label: "Hired", date: currentStageIndex >= 6 ? "Completed" : "Pending" },
  ];

  const matchedSkills = [
    "React.js",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "AWS",
    "TailwindCSS",
    "REST APIs",
    "GraphQL",
  ];

  const missingSkills = ["Redis (Optional)"];

  const scorecardCategories = [
    {
      name: "System Design",
      score: 4.5,
      max: 5.0,
      percentage: "90%",
      note: "Strong grasp of distributed state, event-driven pipelines, caching patterns, and database indexing.",
    },
    {
      name: "Coding",
      score: 5.0,
      max: 5.0,
      percentage: "100%",
      note: "Flawless execution in React concurrency, custom hook abstractions, and algorithmic data flow.",
    },
    {
      name: "Communication",
      score: 4.8,
      max: 5.0,
      percentage: "96%",
      note: "Articulate breakdown of architectural tradeoffs; listens carefully and explains technical choices clearly.",
    },
    {
      name: "Cultural Fit",
      score: 4.9,
      max: 5.0,
      percentage: "98%",
      note: "High ownership mindset, proactive team mentorship demeanor, aligns well with engineering values.",
    },
  ];

  const auditLogs = [
    {
      id: 1,
      title: "Round 2 Technical Interview scheduled for Nov 25",
      author: "Sneha Verma (HR)",
      timestamp: "Nov 22, 2024, 11:30 AM",
      description:
        "Google Meet calendar invite dispatched to candidate and panel evaluators.",
      iconColor: "bg-blue-100 text-blue-600",
    },
    {
      id: 2,
      title: "Screening cleared & moved to Technical Interview",
      author: "Amit Patel (Tech Lead)",
      timestamp: "Nov 21, 2024, 04:15 PM",
      description:
        "Round 1 technical scorecard finalized with 4.8/5.0 overall composite score.",
      iconColor: "bg-emerald-100 text-emerald-600",
    },
    {
      id: 3,
      title: "Initial screening completed with 4.8/5.0 rating",
      author: "Amit Patel (Tech Lead)",
      timestamp: "Nov 20, 2024, 02:00 PM",
      description:
        "45-minute live technical session evaluated across concurrency, Node APIs, and architecture.",
      iconColor: "bg-indigo-100 text-indigo-600",
    },
    {
      id: 4,
      title: "ATS parsing verified with 96% match score, moved to Shortlisted",
      author: "Softkingo ATS Automation",
      timestamp: "Nov 19, 2024, 10:15 AM",
      description:
        "Automated skill matching verified 8 out of 9 competency criteria from resume.",
      iconColor: "bg-emerald-100 text-emerald-600",
    },
    {
      id: 5,
      title: `Application submitted for ${application.role}`,
      author: `${candidateName} (Candidate)`,
      timestamp: "Nov 18, 2024, 09:30 AM",
      description:
        "Direct submission received with resume file and initial screening questionnaire.",
      iconColor: "bg-slate-100 text-slate-600",
    },
  ];

  const handleStageClick = (index) => {
    setCurrentStageIndex(index);
    showToast(`Pipeline stage updated to: ${pipelineStages[index].label}`);
  };

  const handleRescheduleSubmit = (e) => {
    e.preventDefault();
    setInterviewStatus("Rescheduled");
    setModalAction(null);
    showToast(
      `Interview rescheduled to ${rescheduleDate} at ${rescheduleTime} IST.`,
    );
  };

  const handleCancelInterview = () => {
    setInterviewStatus("Cancelled");
    setModalAction(null);
    showToast("Interview cancelled. Candidate and panelists notified.");
  };

  return (
    <div className="p-8 space-y-6">
      <Link
        to="/applications"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Applications
      </Link>
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 text-xs animate-in fade-in slide-in-from-top-2 duration-300">
          <svg
            className="w-4 h-4 text-emerald-400 shrink-0"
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
          <span className="font-medium">{notification}</span>
          <button
            onClick={() => setNotification(null)}
            className="ml-2 text-slate-400 hover:text-white"
          >
            ×
          </button>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link
          to="/applications"
          className="hover:text-blue-600 font-medium transition"
        >
          Applications
        </Link>
        <span className="text-slate-400">/</span>
        <span className="text-slate-600 font-medium">{candidateName}</span>
        <span className="text-slate-400">/</span>
        <span className="text-blue-600 font-semibold">Application Details</span>
      </nav>

      {/* Header Area Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Candidate Profile Summary */}
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-700 font-bold text-xl flex items-center justify-center shrink-0 shadow-inner">
              {candidateInitials}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {candidateName}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  {application.status}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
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
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  96% Fit
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">
                  {application.role}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600 font-medium flex items-center gap-1">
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
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  {application.company}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 pt-1">
                {application.email && <span>{application.email}</span>}
                <span className="flex items-center gap-1 text-slate-500">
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
                  Applied: {application.date}
                </span>
                <span className="flex items-center gap-1 text-slate-500">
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
                  Bengaluru, India
                </span>
                <span className="flex items-center gap-1 text-slate-500">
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  ananya.roy@example.com
                </span>
              </div>
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowResumeModal(true)}
              className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition"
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
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* 7-Stage Pipeline Progress Track (horizontal) */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recruitment Pipeline Progress Track
            </h2>
            <p className="text-xs text-slate-500">
              Interactive 7-stage workflow from application submission to hire
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              Current Phase:
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/50">
              {pipelineStages[currentStageIndex]?.label} (Stage{" "}
              {currentStageIndex + 1} of 7)
            </span>
          </div>
        </div>

        {/* Horizontal Track with connected dots and connecting lines */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[720px] flex items-center justify-between relative px-4">
            {pipelineStages.map((stage, index) => {
              const isCompleted = index < currentStageIndex;
              const isActive = index === currentStageIndex;
              const isUpcoming = index > currentStageIndex;

              return (
                <React.Fragment key={stage.id}>
                  {/* Stage Node */}
                  <div
                    onClick={() => handleStageClick(index)}
                    className="flex flex-col items-center group cursor-pointer relative z-10"
                    title={`Click to set stage to ${stage.label}`}
                  >
                    {/* Circle / Dot */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isCompleted
                          ? "bg-emerald-500 text-white shadow-sm ring-4 ring-emerald-50 group-hover:ring-emerald-100"
                          : isActive
                            ? "bg-blue-600 text-white shadow-md ring-4 ring-blue-100 scale-105 group-hover:ring-blue-200"
                            : "bg-white border-2 border-slate-200 text-slate-400 group-hover:border-slate-300 group-hover:text-slate-600"
                      }`}
                    >
                      {isCompleted ? (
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
                      ) : isActive ? (
                        <span className="w-3.5 h-3.5 rounded-full bg-white ring-2 ring-blue-300" />
                      ) : (
                        <span className="text-xs font-semibold">
                          {index + 1}
                        </span>
                      )}
                    </div>

                    {/* Stage Label & Date */}
                    <div className="text-center mt-2.5">
                      <p
                        className={`text-xs font-semibold transition ${
                          isActive
                            ? "text-blue-600"
                            : isCompleted
                              ? "text-slate-800"
                              : "text-slate-400 group-hover:text-slate-600"
                        }`}
                      >
                        {stage.label}
                        {isCompleted && " ✓"}
                      </p>
                      <p
                        className={`text-[10px] mt-0.5 ${
                          isActive
                            ? "text-blue-500 font-medium"
                            : isCompleted
                              ? "text-emerald-600 font-medium"
                              : "text-slate-400"
                        }`}
                      >
                        {stage.date}
                      </p>
                    </div>
                  </div>

                  {/* Connecting Line Between Stages */}
                  {index < pipelineStages.length - 1 && (
                    <div className="flex-1 h-0.5 mx-2 relative -mt-6">
                      <div
                        className={`h-full transition-all duration-300 ${
                          index < currentStageIndex
                            ? "bg-emerald-500"
                            : index === currentStageIndex
                              ? "bg-slate-200"
                              : "bg-slate-200"
                        }`}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content: 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ===================== LEFT COLUMN (2 Cols) ===================== */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Requisition & Fit Alignment Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Requisition & Fit Alignment
                </h2>
                <p className="text-xs text-slate-500">
                  Direct benchmark comparison against job requisition criteria
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                High Alignment
              </span>
            </div>

            {/* Score Metric Ring + High-level Verdict */}
            <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-slate-50/70 border border-slate-100 mb-6">
              {/* Green Ring Meter for 96% */}
              <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-500"
                    strokeDasharray="96, 100"
                    strokeLinecap="round"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-lg font-bold text-slate-900 leading-none">
                    96%
                  </span>
                  <span className="text-[10px] font-medium text-emerald-600 mt-0.5">
                    Match
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-sm font-semibold text-slate-900">
                  Exceptional Requisition Fit Score
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Candidate surpasses core domain prerequisites, lands squarely
                  within target compensation bounds, satisfies Bengaluru hybrid
                  office mandate, and offers a rapid 15-day joining timeline.
                </p>
              </div>
            </div>

            {/* Detailed Alignment Rows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Experience */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-white hover:border-slate-200 transition">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">Experience</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <svg
                      className="w-3 h-3 text-emerald-600"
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
                    Meets Criteria
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs">
                  <div>
                    <span className="text-slate-500">Required: </span>
                    <span className="font-semibold text-slate-700">
                      4-7 Yrs
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500">Candidate: </span>
                    <span className="font-bold text-slate-900">5.2 Yrs ✓</span>
                  </div>
                </div>
              </div>

              {/* Salary Range */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-white hover:border-slate-200 transition">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">
                    Compensation
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <svg
                      className="w-3 h-3 text-emerald-600"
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
                    Within Budget
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs">
                  <div>
                    <span className="text-slate-500">Budget: </span>
                    <span className="font-semibold text-slate-700">
                      ₹18-26 LPA
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500">Expected: </span>
                    <span className="font-bold text-slate-900">₹22 LPA ✓</span>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-white hover:border-slate-200 transition">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">
                    Location & Work Mode
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <svg
                      className="w-3 h-3 text-emerald-600"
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
                    Exact Match
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs">
                  <div>
                    <span className="text-slate-500">Role: </span>
                    <span className="font-semibold text-slate-700">
                      Bengaluru (Hybrid)
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500">Preferred: </span>
                    <span className="font-bold text-slate-900">
                      Bengaluru ✓
                    </span>
                  </div>
                </div>
              </div>

              {/* Notice Period */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-white hover:border-slate-200 transition">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">
                    Notice Period
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <svg
                      className="w-3 h-3 text-emerald-600"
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
                    Fast Joiner
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs">
                  <div>
                    <span className="text-slate-500">Standard: </span>
                    <span className="font-semibold text-slate-700">
                      ≤ 30 Days
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500">Candidate: </span>
                    <span className="font-bold text-slate-900">
                      15 Days (Acceptable) ✓
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. ATS Skill Verification & Keyword Analysis Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  ATS Skill Verification & Keyword Analysis
                </h2>
                <p className="text-xs text-slate-500">
                  Automated resume parser matching candidate keywords to job
                  description
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Overall Match:</span>
                <span className="text-sm font-bold text-emerald-600">96%</span>
              </div>
            </div>

            {/* Progress Bar showing 96% */}
            <div className="space-y-1.5 mb-5">
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: "96%" }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>8 of 9 required & preferred competencies verified</span>
                <span className="font-semibold text-emerald-700">
                  96% ATS Compatibility
                </span>
              </div>
            </div>

            {/* Skills Matched */}
            <div className="space-y-2.5 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Skills Matched ({matchedSkills.length})
                </span>
                <span className="text-[11px] text-emerald-600 font-medium">
                  All Core Skills Verified
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-emerald-600"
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
                    {skill} ✓
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Missing Keywords (1)
                </span>
                <span className="text-[11px] text-amber-600 font-medium">
                  Non-blocking / Nice-to-have
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-amber-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Screening Q&A Responses Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Screening Q&A Responses
                </h2>
                <p className="text-xs text-slate-500">
                  Application questionnaire filled during online application
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                2 Questions Answered
              </span>
            </div>

            <div className="space-y-4">
              {/* Q1 */}
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900">
                      Do you have production experience with React concurrent
                      mode?
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                    <svg
                      className="w-3 h-3 text-emerald-600"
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
                    Verified
                  </span>
                </div>
                <div className="pl-7">
                  <p className="text-xs font-bold text-blue-700 bg-blue-50/80 px-3 py-1.5 rounded-lg inline-block border border-blue-100">
                    &ldquo;Yes, 2+ years&rdquo;
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Candidate elaborated: &ldquo;Led migration of ThoughtWorks
                    internal design system to React 18 concurrent features
                    including useTransition, startTransition, and Suspense for
                    asynchronous data fetching without blocking UI
                    interactivity.&rdquo;
                  </p>
                </div>
              </div>

              {/* Q2 */}
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900">
                      Are you open to 3 days hybrid from Bengaluru?
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                    <svg
                      className="w-3 h-3 text-emerald-600"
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
                    Aligned
                  </span>
                </div>
                <div className="pl-7">
                  <p className="text-xs font-bold text-blue-700 bg-blue-50/80 px-3 py-1.5 rounded-lg inline-block border border-blue-100">
                    &ldquo;Yes, preferred&rdquo;
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Candidate notes: Currently located in Bellandur, Bengaluru;
                    very comfortable with Innovate Labs HSR Layout campus for
                    in-person collaboration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Work Experience & Credentials Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Work Experience & Credentials
                </h2>
                <p className="text-xs text-slate-500">
                  Total Experience: 5.2 Years • Tier-1 Institution Background
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                Verified Background
              </span>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-200 before:z-0">
              {/* Role 1 (Current) */}
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white">
                  TW
                </div>
                <div className="flex-1 bg-slate-50/70 border border-slate-100 rounded-xl p-4 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      Senior SDE-I @ ThoughtWorks
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                      Current • 3.5 years
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    Jun 2021 – Present • Bengaluru, India • Full-time
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    Spearheaded engineering for next-generation digital banking
                    web applications using React 18, Node.js microservices,
                    PostgreSQL, and AWS ECS. Mentored 4 engineers and improved
                    frontend lighthouse score from 68 to 94.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      "React.js",
                      "Node.js",
                      "TypeScript",
                      "AWS ECS",
                      "PostgreSQL",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Role 2 (Previous) */}
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white">
                  FK
                </div>
                <div className="flex-1 bg-slate-50/70 border border-slate-100 rounded-xl p-4 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      Full Stack Developer @ Flipkart
                    </h3>
                    <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      1.7 years
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    Nov 2019 – May 2021 • Bengaluru, India • Full-time
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    Developed merchant inventory tracking dashboards and GraphQL
                    gateway services processing 10M+ daily events. Integrated
                    automated CI/CD deployment pipelines on Docker.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      "React",
                      "GraphQL",
                      "REST APIs",
                      "Docker",
                      "TailwindCSS",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white">
                  IIT
                </div>
                <div className="flex-1 bg-slate-50/70 border border-slate-100 rounded-xl p-4 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      B.Tech CSE, IIT Kharagpur (2019)
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      Graduated 2019
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    Bachelor of Technology in Computer Science & Engineering •
                    Indian Institute of Technology, Kharagpur
                  </p>
                  <p className="text-xs text-slate-600">
                    CGPA: 8.9 / 10.0 • First Class with Distinction • Secretary,
                    Technology Web Guild
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Technical Interview Scorecard Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Technical Interview Scorecard
                </h2>
                <p className="text-xs text-slate-500">
                  Round 1 Evaluation Conducted by Amit Patel (Tech Lead)
                </p>
              </div>
              <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-xl">
                <span className="text-xs text-blue-700 font-medium">
                  Overall Composite:
                </span>
                <span className="text-base font-bold text-blue-700">
                  4.8 / 5.0
                </span>
              </div>
            </div>

            {/* Scorecard Categories Grid */}
            <div className="space-y-4">
              {scorecardCategories.map((cat) => (
                <div
                  key={cat.name}
                  className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{cat.name}</span>
                    <span className="font-bold text-blue-600">
                      {cat.score.toFixed(1)} / {cat.max.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: cat.percentage }}
                    />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    &ldquo;{cat.note}&rdquo;
                  </p>
                </div>
              ))}
            </div>

            {/* Evaluator Verdict Note */}
            <div className="mt-5 p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/60 flex items-start gap-3">
              <svg
                className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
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
              <div>
                <p className="text-xs font-bold text-emerald-900">
                  Panel Endorsement: Strong Hire Recommendation
                </p>
                <p className="text-xs text-emerald-800 mt-0.5 leading-relaxed">
                  Candidate exhibited top-tier frontend engineering depth and
                  thoughtful backend schema design. Cleared for Round 2
                  Technical Panel with focus on real-world system resilience.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== RIGHT COLUMN (1 Col) ===================== */}
        <div className="lg:col-span-1 space-y-6">
          {/* 1. Resume Viewer Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Resume Viewer
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                PDF Verified
              </span>
            </div>

            {/* Document Card Preview */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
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
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs font-bold text-slate-900 truncate"
                    title={resumeFileName}
                  >
                    {resumeFileName}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    1.8 MB • Uploaded Nov 18, 2024
                  </p>
                </div>
              </div>

              {/* Mock Resume Miniature Layout */}
              <div className="border border-slate-200 bg-white rounded-lg p-3 space-y-2 text-[10px] text-slate-500 shadow-xs">
                <div className="border-b border-slate-100 pb-1.5 flex justify-between items-center">
                  <span className="font-bold text-slate-800">ANANYA ROY</span>
                  <span className="text-blue-600 font-medium">
                    IIT Kharagpur &apos;19
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 bg-slate-200 rounded-full w-3/4" />
                  <div className="h-1.5 bg-slate-100 rounded-full w-full" />
                  <div className="h-1.5 bg-slate-100 rounded-full w-5/6" />
                </div>
                <div className="pt-1 flex gap-1 text-[9px] text-slate-400">
                  <span>React.js</span> • <span>Node.js</span> •{" "}
                  <span>Postgres</span> • <span>AWS</span>
                </div>
              </div>

              {/* Action Buttons: View and Download */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setShowResumeModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-2xs transition"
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
                  <span>View</span>
                </button>

                <button
                  onClick={() =>
                    showToast(
                      `Resume file download initiated: ${resumeFileName}`,
                    )
                  }
                  className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-2xs transition"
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
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Scheduled Interview Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Scheduled Interview
              </h2>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  interviewStatus === "Scheduled"
                    ? "bg-blue-50 text-blue-700 border border-blue-200/50"
                    : interviewStatus === "Rescheduled"
                      ? "bg-amber-50 text-amber-700 border border-amber-200/50"
                      : "bg-red-50 text-red-700 border border-red-200/50"
                }`}
              >
                {interviewStatus}
              </span>
            </div>

            <div className="space-y-4">
              {/* Round Details */}
              <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900">
                    Round 2: Technical Panel
                  </h3>
                  <span className="text-[10px] font-semibold text-blue-700 bg-white border border-blue-200 px-2 py-0.5 rounded">
                    60 Mins
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-slate-400 shrink-0"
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
                    <span className="font-semibold text-slate-800">
                      Nov 25, 2024, 2:00 PM IST
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-emerald-500 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="font-medium text-slate-700">Mode: </span>
                    <span className="font-semibold text-blue-600 hover:underline cursor-pointer">
                      Google Meet
                    </span>
                  </div>
                </div>
              </div>

              {/* Panelists */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block">
                  Panelists (2)
                </span>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center shrink-0">
                      SV
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        Sneha Verma
                      </p>
                      <p className="text-[11px] text-slate-500">
                        HR Talent Partner
                      </p>
                    </div>
                    <span className="text-[10px] font-medium text-slate-400">
                      Co-Host
                    </span>
                  </div>

                  <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                      AP
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        Amit Patel
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Tech Lead & Staff Architect
                      </p>
                    </div>
                    <span className="text-[10px] font-medium text-slate-400">
                      Lead Tech
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Reschedule & Cancel */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setModalAction("reschedule")}
                  className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-2xs"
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
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Reschedule</span>
                </button>

                <button
                  onClick={() => setModalAction("cancel")}
                  className="bg-white border border-red-200 hover:bg-red-50 text-red-600 text-xs font-semibold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <svg
                    className="w-3.5 h-3.5 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Cancel</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. Audit Trail Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Audit Trail</h2>
              <span className="text-[11px] font-semibold text-slate-400">
                5 Entries
              </span>
            </div>

            {/* Timeline list */}
            <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-slate-100">
              {auditLogs.map((log) => (
                <div key={log.id} className="relative flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ring-4 ring-white ${log.iconColor}`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current" />
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <p className="text-xs font-bold text-slate-900 leading-snug">
                      {log.title}
                    </p>
                    <p className="text-[11px] text-slate-500">{log.author}</p>
                    <p className="text-[10px] text-slate-400">
                      {log.timestamp}
                    </p>
                    <p className="text-[11px] text-slate-600 pt-0.5 leading-relaxed">
                      {log.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===================== MODALS & OVERLAYS ===================== */}

      {/* 1. Resume Viewer Modal */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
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
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {resumeFileName}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    1.8 MB • PDF Document Preview
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowResumeModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 flex items-center justify-center transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Content Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 bg-slate-50/30">
              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 shadow-xs">
                <div className="border-b border-slate-200 pb-4 text-center space-y-1">
                  <h2 className="text-xl font-bold text-slate-900">
                    ANANYA ROY
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    Bengaluru, India • ananya.roy@example.com • +91 98765 43210
                  </p>
                  <p className="text-xs text-blue-600 font-medium">
                    github.com/ananya-roy • linkedin.com/in/ananya-roy-eng
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1 text-blue-700">
                    Professional Summary
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Full Stack Engineer with 5.2 years of production experience
                    architecting scalable React & Node.js web applications.
                    Proven track record at ThoughtWorks and Flipkart delivering
                    high-performance UI workflows, GraphQL gateways, and
                    fault-tolerant cloud microservices.
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 text-blue-700">
                    Core Technical Competencies
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Frontend:</strong> React 18, React Concurrent Mode,
                    TypeScript, Redux Toolkit, TailwindCSS, Next.js,
                    Micro-frontends.
                    <br />
                    <strong>Backend & DB:</strong> Node.js, Express, GraphQL,
                    REST APIs, PostgreSQL, Redis.
                    <br />
                    <strong>DevOps & Cloud:</strong> AWS (ECS, S3, RDS), Docker,
                    CI/CD GitHub Actions, Jest, Vitest.
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 text-blue-700">
                    Work Experience
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between font-bold text-slate-800">
                        <span>Senior SDE-I — ThoughtWorks</span>
                        <span>2021 – Present</span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Bengaluru, India
                      </p>
                      <ul className="list-disc pl-4 text-xs text-slate-600 mt-1 space-y-1">
                        <li>
                          Architected enterprise banking portals utilizing React
                          18 concurrent features.
                        </li>
                        <li>
                          Reduced bundle payload size by 38% through route
                          chunking and code splitting.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-slate-800">
                        <span>Full Stack Developer — Flipkart</span>
                        <span>2019 – 2021</span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Bengaluru, India
                      </p>
                      <ul className="list-disc pl-4 text-xs text-slate-600 mt-1 space-y-1">
                        <li>
                          Maintained seller onboarding microservices processing
                          high QPS workloads.
                        </li>
                        <li>
                          Designed PostgreSQL query indexing and data
                          normalization pipelines.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1 text-blue-700">
                    Education
                  </h4>
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>B.Tech in Computer Science & Engineering</span>
                    <span>2015 – 2019</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Indian Institute of Technology, Kharagpur (CGPA: 8.9 / 10.0)
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-slate-50/50">
              <button
                onClick={() => {
                  showToast(`Downloaded ${resumeFileName}`);
                  setShowResumeModal(false);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-2xs transition"
              >
                Download PDF
              </button>
              <button
                onClick={() => setShowResumeModal(false)}
                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Reschedule Interview Modal */}
      {modalAction === "reschedule" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                Reschedule Interview
              </h3>
              <button
                onClick={() => setModalAction(null)}
                className="text-slate-400 hover:text-slate-600 text-sm"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Select a new date and time for the interview with candidate{" "}
              {candidateName}.
            </p>

            <form onSubmit={handleRescheduleSubmit} className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Interview Date
                </label>
                <input
                  type="date"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Interview Time (IST)
                </label>
                <input
                  type="time"
                  value={rescheduleTime}
                  onChange={(e) => setRescheduleTime(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Meeting Mode
                </label>
                <input
                  type="text"
                  readOnly
                  value="Google Meet (Auto calendar link generated)"
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalAction(null)}
                  className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-2xs transition"
                >
                  Confirm Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Cancel Interview Modal */}
      {modalAction === "cancel" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-100 shadow-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-slate-900">
                Cancel Interview?
              </h3>
              <p className="text-xs text-slate-500">
                Are you sure you want to cancel the scheduled interview for{" "}
                {candidateName}? Notification emails will be sent to the
                candidate and interview panel.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalAction(null)}
                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition flex-1"
              >
                Keep Interview
              </button>
              <button
                type="button"
                onClick={handleCancelInterview}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-2xs transition flex-1"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
