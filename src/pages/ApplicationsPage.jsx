import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ApplicationsPage() {
  const navigate = useNavigate();
  const [activeStage, setActiveStage] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);

  const [applications, setApplications] = useState([
    {
      id: 1,
      name: 'Aarav Mehta',
      email: 'aarav.m@gmail.com',
      avatar: 'AM',
      avatarBg: 'bg-purple-100 text-purple-700',
      role: 'Full Stack React Lead',
      department: 'Engineering • Full-time',
      company: 'Pixel Forge',
      date: '18 Nov 2026',
      status: 'Interview',
      statusType: 'blue',
    },
    {
      id: 2,
      name: 'Sneha Iyer',
      email: 'sneha.iyer@swiggy.in',
      avatar: 'SI',
      avatarBg: 'bg-slate-200 text-slate-700',
      role: 'Senior Product Designer',
      department: 'UI/UX • Consumer Apps',
      company: 'Swiggy',
      date: '17 Nov 2026',
      status: 'Shortlisted',
      statusType: 'indigo',
    },
    {
      id: 3,
      name: 'Rohit Sharma',
      email: 'rohit.sharma@tcs.com',
      avatar: 'RS',
      avatarBg: 'bg-amber-100 text-amber-800',
      role: 'Lead Cloud Architect',
      department: 'AWS/Azure • Cloud Infra',
      company: 'TCS',
      date: '16 Nov 2026',
      status: 'Under review',
      statusType: 'amber',
    },
    {
      id: 4,
      name: 'Priya Nair',
      email: 'priya.nair@wipro.com',
      avatar: 'PN',
      avatarBg: 'bg-blue-100 text-blue-700',
      role: 'Senior DevOps Engineer',
      department: 'Kubernetes • CI/CD SRE',
      company: 'Zentra Systems',
      date: '15 Nov 2026',
      status: 'Shortlisted',
      statusType: 'indigo',
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram.singh@jio.ril.com',
      avatar: 'VS',
      avatarBg: 'bg-emerald-100 text-emerald-700',
      role: 'Quantitative Risk Analyst',
      department: 'Trading • Monte Carlo Modeling',
      company: 'QuickFin Capital',
      date: '14 Nov 2026',
      status: 'Hired',
      statusType: 'green',
    },
    {
      id: 6,
      name: 'Kavya Reddy',
      email: 'kavya.reddy@amazon.in',
      avatar: 'KR',
      avatarBg: 'bg-pink-100 text-pink-700',
      role: 'HR Business Partner',
      department: 'People Ops • Talent Strategy',
      company: 'Amazon India',
      date: '12 Nov 2026',
      status: 'Rejected',
      statusType: 'red',
    },
    {
      id: 7,
      name: 'Imran Qureshi',
      email: 'imran.q@flipkart.com',
      avatar: 'IQ',
      avatarBg: 'bg-slate-200 text-slate-700',
      role: 'Senior Backend Engineer',
      department: 'Go / Distributed Systems',
      company: 'Orbit Logistics',
      date: '10 Nov 2026',
      status: 'Applied',
      statusType: 'slate',
    },
    {
      id: 8,
      name: 'Ananya Das',
      email: 'ananya.das@nykaa.com',
      avatar: 'AD',
      avatarBg: 'bg-blue-100 text-blue-700',
      role: 'Growth Marketing Manager',
      department: 'D2C Retention • Paid Acquisition',
      company: 'Nykaa',
      date: '09 Nov 2026',
      status: 'Interview',
      statusType: 'blue',
    },
  ]);

  const stages = [
    { label: 'All', count: '2,41,877' },
    { label: 'Applied', count: '18,420' },
    { label: 'Under review', count: '4,110' },
    { label: 'Shortlisted', count: '1,240' },
    { label: 'Interview', count: '520' },
    { label: 'Hired', count: '184' },
    { label: 'Rejected', count: '3,890' },
  ];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(applications.map((a) => a.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleAdvance = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: 'Interview', statusType: 'blue' } : app
      )
    );
  };

  const handleDismiss = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const filteredApplications = applications.filter((app) => {
    const matchesStage =
      activeStage === 'All' ? true : app.status.toLowerCase() === activeStage.toLowerCase();
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'All' ? true : app.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesStage && matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Category Tag & Header */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Applicants</h1>
            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
              2,41,877 records
            </span>
          </div>

          <div className="flex items-center gap-3">
          </div>
        </div>
      </div>

      {/* 4 STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Interview Conversion</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">12.6%</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-purple-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>Avg. Time to Offer</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">19.4 Days</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Pending Appraisals</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">410 Lead Tasks</div>
          </div>
        </div>
      </div>

      {/* PIPELINE STAGE TABS */}
      <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto text-xs font-semibold">
        {stages.map((stage) => {
          const isActive = activeStage === stage.label;
          return (
            <button
              key={stage.label}
              onClick={() => setActiveStage(stage.label)}
              className={`px-4 py-3 flex items-center gap-1.5 transition border-b-2 whitespace-nowrap ${isActive
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
            >
              <span>{stage.label}</span>
              <span className={`text-[11px] font-normal ${isActive ? 'text-blue-500' : 'text-slate-400'}`}>
                {stage.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* FILTER ROW */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[280px]">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candidate, job, or employer..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-2 shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Interview">Interview</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Under review">Under review</option>
            <option value="Hired">Hired</option>
            <option value="Rejected">Rejected</option>
            <option value="Applied">Applied</option>
          </select>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <button
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('All');
              setActiveStage('All');
            }}
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 cursor-pointer"
          >
          </button>
        </div>
      </div>

      {/* CANDIDATES TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-4">APPLICANT NAME</th>
                <th className="py-3 px-4">JOB PROFILE</th>
                <th className="py-3 px-4">COMPANY</th>
                <th className="py-3 px-4">DATE</th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredApplications.map((app) => (
                <tr key={app.id} onClick={() => navigate(`/applications/${app.id}`, { state: { application: app } })} onKeyDown={(event) => { if (event.key === 'Enter') navigate(`/applications/${app.id}`, { state: { application: app } }); }} tabIndex={0} className="cursor-pointer hover:bg-blue-50/60 focus:bg-blue-50/60 transition">
                  {/* Candidate */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${app.avatarBg}`}>
                        {app.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">{app.name}</div>
                        <div className="text-slate-400 text-[11px] mt-0.5">{app.email}</div>
                      </div>
                    </div>
                  </td>

                  {/* Applied For */}
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-900">{app.role}</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">{app.department}</div>
                  </td>

                  {/* Company */}
                  <td className="py-4 px-4 text-slate-700">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span>{app.company}</span>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="py-4 px-4 text-slate-500 whitespace-nowrap">
                    {app.date}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-4">
                    {app.status === 'Interview' && (
                      <span className="bg-blue-50 text-blue-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        Interview
                      </span>
                    )}
                    {app.status === 'Shortlisted' && (
                      <span className="bg-indigo-50 text-indigo-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                        Shortlisted
                      </span>
                    )}
                    {app.status === 'Under review' && (
                      <span className="bg-amber-50 text-amber-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        Under review
                      </span>
                    )}
                    {app.status === 'Hired' && (
                      <span className="bg-emerald-50 text-emerald-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Hired
                      </span>
                    )}
                    {app.status === 'Rejected' && (
                      <span className="bg-red-50 text-red-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        Rejected
                      </span>
                    )}
                    {app.status === 'Applied' && (
                      <span className="bg-slate-100 text-slate-600 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        Applied
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {app.status === 'Hired' ? (
                        <button className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-3 py-1 rounded-xl text-xs flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>View Offer</span>
                        </button>
                      ) : app.status === 'Rejected' ? (
                        <button
                          onClick={() => handleAdvance(app.id)}
                          className="bg-slate-50 text-slate-700 border border-slate-200 font-medium px-3 py-1 rounded-xl text-xs flex items-center gap-1 hover:bg-slate-100"
                        >
                          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                          <span>Reconsider</span>
                        </button>
                      ) : ""}

                      <button className="text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg text-xs transition" title="Dismiss" onClick={(event) => { event.stopPropagation(); handleDismiss(app.id); }}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 flex items-center justify-center">
              &lt;
            </button>
            <button className="w-8 h-8 rounded-lg bg-[#2563eb] text-white font-semibold flex items-center justify-center">
              1
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
              2
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
              3
            </button>
            <span className="px-1 text-slate-400">...</span>
            <button className="px-2 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
              968
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 flex items-center justify-center">
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
