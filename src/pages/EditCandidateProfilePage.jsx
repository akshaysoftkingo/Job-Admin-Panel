import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function EditCandidateProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  // Toast state
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const triggerToast = (msg = "Profile changes saved successfully!") => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  // Personal & Contact Details State
  const [fullName, setFullName] = useState("");
  const [expYears, setExpYears] = useState("");
  const [expMonths, setExpMonths] = useState("");
  const [headline, setHeadline] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [baseLocation, setBaseLocation] = useState("");
  const [preferredLocations, setPreferredLocations] = useState([]);
  const [newLocationInput, setNewLocationInput] = useState("");
  const [showAddLocation, setShowAddLocation] = useState(false);

  // Current Employment & Compensation Expectations State
  const [designation, setDesignation] = useState("");
  const [employer, setEmployer] = useState("");
  const [currentCTC, setCurrentCTC] = useState("");
  const [expectedCTCMin, setExpectedCTCMin] = useState("");
  const [expectedCTCMax, setExpectedCTCMax] = useState("");
  const [noticePeriod, setNoticePeriod] = useState("");
  const [negotiableNotice, setNegotiableNotice] = useState(true);

  // Professional Executive Summary State
  const [summary, setSummary] = useState("");
  const [isAIGenerated, setIsAIGenerated] = useState(true);

  // Load candidate data based on ID
  useEffect(() => {
    // Default candidates data (same as JobSeekersPage)
    const defaultCandidates = [
      {
        id: 1,
        name: 'Aarav Mehta',
        email: 'aarav.m@gmail.com',
        role: 'Senior React Developer',
        company: 'Infosys Ltd.',
        location: 'Bengaluru',
        experience: '5.4 yrs',
      },
      {
        id: 2,
        name: 'Sneha Iyer',
        email: 'sneha.iyer@swiggy.in',
        role: 'Product Designer',
        company: 'Swiggy',
        location: 'Bengaluru',
        experience: '4.0 yrs',
      },
      {
        id: 3,
        name: 'Rohit Sharma',
        email: 'rohit.sharma@tcs.com',
        role: 'Technical Lead',
        company: 'Tata Consultancy Services',
        location: 'Mumbai',
        experience: '8.2 yrs',
      },
      {
        id: 4,
        name: 'Priya Nair',
        email: 'priya.nair@wipro.com',
        role: 'Cloud Architect',
        company: 'Wipro Technologies',
        location: 'Hyderabad',
        experience: '6.5 yrs',
      },
      {
        id: 5,
        name: 'Imran Qureshi',
        email: 'imran.q@flipkart.com',
        role: 'Full Stack Engineer',
        company: 'Flipkart',
        location: 'Delhi NCR',
        experience: '3.5 yrs',
      },
      {
        id: 6,
        name: 'Kavya Reddy',
        email: 'kavya.reddy@amazon.in',
        role: 'HR Business Partner',
        company: 'Amazon India',
        location: 'Hyderabad',
        experience: '7.0 yrs',
      },
      {
        id: 7,
        name: 'Vikram Singh',
        email: 'vikram.singh@jio.ril.com',
        role: 'Data Scientist',
        company: 'Reliance Jio',
        location: 'Mumbai',
        experience: '4.8 yrs',
      },
      {
        id: 8,
        name: 'Ananya Das',
        email: 'ananya.das@nykaa.com',
        role: 'Marketing Specialist',
        company: 'Nykaa',
        location: 'Pune',
        experience: '2.9 yrs',
      },
    ];

    try {
      const savedProfiles = JSON.parse(window.localStorage.getItem('softkingo-job-seeker-profiles') || '[]');
      const savedProfile = Array.isArray(savedProfiles)
        ? savedProfiles.find((profile) => String(profile.id) === String(id))
        : null;
      const defaultCandidate = defaultCandidates.find((candidate) => String(candidate.id) === String(id));
      const candidate = savedProfile || defaultCandidate;
      if (candidate) {
        const profile = { ...defaultCandidate, ...candidate };
        setFullName(profile.name || "");
        setEmail(profile.email || "");
        setHeadline(profile.role || "");
        setEmployer(profile.company || "");
        setBaseLocation(profile.location || "");
        setPreferredLocations(profile.preferredLocations || (profile.location ? [profile.location] : []));
        setPhone(profile.phone || "");
        setDesignation(profile.designation || profile.role || "");
        setCurrentCTC(profile.currentCTC || "");
        setExpectedCTCMin(profile.expectedCTCMin || "");
        setExpectedCTCMax(profile.expectedCTCMax || "");
        setNoticePeriod(profile.noticePeriod || "");
        setNegotiableNotice(profile.negotiableNotice ?? true);
        setSummary(profile.summary || "");
        if (profile.experiences) setExperiences(profile.experiences);
        if (profile.credentials) setCredentials(profile.credentials);
        if (profile.skills) setSkills(profile.skills);
        if (profile.adminStatus) setAdminStatus(profile.adminStatus);
        if (profile.shortlisted !== undefined) setShortlisted(profile.shortlisted);
        if (profile.internalRating !== undefined) setInternalRating(profile.internalRating);
        if (profile.internalNotes) setInternalNotes(profile.internalNotes);
        
        // Parse experience (e.g., "5.4 yrs" -> years: 5, months: 4)
        const expMatch = profile.experience?.match(/(\d+\.?\d*)\s*yrs/);
        if (expMatch) {
          const expValue = parseFloat(expMatch[1]);
          setExpYears(Math.floor(expValue).toString());
          setExpMonths(Math.round((expValue % 1) * 12).toString());
        }
      } else {
        // If no candidate found, use default Rajesh Sharma data
        setFullName("Rajesh Sharma");
        setExpYears("8");
        setExpMonths("4");
        setHeadline("Senior DevOps & Cloud Architect | AWS & Kubernetes Certified");
        setEmail("rajesh.sharma@cloudinfra.io");
        setPhone("+91 98765 45210");
        setBaseLocation("Hyderabad, Telangana");
        setPreferredLocations(["Hyderabad", "Bengaluru", "Pune"]);
        setDesignation("Senior Cloud Engineer");
        setEmployer("CloudMatrix Tech");
        setCurrentCTC("₹32,00,000 P.A.");
        setExpectedCTCMin("₹28,00,001");
        setExpectedCTCMax("₹50,00,000");
        setNoticePeriod("30 Days");
        setSummary("AWS and Kubernetes certified Senior DevOps & Cloud Architect with 8+ years of experience designing scalable multi-region cloud infrastructures, automated GitOps CI/CD pipelines, and high-availability Kubernetes platforms. Expert in Terraform, security hardening, and observability, with a proven record of cutting cloud spend while boosting uptime.");
      }
    } catch {
      // On error, use default data
      setFullName("Rajesh Sharma");
      setExpYears("8");
      setExpMonths("4");
      setHeadline("Senior DevOps & Cloud Architect | AWS & Kubernetes Certified");
      setEmail("rajesh.sharma@cloudinfra.io");
      setPhone("+91 98765 45210");
      setBaseLocation("Hyderabad, Telangana");
      setPreferredLocations(["Hyderabad", "Bengaluru", "Pune"]);
      setDesignation("Senior Cloud Engineer");
      setEmployer("CloudMatrix Tech");
      setCurrentCTC("₹32,00,000 P.A.");
      setExpectedCTCMin("₹28,00,001");
      setExpectedCTCMax("₹50,00,000");
      setNoticePeriod("30 Days");
      setSummary("AWS and Kubernetes certified Senior DevOps & Cloud Architect with 8+ years of experience designing scalable multi-region cloud infrastructures, automated GitOps CI/CD pipelines, and high-availability Kubernetes platforms. Expert in Terraform, security hardening, and observability, with a proven record of cutting cloud spend while boosting uptime.");
    }
  }, [id]);

  // Experience & Employment History State
  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: "Senior Cloud Engineer",
      company: "CloudMatrix Tech",
      location: "Hyderabad, India",
      dates: "Sep 2021 – Present · 3 Yrs 2 Mo",
      type: "Full-time",
      description:
        "Architected and scaled multi-region AWS Kubernetes (EKS) infrastructure serving 40+ microservices. Reduced cloud compute costs by 34% through Spot instance orchestration and Karpenter autoscaling. Led migration to automated GitOps CI/CD pipelines using ArgoCD and Terraform.",
      collapsed: false,
      initials: "CM",
      bgColor: "bg-blue-600",
    },
    {
      id: 2,
      title: "Systems DevOps Specialist",
      company: "InfinyLift Technologies",
      location: "Bengaluru, India",
      dates: "Jul 2019 – Aug 2021 · 2 Yrs 2 Mo",
      type: "Full-time",
      description:
        "Automated server provisioning with Ansible and Terraform across 200+ hybrid cloud nodes. Implemented end-to-end monitoring and alerting pipelines using Prometheus, Grafana, and Cortex.",
      collapsed: false,
      initials: "IL",
      bgColor: "bg-indigo-600",
    },
    {
      id: 3,
      title: "Junior Infrastructure Engineer",
      company: "NetSphere Solutions",
      location: "Hyderabad, India",
      dates: "Jun 2016 – Jun 2018 · 2 Yrs 1 Mo",
      type: "Full-time",
      description:
        "Administered enterprise Linux fleet (RHEL/Ubuntu) and maintained on-premises virtualization. Authored Bash and Python automation scripts for scheduled backup operations and log retention policies.",
      collapsed: false,
      initials: "NS",
      bgColor: "bg-emerald-600",
    },
  ]);
  const [editingExpId, setEditingExpId] = useState(null);

  // Education & Credentials State
  const [credentials, setCredentials] = useState([
    {
      id: 1,
      type: "Graduation",
      title: "B.Tech in Computer Science",
      institution: "NIT Warangal (2012-2016)",
      grade: "8.6 CGPA · First Class with Distinction",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      iconBg: "bg-indigo-100 text-indigo-600",
    },
    {
      id: 2,
      type: "Active/Renewed",
      title: "AWS Certified Solutions Architect – Professional",
      institution: "Amazon Web Services (AWS)",
      grade: "Score: 914/1000 · Valid through Nov 2024",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconBg: "bg-emerald-100 text-emerald-600",
    },
    {
      id: 3,
      type: "Active/Renewed",
      title: "Certified Kubernetes Administrator (CKA)",
      institution: "Cloud Native Computing Foundation (CNCF) – Linux Foundation",
      grade: "License: CKA-2049182 · Verified Active",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconBg: "bg-blue-100 text-blue-600",
    },
  ]);

  // Technical & Core Skill Tags State
  const [skills, setSkills] = useState([
    "AWS",
    "Docker",
    "Kubernetes (Must!)",
    "Terraform",
    "CI/CD",
    "Jenkins",
    "Python",
    "Linux & Shell",
    "Ansible",
    "Prometheus & Grafana",
    "Microservices",
  ]);
  const [newSkillInput, setNewSkillInput] = useState("");
  const [showAddSkill, setShowAddSkill] = useState(false);

  // Sidebar - Recruitment Preferences State
  const [adminStatus, setAdminStatus] = useState("Active & Verified");
  const [shortlisted, setShortlisted] = useState(true);
  const [internalRating, setInternalRating] = useState(4.8);
  const [internalNotes, setInternalNotes] = useState(
    "Exceptional candidate for Principal or Senior Cloud/DevOps Architect roles. Outstanding architectural clarity demonstrated in the L2 system design interview. Hands-on experience with EKS, GitOps, and Terraform multi-region disaster recovery. Highly recommended for immediate interview slot with hiring managers."
  );

  // Actions
  const handleAddLocation = () => {
    if (newLocationInput.trim() && !preferredLocations.includes(newLocationInput.trim())) {
      setPreferredLocations([...preferredLocations, newLocationInput.trim()]);
      setNewLocationInput("");
      setShowAddLocation(false);
    }
  };

  const handleRemoveLocation = (locToRemove) => {
    setPreferredLocations(preferredLocations.filter((l) => l !== locToRemove));
  };

  const handleToggleCollapse = (id) => {
    setExperiences(
      experiences.map((exp) =>
        exp.id === id ? { ...exp, collapsed: !exp.collapsed } : exp
      )
    );
  };

  const handleAddRole = () => {
    const newId = Date.now();
    const newRole = {
      id: newId,
      title: "New Role Title",
      company: "Company Name",
      location: "Location",
      dates: "Month Year – Present",
      type: "Full-time",
      description: "Describe key responsibilities, deliverables, and technological impact.",
      collapsed: false,
      initials: "NR",
      bgColor: "bg-blue-500",
    };
    setExperiences([newRole, ...experiences]);
    setEditingExpId(newId);
    triggerToast("New role added. Edit details below.");
  };

  const handleRemoveRole = (id) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
    triggerToast("Role removed from profile.");
  };

  const handleAddCredential = () => {
    const newId = Date.now();
    const newCred = {
      id: newId,
      type: "Active/Renewed",
      title: "New Credential / Certification",
      institution: "Issuing Organization",
      grade: "Issued Year · Credential ID",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconBg: "bg-emerald-100 text-emerald-600",
    };
    setCredentials([...credentials, newCred]);
    triggerToast("New credential slot added.");
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim() && !skills.includes(newSkillInput.trim())) {
      setSkills([...skills, newSkillInput.trim()]);
      setNewSkillInput("");
      setShowAddSkill(false);
      triggerToast(`Added skill: ${newSkillInput.trim()}`);
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSaveProfile = () => {
    const experience = `${expYears || 0}.${expMonths || 0} yrs`;
    const updatedProfile = {
      id: id || '94821',
      name: fullName,
      email,
      phone,
      role: headline,
      company: employer,
      location: baseLocation,
      experience,
      expYears,
      expMonths,
      preferredLocations,
      designation,
      currentCTC,
      expectedCTCMin,
      expectedCTCMax,
      noticePeriod,
      negotiableNotice,
      summary,
      isAIGenerated,
      experiences,
      credentials,
      skills,
      adminStatus,
      shortlisted,
      internalRating,
      internalNotes,
    };

    try {
      const savedProfiles = JSON.parse(window.localStorage.getItem('softkingo-job-seeker-profiles') || '[]');
      const profiles = Array.isArray(savedProfiles) ? savedProfiles : [];
      const nextProfiles = profiles.some((profile) => String(profile.id) === String(updatedProfile.id))
        ? profiles.map((profile) => String(profile.id) === String(updatedProfile.id) ? { ...profile, ...updatedProfile } : profile)
        : [updatedProfile, ...profiles];
      window.localStorage.setItem('softkingo-job-seeker-profiles', JSON.stringify(nextProfiles));
      navigate('/job-seekers');
    } catch {
      triggerToast("Could not save profile changes. Please check browser storage and try again.");
    }
  };

  const handleDiscard = () => {
    triggerToast("Edits discarded. Reloaded saved state.");
  };

  return (
    <div className="p-8 space-y-6 bg-slate-50/50 min-h-screen">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-xl transition-all transform animate-in fade-in slide-in-from-top-4">
          <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header Section */}
      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link to="/job-seekers" className="hover:text-blue-600 transition-colors">
            Job Seekers
          </Link>
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link to="/job-seekers" className="hover:text-blue-600 transition-colors">
            {fullName || 'Candidate'} (JS-{id || '94821'})
          </Link>
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-slate-900 font-semibold">Edit Profile</span>
        </nav>

        {/* Title & Top Action Buttons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Edit Candidate Profile
            </h1>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono text-xs font-semibold border border-slate-200">
              JS-{id || '94821'}
            </span>
            {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              ✓ Verified Candidate
            </span> */}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <Link
              to="/job-seekers"
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors shadow-2xs"
            >
              Cancel
            </Link>
            {/* <button
              type="button"
              onClick={() => triggerToast("Opening candidate profile preview...")}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-sm font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <span>Preview Profile</span>
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button> */}
            <button
              type="button"
              onClick={handleSaveProfile}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2 shadow-sm transition-colors"
            >
              {/* <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg> */}
              <span>Save Profile Changes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Left Form ~65%, Right Sidebar ~35% */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: Main Form Sections (~65%)                                    */}
        {/* ========================================================================= */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Personal & Contact Details Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Personal &amp; Contact Details
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Manage identity, contact points, and geographical preferences</p>
              </div>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Last updated 2 hours ago
              </span>
            </div>

            {/* Profile Photo Area */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-4 rounded-xl bg-slate-50/70 border border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xl flex items-center justify-center shadow-sm ring-4 ring-blue-50 flex-shrink-0">
                {(fullName || 'RS').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'RS'}
              </div>
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => triggerToast("Photo upload dialog opened")}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-2xs"
                  >
                    Change Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerToast("Avatar photo reset to initials")}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-xs text-slate-400">
                  Recommended size: 400×400px. JPG, PNG or WebP allowed up to 3MB.
                </p>
              </div>
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Legal Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Full Legal Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    placeholder="e.g. Rajesh Sharma"
                  />
                </div>
              </div>

              {/* Total Verified Experience */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Total Verified Experience <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="40"
                      value={expYears}
                      onChange={(e) => setExpYears(e.target.value)}
                      className="w-full pl-3.5 pr-14 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      Years
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="11"
                      value={expMonths}
                      onChange={(e) => setExpMonths(e.target.value)}
                      className="w-full pl-3.5 pr-16 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      Months
                    </span>
                  </div>
                </div>
              </div>

              {/* Professional Headline (Full Width) */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Professional Headline <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  placeholder="e.g. Senior DevOps & Cloud Architect | AWS & Kubernetes Certified"
                />
              </div>

              {/* Primary Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Primary Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-3.5 pr-24 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                      <svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Phone Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Contact Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-3.5 pr-20 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                      OTP OK
                    </span>
                  </div>
                </div>
              </div>

              {/* Current Base Location */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Current Base Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    value={baseLocation}
                    onChange={(e) => setBaseLocation(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                    placeholder="e.g. Hyderabad, Telangana"
                  />
                </div>
              </div>

              {/* Preferred Work Locations Multi-select */}
              <div className="md:col-span-2 space-y-2">
                <label className="block text-xs font-semibold text-slate-500">
                  Preferred Work Locations (Multi-select)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {preferredLocations.map((loc) => (
                    <span
                      key={loc}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 shadow-2xs"
                    >
                      <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {loc}
                      <button
                        type="button"
                        onClick={() => handleRemoveLocation(loc)}
                        className="hover:text-blue-900 p-0.5 rounded-full hover:bg-blue-100 transition-colors"
                        title="Remove location"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </span>
                  ))}

                  {showAddLocation ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={newLocationInput}
                        onChange={(e) => setNewLocationInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddLocation();
                          }
                        }}
                        placeholder="Type city and Enter..."
                        className="px-3 py-1.5 bg-white border border-blue-500 rounded-xl text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 w-44"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleAddLocation}
                        className="px-2.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddLocation(false)}
                        className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowAddLocation(true)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-slate-600 text-xs font-semibold hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Location
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Current Employment & Compensation Expectations Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Current Employment &amp; Compensation Expectations
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Designation, CTC package, and joining availability parameters</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                Actively Looking
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Current Designation */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Current Designation
                </label>
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  placeholder="e.g. Senior Cloud Engineer"
                />
              </div>

              {/* Current Employer / Organisation */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Current Employer / Organisation
                </label>
                <input
                  type="text"
                  value={employer}
                  onChange={(e) => setEmployer(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                  placeholder="e.g. CloudMatrix Tech"
                />
              </div>

              {/* Current Annual CTC (INR) */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Current Annual CTC (INR)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={currentCTC}
                    onChange={(e) => setCurrentCTC(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-mono"
                    placeholder="₹32,00,000 P.A."
                  />
                </div>
              </div>

              {/* Expected CTC Range (INR) */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Expected CTC Range (INR)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <input
                      type="text"
                      value={expectedCTCMin}
                      onChange={(e) => setExpectedCTCMin(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-mono"
                      placeholder="Min ₹28,00,001"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={expectedCTCMax}
                      onChange={(e) => setExpectedCTCMax(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-mono"
                      placeholder="Max ₹50,00,000"
                    />
                  </div>
                </div>
              </div>

              {/* Default Notice Period */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  Default Notice Period
                </label>
                <div className="relative">
                  <select
                    value={noticePeriod}
                    onChange={(e) => setNoticePeriod(e.target.value)}
                    className="w-full appearance-none px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all cursor-pointer"
                  >
                    <option value="Immediate">Immediate Joining</option>
                    <option value="15 Days">15 Days</option>
                    <option value="30 Days">30 Days</option>
                    <option value="45 Days">45 Days</option>
                    <option value="60 Days">60 Days</option>
                    <option value="90 Days">90 Days</option>
                  </select>
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Negotiable Notice Period Toggle */}
              <div className="flex flex-col justify-end">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-slate-800">Negotiable Notice Period</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Can buyout or serve shorter term if required</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNegotiableNotice(!negotiableNotice)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                      negotiableNotice ? "bg-emerald-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                        negotiableNotice ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Professional Executive Summary Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Professional Executive Summary
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Concise summary highlighting cloud achievements, certifications, and stack leadership</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAIGenerated(!isAIGenerated);
                    triggerToast(isAIGenerated ? "AI tag disabled" : "AI tag enabled");
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                    isAIGenerated
                      ? "bg-purple-50 text-purple-700 border-purple-200"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <svg className="w-3.5 h-3.5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>AI-generated</span>
                </button>
                <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                  Markdown Supported
                </span>
              </div>
            </div>

            <div>
              <textarea
                rows={5}
                value={summary}
                maxLength={2000}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-normal leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all resize-y"
                placeholder="Write candidate's executive summary or profile pitch..."
              />
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-slate-400">
                  Tip: Include quantified metrics such as % cost reduction or deployment speedup.
                </span>
                <span
                  className={`font-mono font-medium ${
                    summary.length > 1800 ? "text-amber-600" : "text-slate-500"
                  }`}
                >
                  {summary.length} / 2,000 characters
                </span>
              </div>
            </div>
          </div>

          {/* 4. Experience & Employment History Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Experience &amp; Employment History
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Chronological record of corporate engineering positions and key achievements</p>
              </div>

              <button
                type="button"
                onClick={handleAddRole}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200 transition-colors shadow-2xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                <span>+ Add Role</span>
              </button>
            </div>

            {/* List of Job Entries */}
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-slate-50 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      {/* Company logo placeholder */}
                      <div
                        className={`w-10 h-10 rounded-xl ${exp.bgColor} text-white font-bold text-sm flex items-center justify-center shadow-xs flex-shrink-0 mt-0.5`}
                      >
                        {exp.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                            {exp.title}
                          </h3>
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-semibold border border-blue-200">
                            {exp.type}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">
                          {exp.company} &nbsp;•&nbsp; <span className="text-slate-500 font-normal">{exp.location}</span>
                        </p>
                        <p className="text-[11px] font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {exp.dates}
                        </p>
                      </div>
                    </div>

                    {/* Edit & Collapse Controls */}
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingExpId(editingExpId === exp.id ? null : exp.id);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="Edit Role"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleCollapse(exp.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
                        title={exp.collapsed ? "Expand details" : "Collapse details"}
                      >
                        <svg
                          className={`w-4 h-4 transform transition-transform ${exp.collapsed ? "-rotate-90" : "rotate-0"}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveRole(exp.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete Role"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Expandable/Collapsible Description or In-line Edit */}
                  {!exp.collapsed && (
                    <div className="pt-2 border-t border-slate-200/60 text-xs">
                      {editingExpId === exp.id ? (
                        <div className="space-y-3 pt-1">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-semibold text-slate-500">Role Title</label>
                              <input
                                type="text"
                                value={exp.title}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setExperiences(
                                    experiences.map((item) =>
                                      item.id === exp.id ? { ...item, title: val } : item
                                    )
                                  );
                                }}
                                className="w-full mt-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-semibold text-slate-500">Company &amp; Location</label>
                              <input
                                type="text"
                                value={exp.company}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setExperiences(
                                    experiences.map((item) =>
                                      item.id === exp.id ? { ...item, company: val } : item
                                    )
                                  );
                                }}
                                className="w-full mt-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-[11px] font-semibold text-slate-500">Role Description</label>
                            <textarea
                              rows={3}
                              value={exp.description}
                              onChange={(e) => {
                                const val = e.target.value;
                                setExperiences(
                                  experiences.map((item) =>
                                    item.id === exp.id ? { ...item, description: val } : item
                                  )
                                );
                              }}
                              className="w-full mt-1 p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 leading-relaxed"
                            />
                          </div>
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingExpId(null);
                                triggerToast("Role changes saved in place.");
                              }}
                              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700"
                            >
                              Done Editing
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-slate-600 leading-relaxed">{exp.description}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 5. Education & Credentials Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                  Education &amp; Credentials
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Verified university degrees, global cloud certifications, and technical accreditations</p>
              </div>

              <button
                type="button"
                onClick={handleAddCredential}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200 transition-colors shadow-2xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                <span>+ Add Degree / Cert</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {credentials.map((cred) => (
                <div
                  key={cred.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-50 flex flex-col justify-between transition-all group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${cred.badgeColor}`}>
                        {cred.type}
                      </span>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-white border border-slate-200 shadow-2xs">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">
                        {cred.title}
                      </h4>
                      <p className="text-[11px] font-medium text-slate-600 mt-1">
                        {cred.institution}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-200/60">
                    <p className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 inline-block">
                      {cred.grade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Technical & Core Skill Tags Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  Technical &amp; Core Skill Tags
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
                  32 core skills linked
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowAddSkill(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200 transition-colors shadow-2xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                <span>+ Add Skill</span>
              </button>
            </div>

            {/* Skill Tags List */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {skills.map((skill) => {
                const isMust = skill.includes("(Must!)");
                return (
                  <span
                    key={skill}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-2xs ${
                      isMust
                        ? "bg-amber-500 text-white shadow-amber-200"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                    }`}
                  >
                    {isMust && (
                      <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" />
                      </svg>
                    )}
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className={`ml-0.5 p-0.5 rounded-full hover:bg-black/10 transition-colors ${
                        isMust ? "text-white" : "text-slate-400 hover:text-slate-600"
                      }`}
                      title="Remove skill"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                );
              })}

              {showAddSkill ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    placeholder="Skill name..."
                    className="px-3 py-1.5 bg-white border border-blue-500 rounded-xl text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 w-36"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-2.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddSkill(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAddSkill(true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-slate-500 text-xs font-semibold hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/40 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Skill Tag
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: Sidebar (~35%)                                              */}
        {/* ========================================================================= */}
        <div className="lg:col-span-4 space-y-6">
          {/* 1. Completeness Score Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Completeness Score</h3>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                Grade A+
              </span>
            </div>

            {/* Circular SVG Ring & Stats */}
            <div className="flex flex-col items-center py-2">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-32 h-32 -rotate-90 transform" viewBox="0 0 100 100">
                  {/* Background track circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                    fill="none"
                  />
                  {/* Progress arc for 95% (circumference ~ 251.32, offset = 251.32 * (1 - 0.95) = 12.56) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#10b981"
                    strokeWidth="8"
                    strokeDasharray="251.32"
                    strokeDashoffset="12.56"
                    strokeLinecap="round"
                    fill="none"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-slate-900 leading-none">95%</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Profile</span>
                </div>
              </div>

              <div className="mt-3 text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shadow-2xs">
                  Ready for Top Recommendations
                </span>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Candidate profile qualifies for enterprise fast-track interview pipelines and featured employer digests.
                </p>
              </div>
            </div>

            {/* Points Breakdown */}
            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-600 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Personal &amp; Contact Details
                </span>
                <span className="font-semibold text-slate-900">100% (+20 pts)</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-600 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Employment &amp; CTC History
                </span>
                <span className="font-semibold text-slate-900">100% (+25 pts)</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-600 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Executive Summary &amp; Bio
                </span>
                <span className="font-semibold text-slate-900">100% (+20 pts)</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-600 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Certifications &amp; Degrees
                </span>
                <span className="font-semibold text-slate-900">100% (+20 pts)</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-600 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  KYC &amp; Verification
                </span>
                <span className="font-semibold text-amber-600">80% (+10 pts)</span>
              </div>
            </div>
          </div>

          {/* 2. KYC & Verification Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                KYC &amp; Verification
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">UIDAI &amp; Org Checks</span>
            </div>

            <div className="space-y-3">
              {/* Aadhaar Card */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-800">Aadhaar Card</p>
                  <p className="text-[11px] text-slate-400 font-mono">UID: XXXX-XXXX-4812</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Verified ✓
                </span>
              </div>

              {/* Degree Records */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-800">Degree Records</p>
                  <p className="text-[11px] text-slate-400">NIT Warangal Transcripts</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Verified ✓
                </span>
              </div>

              {/* Background Verification */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-800">Background Verification</p>
                  <p className="text-[11px] text-slate-400">Third-party agency report</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
                  <svg className="w-3 h-3 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Pending
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => triggerToast("Initiated re-check request for Background Verification.")}
              className="w-full text-center text-xs font-semibold text-blue-600 hover:text-blue-700 py-1 transition-colors"
            >
              Request Quick Re-verification →
            </button>
          </div>

          {/* 3. Resume Documents Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Resume Documents
              </h3>
              <span className="text-xs text-slate-400">1 of 3 slots</span>
            </div>

            {/* Document Item */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-slate-800 truncate" title={`${(fullName || 'Resume').replace(/\s+/g, '_')}_Resume.pdf`}>
                      {(fullName || 'Resume').replace(/\s+/g, '_')}_Resume.pdf
                    </p>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                      Active
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">2.4 MB · Updated 2 days ago</p>
                </div>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => triggerToast(`Opening ${(fullName || 'Resume').replace(/\s+/g, '_')}_Resume.pdf`)}
                  className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
                  title="View PDF"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Upload Button */}
            <button
              type="button"
              onClick={() => triggerToast("Select a PDF, DOCX or RTF file to upload")}
              className="w-full py-2.5 px-4 rounded-xl border border-dashed border-slate-300 hover:border-blue-500 bg-white hover:bg-blue-50/40 text-slate-700 hover:text-blue-600 text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>+ Upload New Resume</span>
            </button>
          </div>

          {/* 4. Recruitment Preferences Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Recruitment Preferences
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Admin-only classification and pipeline settings</p>
            </div>

            {/* Candidate Administrative Status */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                Candidate Administrative Status
              </label>
              <div className="relative">
                <select
                  value={adminStatus}
                  onChange={(e) => setAdminStatus(e.target.value)}
                  className="w-full appearance-none px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all cursor-pointer"
                >
                  <option value="Active & Verified">Active &amp; Verified</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Interview Scheduled">Interview Scheduled</option>
                  <option value="Offer Extended">Offer Extended</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Archived">Archived</option>
                </select>
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Shortlisted Candidate Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-800">Shortlisted Candidate</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Highlight in priority applicant lists</p>
              </div>
              <button
                type="button"
                onClick={() => setShortlisted(!shortlisted)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                  shortlisted ? "bg-blue-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                    shortlisted ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Internal Talent Rating */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-500">
                Internal Talent Rating
              </label>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4].map((star) => (
                    <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  {/* 5th partial star for 4.8 */}
                  <div className="relative w-5 h-5">
                    <svg className="w-5 h-5 text-slate-200 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <div className="absolute inset-0 overflow-hidden w-[80%]">
                      <svg className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-800 font-mono">
                  {internalRating} / 5.0
                </span>
              </div>
            </div>

            {/* Candidate Internal Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                Candidate Internal Notes
              </label>
              <textarea
                rows={4}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all resize-y"
                placeholder="Private recruiter comments and interviewer impressions..."
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Visible strictly to recruitment administrators and hiring partners.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* BOTTOM STICKY BAR                                                         */}
      {/* ========================================================================= */}
      {/* <div className="sticky bottom-4 z-40 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
          <p className="text-xs font-medium text-slate-700">
            Editing <span className="font-bold text-slate-900">{fullName || 'Candidate'}&apos;s</span> Profile{" "}
            <span className="text-slate-400 hidden sm:inline">•</span>{" "}
            <span className="text-amber-600 font-semibold hidden sm:inline">
              Unsaved administrative edits pending
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={handleDiscard}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800 text-xs font-semibold transition-colors"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={handleSaveProfile}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>Save Profile Changes</span>
          </button>
        </div>
      </div> */}
    </div>
  );
}
