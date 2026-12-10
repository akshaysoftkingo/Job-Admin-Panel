import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function EmployersPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedTag, setSelectedTag] = useState(null);

  const [employers, setEmployers] = useState([
    {
      id: 1,
      name: 'Zentra Systems',
      gstin: '29AABCZ1234F1Z8',
      badge: 'ZS',
      badgeBg: 'bg-blue-100 text-blue-700',
      industry: 'IT & Software',
      industryDot: 'bg-blue-600',
      location: 'Bengaluru',
      jobs: 24,
      verified: true,
      status: 'Approved',
    },
    {
      id: 2,
      name: 'Bharat Retail Co.',
      gstin: '27AABCB9876Q1Z3',
      badge: 'BR',
      badgeBg: 'bg-amber-100 text-amber-800',
      industry: 'Retail & E-commerce',
      industryDot: 'bg-amber-500',
      location: 'Mumbai',
      jobs: 8,
      verified: false,
      status: 'Pending',
    },
    {
      id: 3,
      name: 'Orbit Logistics',
      gstin: '07AAFCO4421P1Z9',
      badge: 'OL',
      badgeBg: 'bg-slate-200 text-slate-700',
      industry: 'Supply Chain',
      industryDot: 'bg-indigo-500',
      location: 'Delhi NCR',
      jobs: 15,
      verified: true,
      status: 'Approved',
    },
    {
      id: 4,
      name: 'Lotus Health',
      gstin: '36AABCL5512M1Z0',
      badge: 'LH',
      badgeBg: 'bg-purple-100 text-purple-700',
      industry: 'Healthcare & Pharma',
      industryDot: 'bg-emerald-500',
      location: 'Hyderabad',
      jobs: 6,
      verified: false,
      status: 'Pending',
    },
    {
      id: 5,
      name: 'Pixel Forge',
      gstin: '27AABCP7731K1ZW',
      badge: 'PF',
      badgeBg: 'bg-blue-100 text-blue-700',
      industry: 'Gaming & Tech',
      industryDot: null,
      location: 'Pune',
      jobs: 19,
      verified: true,
      status: 'Approved',
    },
    {
      id: 6,
      name: 'QuickFin Capital',
      gstin: '27AABCQ6619L1Z2',
      badge: 'QF',
      badgeBg: 'bg-red-100 text-red-700',
      industry: 'Fintech & Banking',
      industryDot: 'bg-rose-500',
      location: 'Mumbai',
      jobs: 3,
      verified: false,
      status: 'Rejected',
    },
  ]);

  useEffect(() => {
    try {
      const savedEmployers = JSON.parse(window.localStorage.getItem('softkingo-employers') || '[]');
      if (Array.isArray(savedEmployers) && savedEmployers.length) {
        setEmployers((current) => {
          const normalizedSaved = savedEmployers.map((saved) => ({
            badge: saved.name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'EM',
            badgeBg: 'bg-blue-100 text-blue-700',
            industryDot: 'bg-blue-600',
            jobs: 0,
            verified: false,
            status: 'Pending',
            ...saved,
          }));
          const savedIds = new Set(normalizedSaved.map((employer) => String(employer.id)));
          return [...normalizedSaved, ...current.filter((employer) => !savedIds.has(String(employer.id)))];
        });
      }
    } catch {
      // Ignore malformed saved data and keep the directory's built-in entries.
    }
  }, []);

  const handleApprove = (id) => {
    setEmployers((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, status: 'Approved', verified: true } : emp
      )
    );
  };

  const handleReject = (id) => {
    setEmployers((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, status: 'Rejected', verified: false } : emp
      )
    );
  };

  const handleUnverify = (id) => {
    setEmployers((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, verified: false, status: 'Pending' } : emp
      )
    );
  };

  const handleDelete = (id) => {
    setEmployers((current) => current.filter((employer) => employer.id !== id));
    try {
      const savedEmployers = JSON.parse(window.localStorage.getItem('softkingo-employers') || '[]');
      window.localStorage.setItem(
        'softkingo-employers',
        JSON.stringify(savedEmployers.filter((employer) => employer.id !== id))
      );
    } catch {
      // The visible list is still updated if browser storage is unavailable.
    }
  };

  const filteredEmployers = employers.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.gstin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'All' ? true : emp.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Category Path & Top Title */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Employers</h1>
            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
              8,912 Profiles
            </span>
          </div>
        </div>
      </div>

      {/* 4 TOP STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Employers */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Total Employers</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">8,912</div>
          </div>
        </div>

        {/* Card 2: Active Employers */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Active Employers</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">7,420</div>
          </div>
        </div>

        {/* Card 3: Pending Verification */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Pending Verification</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[28px] font-bold text-slate-900 tracking-tight">42</span>
            </div>
          </div>
        </div>

        {/* Card 4: KYC Verified Rate */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-purple-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>KYC Verified Rate</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <div className="text-[28px] font-bold text-slate-900 tracking-tight">94.2%</div>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER & ACTIONS BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative min-w-[280px]">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search employer, GST, company..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-2 shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All statuses</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          <Link to="/employers/new" className="bg-[#2563eb] hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Employer</span>
          </Link>
        </div>
      </div>

      {/* EMPLOYERS DIRECTORY TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-5">COMPANY</th>
                <th className="py-3 px-5">INDUSTRY</th>
                <th className="py-3 px-5">LOCATION</th>
                <th className="py-3 px-5">JOBS</th>
                <th className="py-3 px-5">VERIFIED</th>
                <th className="py-3 px-5">STATUS</th>
                <th className="py-3 px-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredEmployers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    No employers found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredEmployers.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-50/70 transition cursor-pointer" onClick={() => navigate(`/employers/${emp.id}`)}>
                    {/* Company */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${emp.badgeBg}`}>
                          {emp.badge}
                        </div>
                        <div>
                          <Link to={`/employers/${emp.id}`} onClick={(event) => event.stopPropagation()} className="font-semibold text-slate-900 text-sm hover:text-blue-700">{emp.name}</Link>
                          <div className="text-slate-400 text-[11px] font-mono mt-0.5">
                            GSTIN: {emp.gstin}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Industry */}
                    <td className="py-4 px-5 text-slate-700">
                      <div className="flex items-center gap-2">
                        <span>{emp.industry}</span>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-5 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <span>{emp.location}</span>
                      </div>
                    </td>

                    {/* Jobs */}
                    <td className="py-4 px-5">
                      <span className="bg-slate-100 text-slate-700 font-semibold text-xs px-2.5 py-1 rounded-lg">
                        {emp.jobs}
                      </span>
                    </td>

                    {/* Verified */}
                    <td className="py-4 px-5">
                      {emp.verified ? (
                        <span className="bg-[#ecfdf5] text-[#059669] border border-emerald-200/60 font-medium px-2.5 py-1 rounded-full text-[11px] flex items-center gap-1 w-max">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="text-slate-400 font-medium pl-3">—</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-5">
                      {emp.status === 'Approved' && (
                        <span className="bg-[#ecfdf5] text-[#059669] font-semibold text-xs px-2.5 py-1 rounded-lg">
                          Approved
                        </span>
                      )}
                      {emp.status === 'Pending' && (
                        <span className="bg-amber-50 text-amber-700 font-semibold text-xs px-2.5 py-1 rounded-lg">
                          Pending
                        </span>
                      )}
                      {emp.status === 'Rejected' && (
                        <span className="bg-red-50 text-red-700 font-semibold text-xs px-2.5 py-1 rounded-lg">
                          Rejected
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      {emp.status === 'Approved' && (
                        <div className="flex items-center justify-end gap-3">
                          <button
                            onClick={(event) => { event.stopPropagation(); handleUnverify(emp.id); }}
                            className="text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium text-xs"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span>Unverify</span>
                          </button>
                          <button onClick={(event) => { event.stopPropagation(); handleDelete(emp.id); }} className="text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg text-xs transition" title="Delete employer">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      )}

                      {emp.status === 'Pending' && (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={(event) => { event.stopPropagation(); handleApprove(emp.id); }}
                            className="bg-[#ecfdf5] hover:bg-emerald-100 text-[#059669] border border-[#a7f3d0] font-medium px-3 py-1 rounded-xl flex items-center gap-1 transition text-xs shadow-2xs"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={(event) => { event.stopPropagation(); handleReject(emp.id); }}
                            className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-medium px-3 py-1 rounded-xl flex items-center gap-1 transition text-xs shadow-2xs"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>Reject</span>
                          </button>
                          <button onClick={(event) => { event.stopPropagation(); handleDelete(emp.id); }} className="text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg text-xs transition" title="Delete employer">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      )}

                      {emp.status === 'Rejected' && (
                        <div className="flex items-center justify-end gap-3">
                          <button
                            onClick={(event) => { event.stopPropagation(); handleApprove(emp.id); }}
                            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-medium px-3 py-1 rounded-xl flex items-center gap-1 transition text-xs"
                          >
                            <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>Re-evaluate</span>
                          </button>
                          <button
                            onClick={(event) => { event.stopPropagation(); handleDelete(emp.id); }}
                            className="text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg text-xs transition"
                            title="Delete employer"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing <span className="font-semibold text-slate-800">1</span> to{' '}
            <span className="font-semibold text-slate-800">{filteredEmployers.length}</span> of{' '}
            <span className="font-semibold text-slate-800">8,912</span> employers
          </div>

          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 flex items-center justify-center">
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
            <button className="w-auto px-2 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
              1486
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
