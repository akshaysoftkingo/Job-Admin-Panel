import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const getEmployerProfile = (id, fallbackProfile) => {
  const demoEmployers = [
    {
      id: 1,
      name: "Zentra Systems",
      gstin: "29AABCZ1234F1Z8",
      industry: "IT & Software",
      location: "Bengaluru",
    },
    {
      id: 2,
      name: "Bharat Retail Co.",
      gstin: "27AABCB9876Q1Z3",
      industry: "Retail & E-commerce",
      location: "Mumbai",
    },
    {
      id: 3,
      name: "Orbit Logistics",
      gstin: "07AAFCO4421P1Z9",
      industry: "Supply Chain",
      location: "Delhi NCR",
    },
    {
      id: 4,
      name: "Lotus Health",
      gstin: "36AABCL5512M1Z0",
      industry: "Healthcare & Pharma",
      location: "Hyderabad",
    },
    {
      id: 5,
      name: "Pixel Forge",
      gstin: "27AABCP7731K1ZW",
      industry: "Gaming & Tech",
      location: "Pune",
    },
    {
      id: 6,
      name: "QuickFin Capital",
      gstin: "27AABCQ6619L1Z2",
      industry: "Fintech & Banking",
      location: "Mumbai",
    },
  ];
  const defaultProfile = id
    ? demoEmployers.find((employer) => String(employer.id) === String(id)) ||
      fallbackProfile ||
      {}
    : {
        name: "Tech Mahindra Ltd",
        industry: "IT Services & Consulting",
        location: "Pune, Maharashtra",
        regName: "Tech Mahindra Limited",
        cin: "L64200MH2006PLC163331",
        founded: "1986",
        workforce: "150,000+ employees",
        revenue: "₹52,000 Cr (FY 2024)",
        website: "https://www.techmahindra.com",
      };
  try {
    const employers = JSON.parse(
      window.localStorage.getItem("softkingo-employers") || "[]",
    );
    const savedEmployer = Array.isArray(employers)
      ? employers.find((employer) => String(employer.id) === String(id))
      : null;
    const overrides = JSON.parse(
      window.localStorage.getItem("softkingo-employer-detail-overrides") ||
        "{}",
    );
    const savedFields = savedEmployer
      ? {
          ...savedEmployer,
          regName:
            savedEmployer.regName ||
            savedEmployer.legalName ||
            savedEmployer.name,
          cin: savedEmployer.cin || "Not provided",
          founded:
            savedEmployer.founded ||
            savedEmployer.foundedYear ||
            "Not provided",
          workforce:
            savedEmployer.workforce ||
            savedEmployer.companySize ||
            "Not provided",
          revenue: savedEmployer.revenue || "Not provided",
          website: savedEmployer.website || "",
        }
      : {};
    return {
      ...defaultProfile,
      ...savedFields,
      ...(id ? overrides[id] || {} : {}),
    };
  } catch {
    return defaultProfile;
  }
};

const getSavedEmployerProfile = (defaultProfile) => {
  const id = window.location.pathname.split("/").filter(Boolean).pop();
  return getEmployerProfile(id === "detail" ? undefined : id, defaultProfile);
};

export default function EmployerDetailsPage() {
  const { id } = useParams();
  // Interactive state
  const [isSuspended, setIsSuspended] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Editable employer information state
  const [employerData, setEmployerData] = useState(() =>
    getSavedEmployerProfile({
      name: "Tech Mahindra Ltd",
      industry: "IT Services & Consulting",
      location: "Pune, Maharashtra",
      regName: "Tech Mahindra Limited",
      cin: "L64200MH2006PLC163331",
      founded: "1986",
      workforce: "150,000+ employees",
      revenue: "₹52,000 Cr (FY 2024)",
      website: "https://www.techmahindra.com",
    }),
  );

  const [editFormData, setEditFormData] = useState({ ...employerData });

  useEffect(() => {
    const profile = getEmployerProfile(id, employerData);
    setEmployerData(profile);
    setEditFormData({ ...profile });
  }, [id]);

  // Admin Internal Notes state (2 sample notes with timestamps + interactive submission)
  const [notes, setNotes] = useState([
    {
      id: 1,
      author: "SuperAdmin (Pooja Sharma)",
      date: "Nov 14, 2026, 03:30 PM",
      content:
        "Enterprise SLA renewed for FY 2026-27 with unlimited job slots add-on. Key point of contact is Rajeshwari Nair for tech recruitment escalations.",
      tag: "Contract",
    },
    {
      id: 2,
      author: "Compliance Team (Rahul Mehta)",
      date: "Oct 02, 2026, 11:15 AM",
      content:
        "KYC documentation re-verified against MCA portal. All compliance filings, GST returns, and corporate PAN verifications are fully up to date.",
      tag: "KYC & Audit",
    },
  ]);
  const [newNoteText, setNewNoteText] = useState("");

  // 4 Sample Active Job Openings
  const [jobSearch, setJobSearch] = useState("");
  const [jobsList] = useState([
    {
      id: 1,
      position: "Senior React Developer",
      department: "Frontend Engineering",
      location: "Pune, Maharashtra (Hybrid)",
      type: "Full-time",
      applications: 142,
      status: "Live",
    },
    {
      id: 2,
      position: "DevOps Engineer",
      department: "Cloud & Infrastructure",
      location: "Pune, Maharashtra (On-site)",
      type: "Full-time",
      applications: 98,
      status: "Live",
    },
    {
      id: 3,
      position: "Data Analyst",
      department: "Enterprise BI & Analytics",
      location: "Pune, Maharashtra (Hybrid)",
      type: "Full-time",
      applications: 64,
      status: "Live",
    },
    {
      id: 4,
      position: "UI/UX Designer",
      department: "Product Experience",
      location: "Remote (India)",
      type: "Full-time",
      applications: 86,
      status: "Pending",
    },
  ]);

  // 4 Recent Applications Stream
  const [recentApplications] = useState([
    {
      id: 1,
      candidate: "Rohan Varma",
      avatar: "RV",
      avatarBg: "bg-blue-100 text-blue-700",
      role: "Senior React Developer",
      date: "Today, 11:45 AM",
      status: "Interview",
      statusClass: "bg-blue-50 text-blue-700 border-blue-200/60",
    },
    {
      id: 2,
      candidate: "Priyanshi Sharma",
      avatar: "PS",
      avatarBg: "bg-emerald-100 text-emerald-700",
      role: "DevOps Engineer",
      date: "Today, 09:20 AM",
      status: "Shortlisted",
      statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    },
    {
      id: 3,
      candidate: "Amit Patel",
      avatar: "AP",
      avatarBg: "bg-amber-100 text-amber-800",
      role: "Data Analyst",
      date: "Yesterday, 04:15 PM",
      status: "Under Review",
      statusClass: "bg-amber-50 text-amber-800 border-amber-200/60",
    },
    {
      id: 4,
      candidate: "Sneha Kulkarni",
      avatar: "SK",
      avatarBg: "bg-purple-100 text-purple-700",
      role: "UI/UX Designer",
      date: "Yesterday, 02:30 PM",
      status: "Shortlisted",
      statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    },
  ]);

  // KYC & Verification Documents
  const kycDocuments = [
    {
      name: "GST Certificate",
      ref: "GSTIN: 27AAACT2727Q1ZW",
      verifiedDate: "Verified on Jan 12, 2026",
      status: "Uploaded, Verified",
      type: "PDF Document",
    },
    {
      name: "PAN Card",
      ref: "PAN: AAACT2727Q",
      verifiedDate: "Verified on Jan 12, 2026",
      status: "Uploaded, Verified",
      type: "PDF Document",
    },
    {
      name: "Certificate of Incorporation",
      ref: "CIN: L64200MH2006PLC163331",
      verifiedDate: "Verified on Jan 14, 2026",
      status: "Uploaded, Verified",
      type: "PDF Document",
    },
    {
      name: "MCA Records",
      ref: "Ministry of Corporate Affairs • Active RoC Pune",
      verifiedDate: "Real-time API Sync",
      status: "Auto-validated",
      type: "Automated Check",
    },
  ];

  // 3 Recruiter Team Members
  const recruiterTeam = [
    {
      id: 1,
      name: "Rajeshwari Nair",
      role: "Lead Tech Recruiter",
      email: "rajeshwari.n@techmahindra.com",
      avatar: "RN",
      avatarBg: "bg-indigo-100 text-indigo-700",
    },
    {
      id: 2,
      name: "Arun Deshmukh",
      role: "Senior Talent Acquisition Specialist",
      email: "arun.d@techmahindra.com",
      avatar: "AD",
      avatarBg: "bg-blue-100 text-blue-700",
    },
    {
      id: 3,
      name: "Neha Sen",
      role: "HR Operations & Campus Hiring",
      email: "neha.sen@techmahindra.com",
      avatar: "NS",
      avatarBg: "bg-rose-100 text-rose-700",
    },
  ];

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const noteItem = {
      id: Date.now(),
      author: "Admin (Current Session)",
      date: "Just now",
      content: newNoteText.trim(),
      tag: "General",
    };

    setNotes([noteItem, ...notes]);
    setNewNoteText("");
    triggerToast("Internal note saved successfully.");
  };

  const handleToggleSuspend = () => {
    setIsSuspended(!isSuspended);
    setShowSuspendModal(false);
    triggerToast(
      isSuspended
        ? `${employerData.name} account has been reactivated.`
        : `${employerData.name} account has been suspended.`,
    );
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const updatedEmployer = { ...employerData, ...editFormData };
    setEmployerData(updatedEmployer);
    try {
      const employers = JSON.parse(
        window.localStorage.getItem("softkingo-employers") || "[]",
      );
      if (
        Array.isArray(employers) &&
        employers.some((employer) => String(employer.id) === String(id))
      ) {
        window.localStorage.setItem(
          "softkingo-employers",
          JSON.stringify(
            employers.map((employer) =>
              String(employer.id) === String(id)
                ? {
                    ...employer,
                    ...updatedEmployer,
                    legalName: updatedEmployer.regName,
                    companySize: updatedEmployer.workforce,
                    foundedYear: updatedEmployer.founded,
                  }
                : employer,
            ),
          ),
        );
      }
      const overrides = JSON.parse(
        window.localStorage.getItem("softkingo-employer-detail-overrides") ||
          "{}",
      );
      window.localStorage.setItem(
        "softkingo-employer-detail-overrides",
        JSON.stringify({ ...overrides, [id || "detail"]: updatedEmployer }),
      );
    } catch {
      // Keep the update visible for this session if browser storage is unavailable.
    }
    setShowEditModal(false);
    triggerToast("Employer details updated successfully.");
  };

  const openEditModal = () => {
    setEditFormData({ ...employerData });
    setShowEditModal(true);
  };

  const filteredJobs = jobsList.filter(
    (job) =>
      job.position.toLowerCase().includes(jobSearch.toLowerCase()) ||
      job.department.toLowerCase().includes(jobSearch.toLowerCase()) ||
      job.location.toLowerCase().includes(jobSearch.toLowerCase()),
  );

  return (
    <div className="p-8 space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-emerald-400"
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
          <span>{toastMessage}</span>
        </div>
      )}

      <Link
        to="/employers"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Employers
      </Link>

      {/* HEADER AREA */}
      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link
            to="/employers"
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
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            Employers
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-700 font-medium">
            {employerData.name}
          </span>
          <span className="text-slate-300">/</span>
          <span className="text-blue-600 font-semibold">Details</span>
        </nav>

        {/* Company Header Card */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-4">
              {/* Company Logo Monogram */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-red-500/10 shrink-0 ring-4 ring-red-50">
                TM
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {employerData.name}
                  </h1>

                  {/* Verified Enterprise Badge */}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/70">
                    <svg
                      className="w-3.5 h-3.5 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified Enterprise
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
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
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2H-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    {employerData.industry}
                  </span>
                  <span className="flex items-center gap-1.5">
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
                    {employerData.location}
                  </span>
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {isSuspended ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                      Suspended
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      Active / Verified
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/70">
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
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                    Enterprise Tier
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 TOP STAT CARDS (GRID) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Stat 1: Active Job Postings */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 hover:border-slate-200 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Active Job Postings
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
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
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2H-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              48
            </span>
            <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5">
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
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              +6 this month
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Published across 4 technical domains
          </p>
        </div>

        {/* Stat 2: Total Applications */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 hover:border-slate-200 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Total Applications
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              3,840
            </span>
            <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5">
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
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              18.4%
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            89% pre-qualified candidate matches
          </p>
        </div>

        {/* Stat 3: Avg. Time to Hire */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 hover:border-slate-200 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Avg. Time to Hire
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              22 Days
            </span>
            <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5">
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
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
              -12d vs avg
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Industry standard benchmark is 34 days
          </p>
        </div>

        {/* Stat 4: Recruiter Team Size */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 hover:border-slate-200 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Recruiter Team Size
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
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
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              12 Members
            </span>
            <span className="text-xs font-medium text-slate-500">Active</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            3 primary leads managing recruitment
          </p>
        </div>
      </div>

      {/* MAIN CONTENT (2-COLUMN LAYOUT) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Company Overview Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Company Overview
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Corporate registry profile and organizational background
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-50 text-slate-600 border border-slate-200/60">
                Public Enterprise
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">
                  Registered Name
                </span>
                <span className="text-sm font-semibold text-slate-900 mt-1 block">
                  {employerData.regName}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">
                  CIN
                </span>
                <span className="text-sm font-semibold text-slate-900 mt-1 block font-mono">
                  {employerData.cin}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">
                  Founded
                </span>
                <span className="text-sm font-semibold text-slate-900 mt-1 block">
                  {employerData.founded}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">
                  Global Workforce
                </span>
                <span className="text-sm font-semibold text-slate-900 mt-1 block">
                  {employerData.workforce}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">
                  Revenue
                </span>
                <span className="text-sm font-semibold text-slate-900 mt-1 block">
                  {employerData.revenue}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">
                  Website
                </span>
                <a
                  href={employerData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline mt-1 flex items-center gap-1.5"
                >
                  <span className="truncate">{employerData.website}</span>
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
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
                </a>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100">
              <p className="text-xs text-slate-600 leading-relaxed">
                {employerData.description ||
                  `Company profile and organizational information for ${employerData.name}.`}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {[
                  "IT Consulting",
                  "Digital Transformation",
                  "Enterprise Cloud",
                  "AI & Automation",
                  "Telecom Solutions",
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Active Job Openings Table Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">
                    Active Job Openings
                  </h2>
                  <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                    {filteredJobs.length} Featured
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Currently published and pending listings for{" "}
                  {employerData.name}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                    placeholder="Search openings..."
                    className="w-44 sm:w-56 pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <Link
                  to="/jobs"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-50 transition shrink-0"
                >
                  View All (48) →
                </Link>
              </div>
            </div>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    <th className="pb-3 pr-4 font-semibold">Position</th>
                    <th className="pb-3 px-4 font-semibold">Department</th>
                    <th className="pb-3 px-4 font-semibold">Location</th>
                    <th className="pb-3 px-4 font-semibold text-right">
                      Applications
                    </th>
                    <th className="pb-3 pl-4 font-semibold text-center">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredJobs.map((job) => (
                    <tr
                      key={job.id}
                      className="hover:bg-slate-50/70 transition"
                    >
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-slate-900 text-sm hover:text-blue-600 cursor-pointer">
                          {job.position}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>{job.type}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-medium">
                        {job.department}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <svg
                            className="w-3.5 h-3.5 text-slate-400 shrink-0"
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
                          </svg>
                          <span className="truncate max-w-[140px]">
                            {job.location}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="font-bold text-slate-900">
                          {job.applications}
                        </span>
                        <span className="text-slate-400 ml-1">candidates</span>
                      </td>
                      <td className="py-3.5 pl-4 text-center">
                        {job.status === "Live" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                            Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Recent Applications Stream Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Applications Stream
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Latest candidate submissions for {employerData.name} positions
                </p>
              </div>
              <Link
                to="/applications"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                View Pipeline →
              </Link>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl ${app.avatarBg} flex items-center justify-center font-bold text-xs shrink-0`}
                    >
                      {app.avatar}
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-slate-900 block">
                        {app.candidate}
                      </span>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Applied for{" "}
                        <span className="font-medium text-slate-700">
                          {app.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-right">
                    <span className="text-xs text-slate-400 hidden sm:block">
                      {app.date}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${app.statusClass}`}
                    >
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. KYC & Verification Documents Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  KYC & Verification Documents
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Statutory legal documentation and government registry
                  validation
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <svg
                  className="w-3.5 h-3.5 text-emerald-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Verified
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-5">
              {kycDocuments.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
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
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-slate-900">
                          {doc.name}
                        </span>
                        <span
                          className="text-emerald-600 font-semibold text-xs"
                          title="Verified"
                        >
                          ✓
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                        {doc.ref}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 text-[11px]">
                        <span className="text-emerald-600 font-medium">
                          {doc.status} ✓
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-400">
                          {doc.verifiedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerToast(`Viewing ${doc.name}...`)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition"
                    title="View Document"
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
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          {/* 1. Commercial SLA & Contract Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Commercial SLA & Contract
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Enterprise corporate agreement terms
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 tracking-wider uppercase">
                Active
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {/* Subscription Tier */}
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400">Subscription</span>
                <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
                  Enterprise Unlimited
                </span>
              </div>

              {/* Billing */}
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400">Billing</span>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-900">
                    ₹12,50,000/year
                  </span>
                  <span className="text-xs text-slate-400 block">
                    Annual Contract
                  </span>
                </div>
              </div>

              {/* Active Job Posting Quota */}
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400">
                  Active Job Posting Quota
                </span>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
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
                  Unlimited
                </span>
              </div>

              {/* Resume Downloads */}
              <div className="py-2 border-b border-slate-50">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-400">
                    Resume Downloads
                  </span>
                  <span className="text-xs font-semibold text-slate-900">
                    10,000/month
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: "34.2%" }}
                  />
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  3,420 used of 10,000 downloads quota
                </span>
              </div>

              {/* SLA Response */}
              <div className="flex items-center justify-between py-2">
                <span className="text-xs text-slate-400">SLA Response</span>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                  &lt; 4 hrs
                </span>
              </div>
            </div>

            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-800 block">
                  Renewal Cycle
                </span>
                <span className="text-slate-500 text-[11px]">
                  March 31, 2027 • Billed Annually
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  triggerToast("Downloading Master Services Agreement...")
                }
                className="text-blue-600 hover:text-blue-700 font-semibold text-xs flex items-center gap-1"
              >
                <span>View SLA</span>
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* 2. Recruiter Team Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recruiter Team
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Assigned recruiters & talent coordinators
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                3 Members
              </span>
            </div>

            <div className="space-y-3.5 mt-4">
              {recruiterTeam.map((recruiter) => (
                <div
                  key={recruiter.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl ${recruiter.avatarBg} flex items-center justify-center font-bold text-xs shrink-0`}
                    >
                      {recruiter.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold text-slate-900 truncate">
                        {recruiter.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 truncate">
                        {recruiter.role}
                      </p>
                      <a
                        href={`mailto:${recruiter.email}`}
                        className="text-[11px] text-blue-600 hover:text-blue-700 hover:underline truncate block mt-0.5"
                      >
                        {recruiter.email}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                triggerToast("Invite new recruiter modal triggered.")
              }
              className="w-full mt-4 py-2 border border-dashed border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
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
              <span>Add Recruiter</span>
            </button>
          </div>

          {/* 3. Admin Internal Notes Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Admin Internal Notes
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Confidential internal audit & ops log
                </p>
              </div>
              <span
                className="w-2 h-2 rounded-full bg-emerald-500"
                title="Notes Active"
              />
            </div>

            {/* Note Input Form */}
            <form onSubmit={handleAddNote} className="mt-4 space-y-2.5">
              <textarea
                rows={3}
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder={`Type an internal note regarding ${employerData.name}...`}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-slate-400 resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!newNoteText.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition"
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
                  <span>Add Note</span>
                </button>
              </div>
            </form>

            {/* Notes List with 2 sample notes and timestamps */}
            <div className="mt-4 space-y-3">
              {notes.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-800">
                      {item.author}
                    </span>
                    <span className="text-slate-400">{item.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SUSPEND MODAL */}
      {showSuspendModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {isSuspended
                    ? `Reactivate ${employerData.name}`
                    : `Suspend ${employerData.name}`}
                </h3>
                <p className="text-xs text-slate-500">
                  {isSuspended
                    ? "This will restore all active job postings and candidate access."
                    : "Suspending this account will immediately pause all 48 live job postings."}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-600 border border-slate-100">
              <span className="font-semibold text-slate-800">
                Action Impact:
              </span>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-500 text-[11px]">
                <li>
                  Recruiters will {isSuspended ? "regain" : "lose"} console
                  login permissions
                </li>
                <li>
                  Job seekers {isSuspended ? "can" : "cannot"} submit new
                  applications
                </li>
                <li>Existing application database records remain preserved</li>
              </ul>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowSuspendModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleToggleSuspend}
                className={`px-4 py-2 text-xs font-semibold text-white rounded-xl shadow-2xs transition ${
                  isSuspended
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {isSuspended ? "Confirm Reactivation" : "Confirm Suspension"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Edit Employer Information
              </h3>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-500 font-medium mb-1">
                  Company Display Name
                </label>
                <input
                  type="text"
                  value={editFormData.name}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, name: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 font-medium mb-1">
                    Industry
                  </label>
                  <input
                    type="text"
                    value={editFormData.industry}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        industry: e.target.value,
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-medium mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editFormData.location}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        location: e.target.value,
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 font-medium mb-1">
                  Website URL
                </label>
                <input
                  type="url"
                  value={editFormData.website}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      website: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-2xs transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
