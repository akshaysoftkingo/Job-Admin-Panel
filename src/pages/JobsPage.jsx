import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function JobsPage({ onPendingCountChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: 'Senior DevOps Engineer',
      company: 'Zentra Systems',
      category: 'IT Software',
      location: 'Bengaluru (Hybrid)',
      locationType: 'pin',
      salary: '₹28-34 LPA',
      apps: 142,
      status: 'Pending',
      starred: false,
    },
    {
      id: 2,
      title: 'Area Sales Manager',
      company: 'Bharat Retail Co.',
      category: 'Sales & Marketing',
      location: 'Mumbai (On-site)',
      locationType: 'building',
      salary: '₹12-16 LPA',
      apps: 86,
      status: 'Pending',
      starred: false,
    },
    {
      id: 3,
      title: 'Full Stack React Lead',
      company: 'Pixel Forge',
      category: 'IT Software',
      location: 'Hyderabad (Remote)',
      locationType: 'globe',
      salary: '₹24-30 LPA',
      apps: 215,
      status: 'Pending',
      starred: false,
    },
    {
      id: 4,
      title: 'Lead Cloud Architect',
      company: 'Tata Consultancy Services',
      category: 'IT Software',
      location: 'Bengaluru',
      locationType: 'pin',
      salary: '₹32-40 LPA',
      apps: 320,
      status: 'Live',
      starred: true,
    },
    {
      id: 5,
      title: 'Growth Marketing Manager',
      company: 'Nykaa',
      category: 'Sales & Marketing',
      location: 'Delhi NCR',
      locationType: 'pin',
      salary: '₹18-22 LPA',
      apps: 194,
      status: 'Live',
      starred: false,
    },
    {
      id: 6,
      title: 'Senior Product Designer',
      company: 'Swiggy',
      category: 'Design',
      location: 'Bengaluru',
      locationType: 'pin',
      salary: '₹25-32 LPA',
      apps: 410,
      status: 'Live',
      starred: false,
    },
    {
      id: 7,
      title: 'Quantitative Risk Analyst',
      company: 'QuickFin Capital',
      category: 'Finance',
      location: 'Mumbai',
      locationType: 'pin',
      salary: '₹15-20 LPA',
      apps: 12,
      status: 'Rejected',
      starred: false,
    },
    {
      id: 8,
      title: 'Warehouse Operations Lead',
      company: 'Orbit Logistics',
      category: 'Logistics',
      location: 'Pune',
      locationType: 'pin',
      salary: '₹8-11 LPA',
      apps: 98,
      status: 'Closed',
      starred: false,
    },
  ]);

  useEffect(() => {
    try {
      const savedJobs = JSON.parse(window.localStorage.getItem('softkingo-jobs') || '[]');
      if (Array.isArray(savedJobs) && savedJobs.length) {
        const normalizedSavedJobs = savedJobs.map((job) => ({
          ...job,
          apps: job.apps ?? job.applicants ?? 0,
          status: job.status === 'Active' ? 'Live' : job.status,
        }));
        setJobs((current) => {
          const updatedCurrent = current.map((job) => {
            const saved = normalizedSavedJobs.find((item) => String(item.id) === String(job.id));
            return saved ? { ...job, ...saved } : job;
          });
          return [
            ...normalizedSavedJobs.filter((saved) => !current.some((job) => String(job.id) === String(saved.id))),
            ...updatedCurrent,
          ];
        });
      }
    } catch {
      // Keep the built-in jobs if browser storage contains invalid data.
    }
  }, []);

  const handleApprove = (id) => {
    setJobs((prev) => {
      const updated = prev.map((j) => (j.id === id ? { ...j, status: 'Live' } : j));
      const pendingCount = updated.filter((j) => j.status === 'Pending').length;
      if (onPendingCountChange) onPendingCountChange(pendingCount);
      return updated;
    });
  };

  const handleReject = (id) => {
    setJobs((prev) => {
      const updated = prev.map((j) => (j.id === id ? { ...j, status: 'Rejected' } : j));
      const pendingCount = updated.filter((j) => j.status === 'Pending').length;
      if (onPendingCountChange) onPendingCountChange(pendingCount);
      return updated;
    });
  };

  const handleClose = (id) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: 'Closed' } : j))
    );
  };

  const handleReopen = (id) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: 'Live' } : j))
    );
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      categoryFilter === 'All' ? true : job.category === categoryFilter;
    const matchesStat =
      statusFilter === 'All' ? true : job.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesCat && matchesStat;
  });

  const pendingCount = jobs.filter((j) => j.status === 'Pending').length;

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Jobs</h1>
        <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
          14,306 Postings
        </span>
      </div>
      {/* 4 TOP METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Postings */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400" />
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Total Postings</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">14,306</div>
          </div>
        </div>

        {/* Card 2: Live Jobs */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Live Jobs</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">12,840</div>
          </div>
        </div>

        {/* Card 3: Pending Moderation */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Pending Jobs</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">{pendingCount}</div>
          </div>
        </div>

        {/* Card 4: Expiring Soon */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-red-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Expiring Soon</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">184</div>
          </div>
        </div>
      </div>

      {/* FILTER & ACTIONS BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search jobs, company, role..."
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              />
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Dropdown */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-2 shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Categories</option>
              <option value="IT Software">IT Software</option>
              <option value="Sales & Marketing">Sales & Marketing</option>
              <option value="Design">Design</option>
              <option value="Finance">Finance</option>
              <option value="Logistics">Logistics</option>
            </select>

            {/* Status Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-2 shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Live">Live</option>
              <option value="Rejected">Rejected</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          <Link to="/jobs/new" className="bg-[#2563eb] hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Job</span>
          </Link>
        </div>
      </div>

      {/* JOBS TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-5">JOB & COMPANY</th>
                <th className="py-3 px-5">INDUSTRY</th>
                <th className="py-3 px-5">LOCATION</th>
                <th className="py-3 px-2">SALARY (LPA)</th>
                <th className="py-3 px-5">APPLICANTS</th>
                <th className="py-3 px-5">STATUS</th>
                <th className="py-3 px-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    No jobs found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/70 transition">
                    {/* Job & Company */}
                    <td className="py-4 px-5">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Link to={`/jobs/${job.id}`} className="font-semibold text-slate-900 text-sm hover:text-blue-700">{job.title}</Link>
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5">{job.company}</div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-5">
                      <span className="text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">
                        {job.category}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-2 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <span>{job.location}</span>
                      </div>
                    </td>

                    {/* Salary */}
                    <td className="py-4 px-2">
                      <span className="font-semibold text-slate-900">{job.salary}</span>
                    </td>

                    {/* Apps */}
                    <td className="py-4 px-5">
                      <span className="bg-slate-100 font-semibold text-xs px-2 py-0.5 rounded-md">
                        {job.apps ?? job.applicants ?? 0}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-5">
                      {job.status === 'Pending' && (
                        <span className="bg-amber-50 text-amber-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                          Pending
                        </span>
                      )}
                      {job.status === 'Live' && (
                        <span className="bg-emerald-50 text-emerald-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                          Live
                        </span>
                      )}
                      {job.status === 'Rejected' && (
                        <span className="bg-red-50 text-red-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                          Rejected
                        </span>
                      )}
                      {job.status === 'Closed' && (
                        <span className="bg-slate-100 text-slate-600 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                          Closed
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                      {job.status === 'Pending' && (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleApprove(job.id)}
                            className="bg-[#ecfdf5] hover:bg-emerald-100 text-[#059669] border border-[#a7f3d0] font-medium px-3 py-1 rounded-xl flex items-center gap-1 transition text-xs shadow-2xs"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => handleReject(job.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-medium px-3 py-1 rounded-xl flex items-center gap-1 transition text-xs shadow-2xs"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>Reject</span>
                          </button>
                        </div>
                      )}

                      {job.status === 'Live' && (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleClose(job.id)}
                            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-medium px-3 py-1 rounded-xl transition text-xs"
                          >
                            Close
                          </button>
                        </div>
                      )}

                      {job.status === 'Rejected' && (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleReopen(job.id)}
                            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-xs"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>Reopen</span>
                          </button>
                        </div>
                      )}

                      {job.status === 'Closed' && (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleReopen(job.id)}
                            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-xs"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>Reopen</span>
                          </button>
                        </div>
                      )}
                      </div>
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
            <span className="font-semibold text-slate-800">{filteredJobs.length}</span> of{' '}
            <span className="font-semibold text-slate-800">14,306</span> jobs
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
              1788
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
