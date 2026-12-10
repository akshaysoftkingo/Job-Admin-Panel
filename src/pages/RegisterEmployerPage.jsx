import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Field = ({ label, required, children, hint }) => <label className="block min-w-0"><span className="mb-1 block text-sm font-medium text-slate-700">{label}{required && <b className="text-red-500"> *</b>}</span>{children}{hint && <span className="mt-1 block text-[13px] text-slate-500">{hint}</span>}</label>;
const Input = (props) => <input {...props} className={`w-full mb-3 rounded-lg border border-transparent bg-[#f1f3ff] px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-300 focus:bg-white ${props.className || ''}`} />;
const Section = ({ number, title, description, children, badge }) => <section className="rounded-xl border border-slate-100 bg-white p-4 sm:p-5"><div className="mb-4 flex items-start justify-between gap-3"><div className="flex items-start gap-2"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm">{number}</span><div><h2 className="text-sm font-semibold text-slate-900">{title}</h2><p className="mt-0.5 text-[13px] text-slate-500">{description}</p></div></div>{badge}</div>{children}</section>;
const SideCard = ({ title, children, badge }) => <section className="rounded-xl border border-slate-100 bg-white p-4"><div className="mb-3 flex items-center justify-between gap-2"><h2 className="text-sm font-semibold text-slate-900">{title}</h2>{badge}</div>{children}</section>;

export default function RegisterEmployerPage() {
  const navigate = useNavigate();
  const [branches, setBranches] = useState(['Bengaluru (HQ)', 'Hyderabad', 'Pune', 'Chennai', 'Gurugram']);
  const [newBranch, setNewBranch] = useState('');
  const [logo, setLogo] = useState('');
  const [saved, setSaved] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [toggles, setToggles] = useState([true, true, false]);
  const [plan, setPlan] = useState('Enterprise Unlimited');
  const [docs, setDocs] = useState({ gst: 'GST_Certificate_2024.pdf', pan: 'Corporate_PAN_Infosys.pdf', coi: '' });
  const [summary, setSummary] = useState('Infosys is a global leader in next-generation digital services and consulting. We enable clients in more than 56 countries to navigate their digital transformation. With over four decades of managing the systems and workings of global enterprises, we expertly steer clients through their digital journey powered by cloud and AI.');

  const handleRegister = () => {
    const read = (name) => document.querySelector(`[name="${name}"]`)?.value?.trim() || '';
    const name = read('employer-brand') || read('employer-legal');
    if (!name) {
      document.querySelector('[name="employer-brand"]')?.focus();
      return;
    }
    try {
      const parsed = JSON.parse(window.localStorage.getItem('softkingo-employers') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      const employer = {
        id: `local-${Date.now()}`,
        name,
        legalName: read('employer-legal'),
        gstin: read('employer-gstin') || 'Not provided',
        badge: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
        badgeBg: 'bg-blue-100 text-blue-700',
        industry: read('employer-industry') || 'Other',
        industryDot: 'bg-blue-600',
        location: read('employer-location') || 'Not provided',
        website: read('employer-website'),
        companySize: read('employer-size'),
        companyModel: read('employer-model'),
        foundedYear: read('employer-founded'),
        email: read('employer-email'),
        phone: read('employer-phone'),
        description: read('employer-summary'),
        jobs: 0,
        verified: true,
        status: 'Approved',
      };
      const nextEmployers = [employer, ...existing.filter((item) => String(item.id) !== String(employer.id))];
      window.localStorage.setItem('softkingo-employers', JSON.stringify(nextEmployers));
      setSaved(true);
      navigate('/employers');
    } catch {
      setRegisterError('Employer could not be saved. Check browser storage and try again.');
    }
  };
  const addBranch = () => { const value = newBranch.trim(); if (value && !branches.includes(value)) setBranches((items) => [...items, value]); setNewBranch(''); };

  return <div className="min-h-screen bg-[#f5f6fc] p-3 sm:p-5">
    
    <div className="mx-auto max-w-[1450px]">
      <header className="mb-3 flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 className="mt-1 text-base font-semibold text-slate-900">Register Corporate Employer</h1></div></header>
      {saved && <div className="mb-3 rounded-lg bg-emerald-50 p-2 text-sm text-emerald-800">{`Draft saved. ${saved ? '' : ''}`}{' '}You can continue editing this employer profile.</div>}
      {registerError && <div role="alert" className="mb-3 rounded-lg bg-red-50 p-2 text-sm text-red-700">{registerError}</div>}
      <div className="grid items-start gap-4 xl:grid-cols-1">
        <main className="space-y-4">
          <Section number="▦" title="1. Enterprise Organization Profile" description="Statutory corporate identity, business domain and headcount classification">
            <div className="grid gap-3 sm:grid-cols-2"><Field label="Legal Registered Name" required><Input name="employer-legal" defaultValue="Infosys Technologies Global Ltd" /></Field><Field label="Brand / Trading Name" required><Input name="employer-brand" defaultValue="Infosys" /></Field></div>
            <Field label="Company Visual Trademark & Brand Logo"><div className="flex items-center gap-3 rounded-lg bg-[#f1f3ff] p-3"><div className="flex h-12 w-20 items-center justify-center rounded bg-white text-sm font-semibold text-blue-700">{logo || '✳ Infosys'}</div><div><label className="cursor-pointer rounded-lg bg-blue-700 px-3 py-1.5 text-sm font-semibold text-white">Upload High-Res Logo<input type="file" accept="image/*" className="hidden" onChange={(e) => setLogo(e.target.files?.[0]?.name || '')} /></label><button onClick={() => setLogo('')} className="ml-2 text-[11px] text-slate-500">Remove</button><p className="mt-1 text-[11px] text-slate-500">Supported vectors: SVG, PNG or WEBP (Transparent background suggested, 400×400px min, max 5MB).</p></div></div></Field>
            <div className="grid gap-3 sm:grid-cols-2"><Field label="Primary Corporate Website" required><Input name="employer-website" type="url" defaultValue="https://www.infosys.com" /></Field><Field label="Industry & Primary Sector" required><select name="employer-industry" defaultValue="IT Services & Enterprise Consulting" className="w-full rounded-lg bg-[#f1f3ff] px-3 py-2 text-[13px] outline-none"><option>IT Services &amp; Enterprise Consulting</option><option>Financial Services</option><option>Manufacturing</option><option>Healthcare</option><option>Retail &amp; E-commerce</option></select></Field></div>
            <div className="grid gap-3 sm:grid-cols-3"><Field label="Global Workforce Size" required><Input name="employer-size" defaultValue="10,000+ Employees (Global Enterprise)" /></Field><Field label="Company Model"><Input name="employer-model" defaultValue="Public Listed (NSE/BSE)" /></Field><Field label="Founded Year"><Input name="employer-founded" defaultValue="1981" /></Field></div>
          </Section>

          <Section number="♧" title="2. Corporate Headquarter & Operational Hubs" description="Registered physical addresses and talent delivery branch network">
            <Field label="Registered Headquarters Address" required><Input name="employer-location" defaultValue="Plot No. 44, Electronic City, Hosur Road, Bengaluru, Karnataka" /></Field>
            <div className="grid gap-3 sm:grid-cols-3"><Field label="Country & Jurisdiction"><Input defaultValue="India" /></Field><Field label="State"><Input defaultValue="Karnataka" /></Field><Field label="Postal PIN Code"><Input defaultValue="560100" /></Field></div>
            <Field label="Operational Recruitment Branches (Talent Hubs)"><div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#f1f3ff] p-2">{branches.map((branch) => <button key={branch} onClick={() => setBranches((list) => list.filter((x) => x !== branch))} className="rounded-full bg-white px-2.5 py-1 text-[11px] text-slate-700">{branch} ×</button>)}<div className="flex gap-1"><input value={newBranch} onChange={(e) => setNewBranch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addBranch()} placeholder="Add a branch" className="w-24 bg-transparent px-1 text-[11px] outline-none"/><button onClick={addBranch} className="rounded-full bg-blue-100 px-2 py-1 text-[11px] text-blue-800">+ Add Branch</button></div></div></Field>
            <div className="grid gap-3 sm:grid-cols-2"><Field label="Primary EPABX / Phone"><Input name="employer-phone" type="tel" defaultValue="+91 80 2852 0261" /></Field><Field label="Official Inquiries Domain Email"><Input name="employer-email" type="email" defaultValue="corporate.talent@infosys.com" /></Field></div>
          </Section>

          <Section number="▧" title="3. Statutory Legal & KYC Verification" description="Mandatory GSTIN, PAN, and MCA corporate registration documentation">
            <div className="grid gap-3 sm:grid-cols-3"><Field label="GSTIN Number"><Input name="employer-gstin" defaultValue="29AAAC1481BR1ZN" /></Field><Field label="Corporate PAN"><Input defaultValue="AAACT1481R" /></Field><Field label="Certificate of Incorporation (CIN)"><Input defaultValue="L85110KA1981PLC013115" /></Field></div>
            <div className="grid gap-2 sm:grid-cols-3">{[['gst', 'GST Certificate', '1.8 MB · Signed Copy'], ['pan', 'Corporate PAN', '840 KB · Verified'], ['coi', 'Incorporation Certificate', 'Drag & drop PDF or scan']].map(([key, icon, title, caption]) => <div key={key} className="rounded-xl bg-[#f1f3ff] p-3"><div className="flex items-center justify-between"><span className="text-blue-700">{icon}</span><span className={`rounded-full px-2 py-0.5 text-[10px] ${docs[key] ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-700'}`}>{docs[key] ? 'Uploaded' : 'Pending'}</span></div><p className="mt-2 truncate text-sm font-medium">{docs[key] || title}</p><p className="text-[11px] text-slate-400">{docs[key] ? caption : title}</p><label className="mt-2 block cursor-pointer text-[11px] text-blue-700">{docs[key] ? 'Upload files' : 'Choose File'}<input type="file" accept=".pdf,.png,.jpg" className="hidden" onChange={(e) => setDocs((old) => ({ ...old, [key]: e.target.files?.[0]?.name || '' }))} /></label></div>)}</div>
          </Section>

          <Section number="♙" title="4. Primary Administrator & Recruiter Owner" description="Root administrator with authority to provision sub-recruiters and post jobs">
            <div className="grid gap-3 sm:grid-cols-2"><Field label="Contact Person Full Name" required><Input defaultValue="Aakash Singhania" /></Field><Field label="Official Designation / Title" required><Input defaultValue="VP of Talent Acquisition & HR Ops" /></Field><Field label="Direct Corporate Email Address" required><Input type="email" defaultValue="aakash.singhania@infosys.com" hint="● Verified corporate domain @infosys.com matches web portal" /></Field><Field label="Mobile Number (OTP Verification)"><Input type="tel" defaultValue="+91 98450 11223" hint="Direct SMS dispatch for administrative security alerts" /></Field></div>
          </Section>

          <Section number="▤" title="5. Company Overview & Public Presence" description="Public candidate-facing brand pitch, career storytelling and social profile URLs">
            <Field label="Executive Summary & Employer Value Proposition (EVP)"><textarea name="employer-summary" value={summary} onChange={(e) => setSummary(e.target.value)} maxLength={1000} rows={5} className="w-full rounded-lg bg-[#f1f3ff] p-3 text-[13px] leading-relaxed outline-none focus:bg-white focus:ring-1 focus:ring-blue-300"/><span className="mt-1 block text-right text-[11px] text-slate-400">{summary.length} / 1000 characters</span></Field>
            <div className="grid gap-3 sm:grid-cols-3"><Field label="LinkedIn Company Page"><Input defaultValue="https://linkedin.com/company/infosys" /></Field><Field label="Twitter / X Handle"><Input defaultValue="https://x.com/Infosys" /></Field><Field label="Glassdoor Profile"><Input defaultValue="https://glassdoor.co.in/Overview" /></Field></div>
          </Section>
        </main>
      </div>
      <footer className="mt-4 flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-end">
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button onClick={() => navigate('/employers')} className="px-3 py-2 text-sm text-slate-600">Cancel</button>
          <button onClick={handleRegister} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Register &amp; Verify Employer</button>
        </div>
      </footer>
    </div>
  </div>;
}
