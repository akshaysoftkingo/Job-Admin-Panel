import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function JobSeekersPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [expFilter, setExpFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: 'Aarav Mehta',
      email: 'aarav.m@gmail.com',
      avatar: 'AM',
      avatarBg: 'bg-blue-100 text-blue-700',
      role: 'Senior React Developer',
      company: 'Infosys Ltd.',
      location: 'Bengaluru',
      experience: '5.4 yrs',
      joined: '14 Oct 2026',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Sneha Iyer',
      email: 'sneha.iyer@swiggy.in',
      avatar: 'SI',
      avatarBg: 'bg-amber-100 text-amber-800',
      role: 'Product Designer',
      company: 'Swiggy',
      location: 'Bengaluru',
      experience: '4.0 yrs',
      joined: '18 Oct 2026',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Rohit Sharma',
      email: 'rohit.sharma@tcs.com',
      avatar: 'RS',
      avatarBg: 'bg-red-100 text-red-700',
      role: 'Technical Lead',
      company: 'Tata Consultancy Services',
      location: 'Mumbai',
      experience: '8.2 yrs',
      joined: '22 Oct 2026',
      status: 'Inactive',
    },
    {
      id: 4,
      name: 'Priya Nair',
      email: 'priya.nair@wipro.com',
      avatar: 'PN',
      avatarBg: 'bg-blue-100 text-blue-700',
      role: 'Cloud Architect',
      company: 'Wipro Technologies',
      location: 'Hyderabad',
      experience: '6.5 yrs',
      joined: '28 Oct 2026',
      status: 'Active',
    },
    {
      id: 5,
      name: 'Imran Qureshi',
      email: 'imran.q@flipkart.com',
      avatar: 'IQ',
      avatarBg: 'bg-slate-200 text-slate-700',
      role: 'Full Stack Engineer',
      company: 'Flipkart',
      location: 'Delhi NCR',
      experience: '3.5 yrs',
      joined: '02 Nov 2026',
      status: 'Active',
    },
    {
      id: 6,
      name: 'Kavya Reddy',
      email: 'kavya.reddy@amazon.in',
      avatar: 'KR',
      avatarBg: 'bg-red-100 text-red-700',
      role: 'HR Business Partner',
      company: 'Amazon India',
      location: 'Hyderabad',
      experience: '7.0 yrs',
      joined: '05 Nov 2026',
      status: 'Inactive',
    },
    {
      id: 7,
      name: 'Vikram Singh',
      email: 'vikram.singh@jio.ril.com',
      avatar: 'VS',
      avatarBg: 'bg-purple-100 text-purple-700',
      role: 'Data Scientist',
      company: 'Reliance Jio',
      location: 'Mumbai',
      experience: '4.8 yrs',
      joined: '09 Nov 2026',
      status: 'Active',
    },
    {
      id: 8,
      name: 'Ananya Das',
      email: 'ananya.das@nykaa.com',
      avatar: 'AD',
      avatarBg: 'bg-blue-100 text-blue-700',
      role: 'Marketing Specialist',
      company: 'Nykaa',
      location: 'Pune',
      experience: '2.9 yrs',
      joined: '12 Nov 2026',
      status: 'Active',
    },
  ]);

  useEffect(() => {
    try {
      const savedProfiles = JSON.parse(window.localStorage.getItem('softkingo-job-seeker-profiles') || '[]');
      if (Array.isArray(savedProfiles) && savedProfiles.length) {
        setCandidates((current) => current.map((candidate) => {
          const saved = savedProfiles.find((profile) => String(profile.id) === String(candidate.id));
          return saved ? {
            ...candidate,
            name: saved.name || candidate.name,
            role: saved.role || candidate.role,
            company: saved.company || candidate.company,
            location: saved.location || candidate.location,
            experience: saved.experience || candidate.experience,
            avatar: (saved.name || candidate.name).split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
          } : candidate;
        }));
      }
    } catch {
      // Keep the directory's original candidate data if saved profile data is invalid.
    }
  }, []);

  const toggleStatus = (id) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' }
          : c
      )
    );
  };

  const handleDelete = (id) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  };

  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'All' ? true : c.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesLocation =
      locationFilter === 'All' ? true : c.location.toLowerCase() === locationFilter.toLowerCase();
    const expValue = parseFloat(c.experience);
    let matchesExp = true;
    if (expFilter !== 'All') {
      if (expFilter === 'entry') {
        matchesExp = expValue >= 0 && expValue <= 2;
      } else if (expFilter === 'mid') {
        matchesExp = expValue > 2 && expValue <= 5;
      } else if (expFilter === 'senior') {
        matchesExp = expValue > 5;
      }
    }
    return matchesSearch && matchesStatus && matchesLocation && matchesExp;
  });

  return (
    <div className="p-8 space-y-6">

      {/* HEADER & ACTIONS */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Job seekers</h1>
          <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
            1,28,430 Profiles
          </span>
        </div>
      </div>

      {/* 4 TOP STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Talent Pool */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Total Job seekers</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">1,28,430</div>
          </div>
        </div>

        {/* Active Seekers */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Active Seekers</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">1,19,820</div>
          </div>
        </div>

        {/* Inactive / Flagged */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-red-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Inactive / Flagged</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">2,410</div>
          </div>
        </div>

        {/* Verified Resumes */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-purple-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>Verified Resumes</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">94.8%</div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[280px]">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candidate name, email, skill..."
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
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={expFilter}
            onChange={(e) => setExpFilter(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-2 shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Experience</option>
            <option value="entry">0-2 yrs</option>
            <option value="mid">3-5 yrs</option>
            <option value="senior">5+ yrs</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-xs rounded-xl px-3 py-2 shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Locations</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Delhi NCR">Delhi NCR</option>
            <option value="Pune">Pune</option>
          </select>
        </div>

        {/* View Layout Toggle */}
        {/* <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl shadow-2xs self-start lg:self-auto">
          <button className="p-1.5 rounded-lg bg-slate-100 text-slate-700" title="Table View">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700" title="Grid View">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
        </div> */}
      </div>

      {/* TALENT POOL TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-5">NAME</th>
                <th className="py-3 px-5">CURRENt PR</th>
                <th className="py-3 px-5">LOCATION</th>
                <th className="py-3 px-5">EXPERIENCE</th>
                <th className="py-3 px-5">JOINED</th>
                <th className="py-3 px-5">STATUS</th>
                <th className="py-3 px-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredCandidates.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70 transition cursor-pointer" onClick={() => navigate(`/job-seekers/${c.id}`)}>
                  {/* Name */}
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${c.avatarBg}`}>
                        {c.avatar}
                      </div>
                      <div>
                        <Link to={`/job-seekers/${c.id}`} onClick={(event) => event.stopPropagation()} className="font-semibold text-slate-900 text-sm hover:text-blue-700">{c.name}</Link>
                        <div className="text-slate-400 text-[11px] mt-0.5">{c.email}</div>
                      </div>
                    </div>
                  </td>

                  {/* Current Role */}
                  <td className="py-4 px-5">
                    <div className="font-semibold text-slate-900">{c.role}</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">{c.company}</div>
                  </td>

                  {/* Location */}
                  <td className="py-4 px-5 text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <span>{c.location}</span>
                    </div>
                  </td>

                  {/* Experience */}
                  <td className="py-4 px-5 font-medium text-slate-800">
                    {c.experience}
                  </td>

                  {/* Joined */}
                  <td className="py-4 px-5 text-slate-500 whitespace-nowrap">
                    {c.joined}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-5">
                    {c.status === 'Active' ? (
                      <span className="bg-emerald-50 text-emerald-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    ) : (
                      <span className="bg-red-50 text-red-700 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 w-max">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        Inactive
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/job-seekers/${c.id}/edit`}
                        onClick={(event) => event.stopPropagation()}
                        className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
                      >
                        Edit
                      </Link>
                      {c.status === 'Active' ? (
                        <button
                          onClick={(event) => { event.stopPropagation(); toggleStatus(c.id); }}
                          className="bg-red-50 hover:bg-red-100 text-red-600 font-medium px-2.5 py-1 rounded-lg text-xs transition"
                        >
                          Inactive
                        </button>
                      ) : (
                        <button
                          onClick={(event) => { event.stopPropagation(); toggleStatus(c.id); }}
                          className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-medium px-2.5 py-1 rounded-lg text-xs transition"
                        >
                          Activate
                        </button>
                      )}

                      <button
                        onClick={(event) => { event.stopPropagation(); handleDelete(c.id); }}
                        className="text-red-400 hover:text-red-500 p-1"
                        title="Delete candidate"
                      >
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

        {/* Table Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing <span className="font-semibold text-slate-800">1</span> to{' '}
            <span className="font-semibold text-slate-800">{filteredCandidates.length}</span> of{' '}
            <span className="font-semibold text-slate-800">1,28,430</span> job seekers
          </div>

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
              16054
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
