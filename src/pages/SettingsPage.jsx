import React, { useState } from 'react';

export default function SettingsPage() {
  const [portalName, setPortalName] = useState('Softkingo Jobs India Enterprise');
  const [timeZone, setTimeZone] = useState('Asia/Kolkata (IST +05:30)');
  const [supportEmail, setSupportEmail] = useState('support@softkingojobs.com');
  const [moderationPolicy, setModerationPolicy] = useState('Require admin approval (Strict KYC)');
  const [currency, setCurrency] = useState('₹ INR (Indian Rupee)');
  const [paymentGateway, setPaymentGateway] = useState('Razorpay Enterprise Suite (Active)');
  const [twoFactor, setTwoFactor] = useState(true);
  const [mcaValidation, setMcaValidation] = useState(true);
  const [aiScam, setAiScam] = useState(true);
  const [appLimit, setAppLimit] = useState('25 applications / day');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-8 space-y-6">

      {/* Category Tag & Header */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Site Settings & System Configuration</h1>
          </div>
        </div>
      </div>

      {/* 2 COLUMNS: CONFIG FORM + TOPOLOGY SIDEBAR */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column (2 Cards) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Site Settings */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-7">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h3 className="font-bold text-slate-900 text-sm">Site Settings</h3>
              </div>
            </div>

            {/* Form Fields 2x3 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 text-xs">
              {/* Field 1: Portal Name */}
              <div>
                <div className="flex items-center justify-between font-semibold text-slate-700">
                  <label>Portal Name</label>
                </div>
                <input
                  type="text"
                  value={portalName}
                  onChange={(e) => setPortalName(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                />
              </div>

              {/* Field 2: Time Zone */}
              <div>
                <div className="flex items-center justify-between font-semibold text-slate-700">
                  <label>Time Zone</label>
                </div>
                <input
                  type="text"
                  value={timeZone}
                  onChange={(e) => setTimeZone(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                />
              </div>

              {/* Field 3: Support Email */}
              <div>
                <div className="flex items-center justify-between font-semibold text-slate-700">
                  <label>Support Email</label>
                </div>
                <input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                />
              </div>

              {/* Field 4: New Job Moderation Policy */}
              <div>
                <div className="flex items-center justify-between font-semibold text-slate-700">
                  <label>New Job Moderation Policy</label>
                </div>
                <select
                  value={moderationPolicy}
                  onChange={(e) => setModerationPolicy(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                >
                  <option>Require admin approval (Strict KYC)</option>
                  <option>Auto-approve verified partners</option>
                  <option>Post without screening</option>
                </select>
              </div>

              {/* Field 5: Default Currency */}
              <div>
                <div className="flex items-center justify-between font-semibold text-slate-700">
                  <label>Default Currency</label>
                </div>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                >
                  <option>₹ INR (Indian Rupee)</option>
                  <option>$ USD (US Dollar)</option>
                  <option>€ EUR (Euro)</option>
                </select>
              </div>

              {/* Field 6: Payment Gateway Provider */}
              <div>
                <div className="flex items-center justify-between font-semibold text-slate-700">
                  <label>Payment Gateway Provider</label>
                </div>
                <select
                  value={paymentGateway}
                  onChange={(e) => setPaymentGateway(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                >
                  <option>Razorpay Enterprise Suite (Active)</option>
                  <option>Stripe Global Connect</option>
                  <option>Cashfree Gateway</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card 2: Security & Access Protocols */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-7 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 className="font-bold text-slate-900 text-sm">Security & Access Protocols</h3>
              </div>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <p className="text-xs text-slate-400 -mt-2">Governance gates, employer validation pipelines, and fair usage constraints.</p>

            <div className="space-y-4 pt-2 text-xs">
              {/* Toggle 1: 2FA */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-800">Enforce Two-Factor Authentication (2FA) for all Admin roles</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    Mandatory TOTP authenticator prompt upon elevated system console access.
                  </div>
                </div>
                <button
                  onClick={() => setTwoFactor(!twoFactor)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${twoFactor ? 'bg-[#2563eb]' : 'bg-slate-300'
                    }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${twoFactor ? 'translate-x-5' : 'translate-x-0'
                      }`}
                  />
                </button>
              </div>

              {/* Toggle 2: MCA & GSTIN */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <div className="font-semibold text-slate-800">Automated MCA & GSTIN validation for corporate employers</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    Cross-queries Ministry of Corporate Affairs and GST registry on new recruiter registration.
                  </div>
                </div>
                <button
                  onClick={() => setMcaValidation(!mcaValidation)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${mcaValidation ? 'bg-[#2563eb]' : 'bg-slate-300'
                    }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${mcaValidation ? 'translate-x-5' : 'translate-x-0'
                      }`}
                  />
                </button>
              </div>

              {/* Toggle 3: AI Anti-Scam */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <div className="font-semibold text-slate-800">AI anti-scam screen on initial job submission</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    Natural language model checks for fee requests, phishing URLs, and fraudulent telecaller patterns.
                  </div>
                </div>
                <button
                  onClick={() => setAiScam(!aiScam)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${aiScam ? 'bg-[#2563eb]' : 'bg-slate-300'
                    }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${aiScam ? 'translate-x-5' : 'translate-x-0'
                      }`}
                  />
                </button>
              </div>

              {/* Limit input */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-slate-100">
                <div>
                  <div className="font-semibold text-slate-800">Daily Candidate Application Limit per User</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    Curtails bot spamming and automated script submissions across job listings.
                  </div>
                </div>
                <div className="w-48 shrink-0">
                  <input
                    type="text"
                    value={appLimit}
                    onChange={(e) => setAppLimit(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Environment Topology & Compliance */}
        {/* <div className="space-y-6"> */}
        {/* Card 1: Environment Topology */}
        {/* <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">Environment Topology</h3>
              <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded">
                IN-MUMBAI-1
              </span>
            </div>

            <div className="space-y-3.5 mt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <span>🗄️</span>
                  <span>Primary Shard</span>
                </span>
                <span className="font-bold text-slate-900">PostgreSQL 16 High-Avail</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <span>⚡</span>
                  <span>Cache Invalidation</span>
                </span>
                <span className="font-bold text-slate-900">Redis 7 Cluster</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <span>🔍</span>
                  <span>Candidate Index</span>
                </span>
                <span className="font-bold text-slate-900">OpenSearch (2.4M Resumes)</span>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-slate-700">System Resource Footprint</span>
                  <span className="text-blue-600 font-bold">42% Allocated</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '42%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
                  <span>Memory: 16.8 / 40 GB</span>
                  <span>Latency: 14ms (p99)</span>
                </div>
              </div>
            </div>
          </div> */}

        {/* Card 2: Regulatory Compliance */}
        {/* <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm mb-2">
              <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Regulatory Compliance</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Platform configurations adhere to the Digital Personal Data Protection Act (DPDPA 2023) and ISO/IEC 27001 operational standards.
            </p>

            <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-700">
              <span className="bg-slate-100 px-2.5 py-1 rounded-md">DPDPA 2023 Ready</span>
              <span className="bg-slate-100 px-2.5 py-1 rounded-md">SOC 2 Type II</span>
              <span className="bg-slate-100 px-2.5 py-1 rounded-md">PCI-DSS SAQ-A</span>
            </div>
          </div> */}

        {/* Card 3: Changelog */}
        {/* <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-5 flex items-center justify-between text-xs cursor-pointer hover:border-blue-200 transition">
            <div className="flex items-center gap-2.5">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <span className="font-bold text-slate-800 block">Configuration Changelog</span>
                <span className="text-[11px] text-slate-400">14 revisions logged this month</span>
              </div>
            </div>
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </div> */}
        {/* </div> */}
      </div>

      {/* BOTTOM ACTIONS BAR */}
      <div className="shadow-2xs p-5 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4">
        <div className="flex items-center gap-3 self-end sm:self-auto">
          <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-semibold shadow-2xs">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-[#2563eb] hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition"
          >
            <span>{saved ? 'Saved Changes' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
