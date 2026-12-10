import React from 'react';

export default function PlaceholderPage({ title }) {
  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-12 text-center max-w-xl mx-auto my-12">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
        <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto">
          This section is part of the Softkingo Recruitment Console management suite and telemetry module.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button className="bg-[#2563eb] text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xs">
            Manage {title}
          </button>
        </div>
      </div>
    </div>
  );
}
