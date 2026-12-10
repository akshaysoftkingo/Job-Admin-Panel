import React, { useState } from 'react';

export default function RolesPermissionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [saved, setSaved] = useState(false);

  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Super Admin',
      badge: 'System Core',
      badgeType: 'blue',
      description: 'Unrestricted full access across all enterprise console modules and root configuration.',
      assigned: '2 Admins Assigned',
      extra: 'Root Key Holder',
      isLocked: true,
      permissions: {
        jobs: { enabled: true, label: 'Full', locked: true },
        employers: { enabled: true, label: 'Full', locked: true },
        jobSeekers: { enabled: true, label: 'Full', locked: true },
        payments: { enabled: true, label: 'Full', locked: true },
        settings: { enabled: true, label: 'Full', locked: true },
      },
    },
    {
      id: 2,
      name: 'Job Moderator',
      badge: 'Operations',
      badgeType: 'indigo',
      description: 'Moderates, approves, rejects, and features job postings and employer verifications.',
      assigned: '8 Admins Assigned',
      permissions: {
        jobs: { enabled: true, label: 'Read/Write' },
        employers: { enabled: true, label: 'Read/Write' },
        jobSeekers: { enabled: false, label: 'No Access' },
        payments: { enabled: false, label: 'No Access' },
        settings: { enabled: false, label: 'No Access' },
      },
    },
    {
      id: 3,
      name: 'Support Agent',
      badge: 'Support',
      badgeType: 'slate',
      description: 'Assists job seekers, reviews flagged candidate profiles, and manages tickets.',
      assigned: '5 Admins Assigned',
      permissions: {
        jobs: { enabled: false, label: 'No Access' },
        employers: { enabled: false, label: 'No Access' },
        jobSeekers: { enabled: true, label: 'Read/Write' },
        payments: { enabled: false, label: 'No Access' },
        settings: { enabled: false, label: 'No Access' },
      },
    },
    {
      id: 4,
      name: 'Finance Admin',
      badge: 'Finance',
      badgeType: 'amber',
      description: 'Audits employer invoices, Razorpay transactions, GST invoicing, and refunds.',
      assigned: '3 Admins Assigned',
      permissions: {
        jobs: { enabled: false, label: 'No Access' },
        employers: { enabled: true, label: 'Read/Write' },
        jobSeekers: { enabled: false, label: 'No Access' },
        payments: { enabled: true, label: 'Read/Write' },
        settings: { enabled: false, label: 'No Access' },
      },
    },
  ]);

  const handleToggle = (roleId, moduleKey) => {
    setRoles((prev) =>
      prev.map((r) => {
        if (r.id !== roleId) return r;
        if (r.permissions[moduleKey].locked) return r;

        const currentVal = r.permissions[moduleKey].enabled;
        return {
          ...r,
          permissions: {
            ...r.permissions,
            [moduleKey]: {
              ...r.permissions[moduleKey],
              enabled: !currentVal,
              label: !currentVal ? 'Read/Write' : 'No Access',
            },
          },
        };
      })
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const filteredRoles = roles.filter(
    (r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6">
      {/* Category Tag & Header */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Roles & Access Permissions</h1>
          </div>
        </div>
      </div>

      {/* 4 STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Admin Accounts</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <span className="text-[28px] font-bold text-slate-900 tracking-tight">18</span>
              <span className="text-xs text-slate-500">users</span>
              <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                Active
              </span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Across 4 departments</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Active Roles</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">4 Defined Roles</div>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold">
              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded">1 System Locked</span>
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">3 Custom</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Security Policy</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">RBAC v2.4</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Enterprise Strict Compliant</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Delegation Depth</span>
            <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded">
              100% HEALTH
            </span>
          </div>
          <div className="mt-4">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">Zero Violations</div>
            <div className="text-[11px] text-slate-400 mt-1">Last audited 3 hours ago</div>
          </div>
        </div>
      </div>

      {/* PERMISSION MATRIX TABLE CARD */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Permission Matrix</h3>
              <p className="text-xs text-slate-400 mt-0.5">Configure granular access by module. Changes apply at next credential check.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative min-w-[240px]">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search roles or modules..."
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              />
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto mt-6">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-5 w-1/3">ROLE & DESCRIPTION</th>
                <th className="py-3 px-4 text-center">JOBS</th>
                <th className="py-3 px-4 text-center">EMPLOYERS</th>
                <th className="py-3 px-4 text-center">JOB SEEKERS</th>
                <th className="py-3 px-4 text-center">PAYMENTS</th>
                <th className="py-3 px-4 text-center">SETTINGS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredRoles.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70 transition">
                  {/* Role Name & Meta */}
                  <td className="py-5 px-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{r.name}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${r.badgeType === 'blue'
                            ? 'bg-blue-100 text-blue-800'
                            : r.badgeType === 'indigo'
                              ? 'bg-indigo-100 text-indigo-800'
                              : r.badgeType === 'amber'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-700'
                          }`}>
                          {r.badge}
                        </span>
                      </div>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">{r.description}</p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
                        <span className="flex items-center gap-1">
                          <span>👥</span>
                          <span>{r.assigned}</span>
                        </span>
                        {r.extra && (
                          <span className="flex items-center gap-1 text-slate-600 font-medium">
                            <span>🔑</span>
                            <span>{r.extra}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Modules: Jobs, Employers, Job Seekers, Payments, Settings */}
                  {['jobs', 'employers', 'jobSeekers', 'payments', 'settings'].map((mod) => {
                    const perm = r.permissions[mod];
                    return (
                      <td key={mod} className="py-5 px-4 text-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <button
                            onClick={() => handleToggle(r.id, mod)}
                            disabled={perm.locked}
                            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${perm.enabled ? 'bg-[#2563eb]' : 'bg-slate-200'
                              } ${perm.locked ? 'cursor-not-allowed opacity-90' : 'cursor-pointer'}`}
                          >
                            <div
                              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 flex items-center justify-center ${perm.enabled ? 'translate-x-5' : 'translate-x-0'
                                }`}
                            >
                              {perm.locked && (
                                <svg className="w-2.5 h-2.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                          </button>
                          <span className={`text-[11px] font-semibold ${perm.enabled ? 'text-blue-700' : 'text-slate-400'
                            }`}>
                            {perm.label}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Security Policy Notice Bar */}
        <div className="pt-6 mt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Security Policy Notice: Changes to permissions will force active sessions for affected roles to re-authenticate immediately.</span>
          </div>

          <div className="flex items-center gap-1.5 text-emerald-600 font-semibold shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>HMAC Signature Verified</span>
          </div>
        </div>
      </div>

      {/* BOTTOM ACTIONS BAR */}
      <div className="rounded-2xl shadow-2xs p-5 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4">
        <div className="flex items-center gap-3 self-end sm:self-auto">
          <button
            onClick={handleSave}
            className="bg-[#2563eb] hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition"
          >
            <span>{saved ? 'Saved Permissions!' : 'Save Permissions'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
