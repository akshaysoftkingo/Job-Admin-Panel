import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function JobDetailsPage() {
  const { id } = useParams();
  let publishedJobs = [];
  try {
    publishedJobs = JSON.parse(window.localStorage.getItem('softkingo-jobs') || '[]');
  } catch {
    publishedJobs = [];
  }
  const publishedJob = publishedJobs.find((job) => String(job.id) === id);
  const savedJobFallback = {
    title: 'Senior Full Stack React & Node Engineer',
    company: 'Innovate Labs Pvt Ltd',
    category: 'Engineering & Technology',
    location: 'Bengaluru, Karnataka (Hybrid)',
    salary: '₹18,00,000 – ₹26,00,000 P.A.',
    code: 'SKJ-89241',
  };
  const jobInfo = publishedJob ? {
    ...savedJobFallback,
    title: publishedJob.title,
    company: publishedJob.company,
    category: publishedJob.category,
    location: publishedJob.location,
    salary: publishedJob.salary,
    code: String(publishedJob.id).toUpperCase(),
    status: publishedJob.status,
    experience: `${publishedJob.minExperience || '—'} - ${publishedJob.maxExperience || '—'} Yrs Exp`,
  } : ({
    1: { title: 'Senior DevOps Engineer', company: 'Zentra Systems', category: 'IT Software', location: 'Bengaluru (Hybrid)', salary: '₹28–34 LPA', code: 'SKJ-89241' },
    2: { title: 'Area Sales Manager', company: 'Bharat Retail Co.', category: 'Sales & Marketing', location: 'Mumbai (On-site)', salary: '₹12–16 LPA', code: 'SKJ-89242' },
    3: { title: 'Full Stack React Lead', company: 'Pixel Forge', category: 'IT Software', location: 'Hyderabad (Remote)', salary: '₹24–30 LPA', code: 'SKJ-89243' },
    4: { title: 'Lead Cloud Architect', company: 'Tata Consultancy Services', category: 'IT Software', location: 'Bengaluru', salary: '₹32–40 LPA', code: 'SKJ-89244' },
    5: { title: 'Growth Marketing Manager', company: 'Nykaa', category: 'Sales & Marketing', location: 'Delhi NCR', salary: '₹18–22 LPA', code: 'SKJ-89245' },
    6: { title: 'Senior Product Designer', company: 'Swiggy', category: 'Design', location: 'Bengaluru', salary: '₹25–32 LPA', code: 'SKJ-89246' },
    7: { title: 'Quantitative Risk Analyst', company: 'QuickFin Capital', category: 'Finance', location: 'Mumbai', salary: '₹15–20 LPA', code: 'SKJ-89247' },
    8: { title: 'Warehouse Operations Lead', company: 'Orbit Logistics', category: 'Logistics', location: 'Pune', salary: '₹8–11 LPA', code: 'SKJ-89248' },
  }[id] || savedJobFallback);
  const isPublishedJob = Boolean(publishedJob);
  const [activeTab, setActiveTab] = useState('specification');
  const [candidateFilter, setCandidateFilter] = useState('');

  const defaultSkills = [
    'React.js',
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'AWS',
    'TailwindCSS',
    'REST APIs',
    'GraphQL',
    'Redis',
    'Docker',
  ];
  const skills = isPublishedJob
    ? [...(publishedJob.primarySkills || []), ...(publishedJob.secondarySkills || [])]
    : defaultSkills;

  const candidates = [
    {
      id: 1,
      name: 'Ananya Roy',
      email: 'ananya.roy@gmail.com',
      avatar: 'AR',
      avatarBg: 'bg-blue-100 text-blue-700',
      role: 'Senior SDE-I',
      company: 'ThoughtWorks',
      exp: '5.2 Yrs',
      notice: '15 Days',
      noticeColor: 'bg-emerald-50 text-emerald-700',
      match: '95% High',
      matchColor: 'bg-emerald-50 text-emerald-700',
    },
    {
      id: 2,
      name: 'Vikram Kulkarni',
      email: 'vikram.k@outlook.com',
      avatar: 'VK',
      avatarBg: 'bg-indigo-100 text-indigo-700',
      role: 'Full Stack Dev',
      company: 'Paytm Labs',
      exp: '6.0 Yrs',
      notice: '30 Days',
      noticeColor: 'bg-blue-50 text-blue-700',
      match: '92% High',
      matchColor: 'bg-emerald-50 text-emerald-700',
    },
    {
      id: 3,
      name: 'Shreya Mukherjee',
      email: 'shreya.m@gmail.com',
      avatar: 'SM',
      avatarBg: 'bg-amber-100 text-amber-800',
      role: 'Lead Node Engineer',
      company: 'Zomato Core',
      exp: '4.8 Yrs',
      notice: 'Immediate',
      noticeColor: 'bg-emerald-50 text-emerald-700',
      match: '88% Med',
      matchColor: 'bg-blue-50 text-blue-700',
    },
    {
      id: 4,
      name: 'Devendra Rao',
      email: 'dev.rao@techhub.in',
      avatar: 'DR',
      avatarBg: 'bg-slate-200 text-slate-700',
      role: 'Software Engineer',
      company: 'Infosys Digital',
      exp: '3.5 Yrs',
      notice: '60 Days',
      noticeColor: 'bg-slate-100 text-slate-600',
      match: '54% Low',
      matchColor: 'bg-red-50 text-red-700',
    },
  ];
  const filteredCandidates = candidates.filter((candidate) =>
    `${candidate.name} ${candidate.email} ${candidate.role} ${candidate.company}`
      .toLowerCase()
      .includes(candidateFilter.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-7 space-y-4 sm:space-y-5">
      <div className="mb-3"><Link to="/jobs" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700">← Back to Jobs</Link></div>

      {/* Main Job Title Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="bg-blue-50 text-blue-700 font-bold text-[10px] px-2 py-0.5 rounded tracking-wider uppercase">
                  {jobInfo.category}
                </span>
                <span className="bg-emerald-50 text-emerald-700 font-semibold text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {jobInfo.status || 'Active / Open'}
                </span>
                <span className="bg-amber-50 text-amber-700 font-bold text-[11px] px-2 py-0.5 rounded-full">
                  ⚡ Urgent Hiring
                </span>
              </div>

              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {jobInfo.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mt-1">
                <span className="font-semibold text-slate-800">{jobInfo.company}</span>
                <span className="text-blue-600 font-semibold flex items-center gap-0.5">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified Enterprise
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">🏢 IT Services & Consulting</span>
              </div>

              {/* Sub-metrics */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                <span className="flex items-center gap-1 text-slate-700 font-medium">
                  <span>💼</span>
                  <span>{jobInfo.experience || '4 - 7 Yrs Exp'}</span>
                </span>
                <span className="flex items-center gap-1 font-bold text-slate-900">
                  <span>₹</span>
                  <span>{jobInfo.salary}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span>📍</span>
                  <span>{jobInfo.location}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span>📅</span>
                  <span>Posted: May 12, 2026</span>
                </span>
                <span className="flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                  <span>⏳</span>
                  <span>Closes: June 12, 2026</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">Total Views</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">3,840</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Impressions across board & search</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">Total Applications</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">142</div>
            <div className="text-[11px] text-blue-600 font-semibold mt-0.5">3.7% application click conversion</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">Shortlisted</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">28</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Passed preliminary HR screening</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">Interviewed</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">9</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">Technical rounds completed</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* TABS HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('specification')}
            className={`px-4 py-2.5 rounded-t-xl transition border-b-2 ${activeTab === 'specification'
                ? 'bg-blue-50 text-blue-600 border-blue-600'
                : 'text-slate-500 hover:text-slate-800 border-transparent'
              }`}
          >
            Job Specification
          </button>
        </div>
      </div>

      {/* 2 COLUMNS: SPECIFICATION + SIDEBAR SETTINGS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cards) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Required Skills & Description */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-7 space-y-6">
            {/* Required Key Skills */}
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm mb-3">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Required Key Skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-50/70 border border-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-xl"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Roles & Responsibilities */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm mb-3">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Roles & Responsibilities</span>
              </div>
              {isPublishedJob ? (
                <p className="whitespace-pre-line text-xs leading-relaxed text-slate-600">{publishedJob.description || 'No job description was provided.'}</p>
              ) : <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                <li>Architect, develop, and maintain performant full-stack applications using React 18+, TypeScript, and Node.js microservices.</li>
                <li>Design robust relational database schemas and optimize query execution plans within high-throughput PostgreSQL clusters.</li>
                <li>Collaborate cross-functionally with UI/UX engineers and product managers to formulate design-token-driven scalable interfaces.</li>
                <li>Spearhead code reviews, enforce rigorous TypeScript typing, unit tests (Jest, Cypress), and guide junior engineering squad peers.</li>
                <li>Deploy, configure, and monitor containerized workloads within AWS infrastructure (ECS, CloudFront, RDS, and S3).</li>
              </ul>}
            </div>

            {/* Qualifications & Competencies 2-col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="font-bold text-slate-800 text-xs mb-1 flex items-center gap-1.5">
                  <span>🎓</span>
                  <span>Educational Qualifications</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  B.Tech/B.E. in Computer Science, Information Technology, or equivalent STEM field. Master&apos;s degree (M.Tech/MCA) is an added advantage.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="font-bold text-slate-800 text-xs mb-1 flex items-center gap-1.5">
                  <span>🎯</span>
                  <span>Target Competencies</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Minimum 4+ years of real-world production experience. Proven background in event-driven systems and microservices orchestration.
                </p>
              </div>
            </div>

            {/* Benefits & Perks */}
            <div className="pt-4 border-t border-slate-100">
              <div className="font-bold text-slate-900 text-xs mb-3 flex items-center gap-1.5">
                <span>🎁</span>
                <span>Benefits & Perks</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-semibold text-slate-700">
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                  <span>🏥</span>
                  <span>Health & Life Insurance (10L)</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                  <span>🏠</span>
                  <span>Flexible Hybrid Schedule</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                  <span>💻</span>
                  <span>MacBook Pro & Tech Stipend</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                  <span>📈</span>
                  <span>Performance Bonus & ESOPs</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                  <span>✈️</span>
                  <span>Annual Team Retreats</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                  <span>📚</span>
                  <span>₹50,000 Learning Budget</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Settings & Metadata */}
        <div className="space-y-6">
          {/* Card 1: Job Metadata & Settings */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <h3 className="font-bold text-slate-900 text-sm pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Job Metadata & Settings</span>
            </h3>

            <div className="space-y-3 mt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Job Category</span>
                <span className="font-bold text-slate-800">Software Engineering</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Employment Type</span>
                <span className="font-bold text-slate-800">Full-Time, Permanent</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Urgency Level</span>
                <span className="bg-amber-50 text-amber-700 font-bold text-[10px] px-2 py-0.5 rounded">
                  ⚡ Urgent Hiring
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Auto-Expiry Window</span>
                <span className="font-bold text-slate-800">30 Days (Active)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Screening Questions</span>
                <span className="text-emerald-600 font-semibold text-[11px]">✓ Enabled (3 Qs)</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                <span className="text-slate-700 font-medium">Direct Email Inquiries</span>
                <span className="w-9 h-5 bg-[#2563eb] rounded-full flex items-center justify-end px-1">
                  <span className="w-3.5 h-3.5 bg-white rounded-full shadow" />
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Employer Info & Contact */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <h3 className="font-bold text-slate-900 text-sm pb-3 border-b border-slate-100">
              Employer Info & Contact
            </h3>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                SV
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">Sneha Verma</div>
                <div className="text-[11px] text-slate-400">HR Talent Lead</div>
                <div className="text-[10px] text-slate-400 font-mono">sneha.verma@innovatelabs.co.in</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
              <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 py-1.5 rounded-xl font-medium shadow-2xs">
                ✉️ Send Email
              </button>
              <button className="bg-blue-50 text-blue-700 hover:bg-blue-100 py-1.5 rounded-xl font-medium shadow-2xs">
                💬 Direct Chat
              </button>
            </div>
          </div>

          {/* Card 3: Moderation & Compliance */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-900">Moderation & Compliance</h3>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Passed</span>
            </div>
            <div className="flex justify-between gap-3"><span className="text-slate-500">Automated Content Scan</span><span className="font-medium text-slate-800">Zero Violations</span></div>
            <div className="flex justify-between gap-3"><span className="text-slate-500">Spam Confidence Score</span><span className="font-medium text-emerald-700">0.01 (Extremely Low)</span></div>
          </div>
        </div>
      </div>

      {/* BOTTOM PIPELINE CANDIDATES TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="relative min-w-[280px]">
            <input
              type="text"
              value={candidateFilter}
              onChange={(e) => setCandidateFilter(e.target.value)}
              placeholder="Search by name, skills or company..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-4">APPLICANT NAME</th>
                <th className="py-3 px-4">CURRENT ROLE & COMPANY</th>
                <th className="py-3 px-4">EXPERIENCE</th>
                <th className="py-3 px-4">NOTICE PERIOD</th>
                {/* <th className="py-3 px-4">RESUME</th> */}
                <th className="py-3 px-4 text-center">MATCH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCandidates.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center ${c.avatarBg}`}>
                        {c.avatar}
                      </div>
                      <div>
                        <Link to="/applications/detail" className="font-semibold text-slate-900 hover:text-blue-600">
                          {c.name}
                        </Link>
                        <div className="text-[11px] text-slate-400">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-800">{c.role}</div>
                    <div className="text-[11px] text-slate-400">{c.company}</div>
                  </td>
                  <td className="py-4 px-4 font-medium text-slate-800">{c.exp}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-0.5 rounded-md font-semibold text-[11px] ${c.noticeColor}`}>
                      {c.notice}
                    </span>
                  </td>
                  {/* <td className="py-4 px-4">
                    <button className="text-slate-400 hover:text-blue-600 p-1" title="View Resume">
                      📄
                    </button>
                  </td> */}
                  <td className="py-4 px-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${c.matchColor}`}>
                      {c.match}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filteredCandidates.length} of 142 total candidates</span>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 border border-slate-200 rounded-lg">&lt;</button>
            <span className="font-bold text-slate-800">Page 1 of 36</span>
            <button className="px-2 py-1 border border-slate-200 rounded-lg">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
