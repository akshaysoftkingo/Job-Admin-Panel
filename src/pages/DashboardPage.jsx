import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { INDUSTRY_CATEGORIES } from './CategoriesPage';

export default function DashboardPage({ onPendingChange }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('total');

  // Chart data
  const chartData = {
    path: "M 25 105 C 80 95, 110 85, 125 90 C 150 95, 180 102, 220 98 C 260 92, 290 70, 320 65 C 360 58, 390 52, 420 54 C 460 56, 490 85, 520 78 C 560 68, 590 35, 620 22 L 620 155 L 25 155 Z",
    linePath: "M 25 105 C 80 95, 110 85, 125 90 C 150 95, 180 102, 220 98 C 260 92, 290 70, 320 65 C 360 58, 390 52, 420 54 C 460 56, 490 85, 520 78 C 560 68, 590 35, 620 22",
    points: [
      { x: 25, y: 105 },
      { x: 125, y: 90 },
      { x: 220, y: 98 },
      { x: 320, y: 65 },
      { x: 420, y: 54 },
      { x: 520, y: 78 },
      { x: 620, y: 22 }
    ],
    labels: [
      { value: '3.2k', label: 'Fri' },
      { value: '3.8k', label: 'Sat' },
      { value: '3.5k', label: 'Sun' },
      { value: '4.6k', label: 'Mon' },
      { value: '5.1k', label: 'Tue' },
      { value: '4.2k', label: 'Wed' },
      { value: '5.6k', label: 'Thu' }
    ],
    highlightIndex: 6
  };
  const chartDays = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
  const industryColors = ['#2563eb', '#7c3aed', '#059669', '#f59e0b', '#ec4899', '#0891b2', '#65a30d', '#dc2626'];
  const xPositions = [25, 125, 220, 320, 420, 520, 620];
  const dayFactors = [0.67, 0.72, 0.68, 0.83, 0.88, 0.76, 1];
  const activeIndustries = INDUSTRY_CATEGORIES.filter((industry) => industry.active);
  const maxIndustryApplicants = Math.max(...activeIndustries.map((industry) => Number(industry.applicants.replace(/,/g, ''))));
  const industrySeries = activeIndustries.map((industry, industryIndex) => {
    const applicantCount = Number(industry.applicants.replace(/,/g, ''));
    const peak = 2600 * Math.sqrt(applicantCount / maxIndustryApplicants);
    const values = dayFactors.map((factor, dayIndex) => Math.round(peak * factor * (1 + Math.sin((industryIndex + 1) * (dayIndex + 2)) * 0.045)));
    const points = values.map((value, index) => ({ x: xPositions[index], y: 155 - (value / 4000) * 140, value }));
    const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
    return { name: industry.name, color: industryColors[industryIndex % industryColors.length], points, linePath, latest: values[values.length - 1] };
  });
  const [pendingJobs, setPendingJobs] = useState([
    {
      id: 1,
      role: 'Senior DevOps Engineer',
      company: 'Zentra Systems',
      badge: 'ZS',
      badgeBg: 'bg-blue-100 text-blue-700',
      location: 'Bengaluru',
      compensation: '₹28-34 LPA',
      type: 'Full-time • Hybrid',
      submission: 'Submitted 2h ago',
    },
    {
      id: 2,
      role: 'Area Sales Manager',
      company: 'Bharat Retail Co.',
      badge: 'BR',
      badgeBg: 'bg-amber-100 text-amber-800',
      location: 'Mumbai',
      compensation: '₹12-16 LPA',
      type: 'Full-time • On-site',
      submission: 'Submitted 4h ago',
    },
    {
      id: 3,
      role: 'Full Stack React Lead',
      company: 'Pixel Forge',
      badge: 'PF',
      badgeBg: 'bg-indigo-100 text-indigo-700',
      location: 'Hyderabad',
      compensation: '₹24-30 LPA',
      type: 'Full-time • Remote',
      submission: 'Submitted 6h ago',
    },
  ]);

  const handleApprove = (id) => {
    setPendingJobs((prev) => {
      const remaining = prev.filter((job) => job.id !== id);
      if (onPendingChange) onPendingChange(remaining.length);
      return remaining;
    });
  };

  return (
    <div className="p-8 space-y-6">
      {/* DASHBOARD TITLE & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
        </div>
      </div>

      {/* 6 STAT CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 1 */}
        <div
          onClick={() => navigate('/job-seekers')}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between hover:border-blue-200 cursor-pointer transition relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Job seekers</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">1,28,430</div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          onClick={() => navigate('/employers')}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between hover:border-blue-200 cursor-pointer transition relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Employers</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">8,912</div>
          </div>
        </div>

        {/* Card 3 */}
        <div
          onClick={() => navigate('/jobs')}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between hover:border-blue-200 cursor-pointer transition relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-purple-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>Live jobs</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">14,306</div>
          </div>
        </div>

        {/* Card 4 */}
        <div
          onClick={() => navigate('/applications')}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between hover:border-blue-200 cursor-pointer transition relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span>Applications</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">2,41,877</div>
          </div>
        </div>

        {/* Card 5 */}
        <div
          onClick={() => navigate('/jobs')}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between hover:border-blue-200 cursor-pointer transition relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Pending approvals</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">{pendingJobs.length}</div>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-pink-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              <span>Revenue (Nov)</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold text-lg">
              ₹
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">₹18.4 L</div>
          </div>
        </div>
      </div>

      {/* MIDDLE SECTION: CHART + CATEGORIES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: Applications Trend Chart (2 cols) */}
        <div className="lg:col-span-2 bg-white p-7 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Applications, last 7 days</h3>
                <p className="text-xs text-slate-400 mt-0.5">{activeTab === 'industry' ? 'Daily application volume by active industry' : 'Average 4.3k daily applications across all sectors'}</p>
              </div>

              <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-100 text-xs font-medium">
                <button
                  onClick={() => setActiveTab('total')}
                  className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'total'
                    ? 'bg-white text-blue-600 shadow-2xs font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                    }`}
                >
                  Total volume
                </button>
                <button
                  onClick={() => setActiveTab('industry')}
                  className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'industry'
                    ? 'bg-white text-blue-600 shadow-2xs font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                    }`}
                >
                  Industry
                </button>
              </div>
            </div>

            {/* SVG Area & Line Chart */}
            <div className="relative mt-7 w-full h-[180px]">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                <div className="border-b border-dashed border-slate-100 flex items-center">
                  <span className="text-[10px] text-slate-300 -mt-3.5">{activeTab === 'industry' ? '4k' : '6k'}</span>
                </div>
                <div className="border-b border-dashed border-slate-100 flex items-center">
                  <span className="text-[10px] text-slate-300 -mt-3.5">{activeTab === 'industry' ? '2k' : '4k'}</span>
                </div>
                <div className="border-b border-dashed border-slate-100 flex items-center">
                  <span className="text-[10px] text-slate-300 -mt-3.5">{activeTab === 'industry' ? '0' : '2k'}</span>
                </div>
              </div>

              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 650 160"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="areaGradientDash" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {activeTab === 'total' ? (
                  <>
                    <path d={chartData.path} fill="url(#areaGradientDash)" />
                    <path d={chartData.linePath} fill="none" stroke="#2563eb" strokeWidth="2.5" />
                    {chartData.points.map((point, index) => <circle key={index} cx={point.x} cy={point.y} r={index === chartData.highlightIndex ? 7 : 3.5} fill={index === chartData.highlightIndex ? '#93c5fd' : '#ffffff'} fillOpacity={index === chartData.highlightIndex ? 0.4 : 1} stroke="#2563eb" strokeWidth={index === chartData.highlightIndex ? 4.5 : 2} />)}
                  </>
                ) : chartDays.map((day, dayIndex) => {
                  const barWidth = 6;
                  const barGap = 1.5;
                  const groupWidth = industrySeries.length * barWidth + (industrySeries.length - 1) * barGap;
                  const groupCenter = 70 + dayIndex * 85;
                  return <g key={day}>
                    {industrySeries.map((series, industryIndex) => {
                      const value = series.points[dayIndex].value;
                      const height = (value / 4000) * 140;
                      const x = groupCenter - groupWidth / 2 + industryIndex * (barWidth + barGap);
                      return <rect key={series.name} x={x} y={155 - height} width={barWidth} height={height} rx="1.5" fill={series.color} />;
                    })}
                  </g>;
                })}
              </svg>
            </div>

            <div className="grid grid-cols-7 text-center pt-5 mt-2">
              {chartData.labels.map((item, index) => (
                <div key={index}>
                  {activeTab === 'total' && <div className={`text-xs font-semibold ${index === chartData.highlightIndex ? 'text-blue-600 font-bold' : 'text-slate-600'}`}>{item.value}</div>}
                  <div className={`text-[11px] mt-0.5 ${index === chartData.highlightIndex ? 'text-blue-600 font-bold' : 'text-slate-400'}`}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
            {activeTab === 'industry' && <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-slate-100 pt-3 sm:grid-cols-4">{industrySeries.map((series) => <div key={series.name} className="flex min-w-0 items-center gap-1.5 text-[10px] text-slate-600"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: series.color }} /><span className="truncate">{series.name}</span><span className="shrink-0 font-semibold text-slate-800">{(series.latest / 1000).toFixed(1)}k</span></div>)}</div>}
          </div>
        </div>

        {/* RIGHT: Top categories by jobs */}
        <div className="bg-white p-7 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base">Top industries by jobs</h3>
              {/* <button
                onClick={() => navigate('/categories')}
                className="text-slate-400 hover:text-slate-600"
                title="Manage categories"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </button> */}
            </div>
            <p className="text-xs text-slate-400 mt-0.5 mb-6">Dominant volume demand sectors</p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1.5">
                  <span>IT Software</span>
                  <span className="text-slate-400 font-normal">4,210 jobs</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '88%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1.5">
                  <span>Sales</span>
                  <span className="text-slate-400 font-normal">2,980 jobs</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '62%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1.5">
                  <span>Healthcare</span>
                  <span className="text-slate-400 font-normal">1,760 jobs</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '38%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1.5">
                  <span>Finance</span>
                  <span className="text-slate-400 font-normal">1,420 jobs</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '30%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1.5">
                  <span>BPO</span>
                  <span className="text-slate-400 font-normal">1,210 jobs</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
            </div>
          </div>

          <div
            onClick={() => navigate('/categories')}
            className="pt-6 mt-2 border-t border-slate-50 flex items-center justify-end text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <span className="mr-1">View all</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: WAITING FOR YOUR REVIEW */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="font-bold text-slate-900 text-base">Waiting for your review</h3>
              <span className="bg-amber-50 text-amber-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-amber-200/50">
                {pendingJobs.length} Pending Job Postings
              </span>
            </div>
          </div>
        </div><div className="mt-6 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase rounded-xl">
                <th className="py-3 px-4 rounded-l-xl">JOB ROLE & EMPLOYER</th>
                <th className="py-3 px-4">LOCATION</th>
                <th className="py-3 px-4">COMPENSATION</th>
                <th className="py-3 px-4">SUBMISSION</th>
                <th className="py-3 px-4 rounded-r-xl text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {pendingJobs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-slate-400">
                    No pending job postings waiting for review.
                  </td>
                </tr>
              ) : (
                pendingJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${job.badgeBg}`}>
                          {job.badge}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 text-sm">{job.role}</div>
                          <div className="text-slate-400 text-[11px] mt-0.5">{job.company}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <span>{job.location}</span>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="font-semibold text-slate-900">{job.compensation}</div>
                      <div className="text-slate-400 text-[11px] mt-0.5">{job.type}</div>
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <span>{job.submission}</span>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleApprove(job.id)}
                          className="bg-[#ecfdf5] hover:bg-emerald-100 text-[#059669] border border-[#a7f3d0] font-medium px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition text-xs shadow-2xs"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => navigate('/jobs')}
                          className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-medium px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition text-xs shadow-2xs"
                        >
                          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          <span>Review</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div><div className="pt-6 mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3 text-xs">
          <button
            onClick={() => navigate('/jobs')}
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
          >
            <span>Go to full queue (14 pending)</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
