import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

const NOTICE_PERIODS = [
  { label: "Immediate Joiner (<15days)", value: "immediate" },
  { label: "Max 30 Days (Standard)", value: "30days" },
  { label: "60 Days (Buyout Eligible)", value: "60days" },
  { label: "90 Days (Not Preferred)", value: "90days" },
];

const SKILLS_LIST = [
  "React.js", "Node.js", "TypeScript", "PostgreSQL", "AWS",
  "TailwindCSS", "REST APIs", "GraphQL", "Redis", "Docker",
];

const AUDIT_LOG = [
  { who: "Paras (Lead Admin)", action: "Updated salary range from ₹16L–₹24L to ₹18L–₹26L", time: "Today, 11:22 AM" },
  { who: "Paras (Lead Admin)", action: "Added Redis and Docker to required skills", time: "Today, 10:48 AM" },
  { who: "System", action: "Auto-renewed listing for 30 days", time: "Jun 11, 2026 · 12:00 AM" },
];

export default function EditJobPage() {
  const navigate = useNavigate();
  const routeLocation = useLocation();
  const { id } = useParams();
  let savedJobs = [];
  try {
    savedJobs = JSON.parse(window.localStorage.getItem('softkingo-jobs') || '[]');
  } catch {
    savedJobs = [];
  }
  const selectedJob = savedJobs.find((job) => String(job.id) === String(id)) || routeLocation.state?.job;
  const [toast, setToast] = useState(false);

  /* ── Step 1 ── */
  const [jobTitle, setJobTitle] = useState(selectedJob?.title || "Senior Full Stack React & Node Engineer");
  const [department, setDepartment] = useState(selectedJob?.category || "Engineering & Technology");
  const [reqStatus, setReqStatus] = useState(selectedJob?.status === 'Closed' ? 'closed' : selectedJob?.status === 'Rejected' ? 'paused' : 'active');
  const [openPositions, setOpenPositions] = useState(selectedJob?.vacancies || 2);
  const [workMode, setWorkMode] = useState("Hybrid 3 Days On-Site");
  const [location, setLocation] = useState(selectedJob?.location || "Bengaluru, Karnataka - Whitefield Campus");

  /* ── Step 2 ── */
  const [salaryMin, setSalaryMin] = useState(selectedJob?.salaryMin || "18,00,000");
  const [salaryMax, setSalaryMax] = useState(selectedJob?.salaryMax || "26,00,000");
  const [expMin, setExpMin] = useState(4);
  const [expMax, setExpMax] = useState(7);
  const [noticePeriod, setNoticePeriod] = useState("30days");

  /* ── Step 3 ── */
  const [description, setDescription] = useState(selectedJob?.description ||
    `Innovate Labs is seeking an exceptional Senior Full Stack Engineer to drive our core enterprise platform initiatives.\n\nKey Responsibilities & Architecture Mandates:\n• Lead the design and implementation of scalable full-stack features across our React + Node.js platform\n• Architect and maintain RESTful & GraphQL APIs consumed by web and mobile clients\n• Drive adoption of TypeScript across the codebase and enforce type-safety standards\n• Collaborate with DevOps to manage containerised deployments on AWS (ECS / Lambda)\n• Mentor junior engineers and conduct thorough code reviews\n• Participate in sprint planning, backlog grooming, and architecture decision records (ADRs)\n• Optimise PostgreSQL query performance and design Redis caching strategies`
  );

  /* ── Step 4 ── */
  const [skills, setSkills] = useState(selectedJob?.primarySkills || [...SKILLS_LIST]);
  const [newSkill, setNewSkill] = useState("");

  /* ── Step 5 ── */
  const [questions] = useState([
    {
      id: 1,
      text: "Do you have production experience in React concurrent mode and server components?",
      type: "Single Option",
      mandatory: true,
    },
    {
      id: 2,
      text: "Are you open to working 3 days hybrid from Bengaluru?",
      type: "Single Selection",
      mandatory: true,
    },
  ]);

  /* ── Sidebar toggles ── */
  const [autoRenew, setAutoRenew] = useState(true);
  const [featured, setFeatured] = useState(true);
  const [urgent, setUrgent] = useState(true);
  const [emailDispatch, setEmailDispatch] = useState(true);

  /* ── Helpers ── */
  const handleSave = () => {
    const jobId = selectedJob?.id ?? id ?? `local-${Date.now()}`;
    const updatedJob = {
      ...(selectedJob || {}),
      id: jobId,
      title: jobTitle,
      company: selectedJob?.company || 'Innovate Labs Pvt Ltd',
      category: department,
      location,
      salaryMin,
      salaryMax,
      salary: `₹ ${salaryMin} - ₹ ${salaryMax}`,
      status: reqStatus === 'closed' ? 'Closed' : reqStatus === 'paused' ? 'Pending' : 'Live',
      vacancies: openPositions,
      description,
      primarySkills: skills,
    };
    const otherJobs = savedJobs.filter((job) => String(job.id) !== String(jobId));
    window.localStorage.setItem('softkingo-jobs', JSON.stringify([updatedJob, ...otherJobs]));
    setToast(true);
    setTimeout(() => {
      setToast(false);
      navigate("/jobs");
    }, 2000);
  };

  const removeSkill = (s) => setSkills((prev) => prev.filter((x) => x !== s));
  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setNewSkill("");
  };

  /* ── Toggle switch component ── */
  const Toggle = ({ value, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${value ? "bg-blue-600" : "bg-slate-200"}`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${value ? "translate-x-4.5" : "translate-x-0.5"}`}
      />
    </button>
  );

  /* ── Section header component ── */
  const SectionHeader = ({ step, title, total = 5, badge }) => (
    <div className="flex items-center justify-between mb-1">
      <div className="flex items-center gap-2.5">
        <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold flex items-center justify-center">
          {step}
        </span>
        <div>
          <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">
            Step {step} of {total}
          </p>
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        </div>
      </div>
      {badge && badge}
    </div>
  );

  const inputCls =
    "px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-full";
  const labelCls = "block text-xs font-semibold text-slate-600 mb-1";
  const ghostBtn =
    "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-semibold shadow-2xs transition-colors";
  const primaryBtn =
    "bg-[#2563eb] hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-xs font-semibold transition-colors";
  const sectionCls =
    "bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-5";

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Toast ── */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-semibold flex items-center gap-2 animate-fade-in">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Job updated successfully! Redirecting…
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {/* ── Page Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
          <div className="flex items-start gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-bold text-slate-900">Edit Job Profile</h1>
              </div>
            </div>
          </div>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          {/* ═══ LEFT COLUMN ═══ */}
          <div className="lg:col-span-2 space-y-6">

            {/* ──────────────────────────────────────────────────
                STEP 1 · Job Identity & Placement
            ────────────────────────────────────────────────── */}
            <section className={sectionCls}>
              <SectionHeader step={1} title="Job Identity & Placement" />
              <hr className="border-slate-100" />

              {/* Job Title */}
              <div>
                <label className={labelCls}>
                  Job Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className={inputCls}
                />
              </div>

              {/* Employer row */}
              <div>
                <label className={labelCls}>Employer / Organization</label>
                <div className="flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                    <span className="text-white text-[10px] font-bold">{(selectedJob?.company || 'Innovate Labs').slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate">{selectedJob?.company || 'Innovate Labs Pvt Ltd'}</p>
                  </div>
                </div>
              </div>

              {/* Department */}
              <div>
                <label className={labelCls}>Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className={inputCls}
                >
                  <option>Engineering &amp; Technology</option>
                  <option>Product Management</option>
                  <option>Design &amp; UX</option>
                  <option>Data Science &amp; Analytics</option>
                  <option>Operations</option>
                  <option>HR &amp; Talent</option>
                </select>
              </div>

              {/* Requisition Status + Open Positions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Requisition Status</label>
                  <select
                    value={reqStatus}
                    onChange={(e) => setReqStatus(e.target.value)}
                    className={inputCls}
                  >
                    <option value="active">Active / Open</option>
                    <option value="paused">Paused</option>
                    <option value="closed">Closed</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Open Positions</label>
                  <input
                    type="number"
                    min={1}
                    value={openPositions}
                    onChange={(e) => setOpenPositions(Number(e.target.value))}
                    className={inputCls}
                  />
                  <p className="mt-1 text-[10px] text-slate-400">
                    40 vacancies remaining (1 filled of original 5)
                  </p>
                </div>
              </div>

              {/* Work Mode + Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Work Mode</label>
                  <select
                    value={workMode}
                    onChange={(e) => setWorkMode(e.target.value)}
                    className={inputCls}
                  >
                    <option>Hybrid 3 Days On-Site</option>
                    <option>Fully Remote</option>
                    <option>Fully On-Site</option>
                    <option>Hybrid 2 Days On-Site</option>
                    <option>Hybrid 4 Days On-Site</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Campus Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputCls}
                  >
                    {selectedJob?.location && !['Bengaluru, Karnataka - Whitefield Campus', 'Bengaluru, Karnataka - Koramangala', 'Mumbai, Maharashtra - BKC', 'Hyderabad, Telangana - HITEC City', 'Pune, Maharashtra - Hinjewadi'].includes(selectedJob.location) && <option>{selectedJob.location}</option>}
                    <option>Bengaluru, Karnataka - Whitefield Campus</option>
                    <option>Bengaluru, Karnataka - Koramangala</option>
                    <option>Mumbai, Maharashtra - BKC</option>
                    <option>Hyderabad, Telangana - HITEC City</option>
                    <option>Pune, Maharashtra - Hinjewadi</option>
                  </select>
                </div>
              </div>
            </section>

            {/* ──────────────────────────────────────────────────
                STEP 2 · Compensation & Experience Metrics
            ────────────────────────────────────────────────── */}
            <section className={sectionCls}>
              <SectionHeader step={2} title="Compensation & Experience Metrics" />
              <hr className="border-slate-100" />

              {/* Annual Salary Range */}
              <div>
                <label className={labelCls}>Annual Salary Range (₹)</label>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-semibold">₹</span>
                      <input
                        type="text"
                        value={salaryMin}
                        onChange={(e) => setSalaryMin(e.target.value)}
                        className={inputCls + " pl-7"}
                      />
                    </div>
                    <p className="mt-1 text-[10px] text-slate-400">Minimum CTC</p>
                  </div>
                  <span className="text-slate-400 text-sm mt-[-14px]">→</span>
                  <div className="flex-1">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-semibold">₹</span>
                      <input
                        type="text"
                        value={salaryMax}
                        onChange={(e) => setSalaryMax(e.target.value)}
                        className={inputCls + " pl-7"}
                      />
                    </div>
                    <p className="mt-1 text-[10px] text-slate-400">Maximum CTC</p>
                  </div>
                </div>
              </div>

              {/* Total Experience */}
              <div>
                <label className={labelCls}>Total Experience Required</label>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <input
                      type="number"
                      min={0}
                      value={expMin}
                      onChange={(e) => setExpMin(Number(e.target.value))}
                      className={inputCls}
                    />
                    <p className="mt-1 text-[10px] text-slate-400">Min Yrs</p>
                  </div>
                  <span className="text-slate-400 text-sm mt-[-14px]">–</span>
                  <div className="flex-1">
                    <input
                      type="number"
                      min={0}
                      value={expMax}
                      onChange={(e) => setExpMax(Number(e.target.value))}
                      className={inputCls}
                    />
                    <p className="mt-1 text-[10px] text-slate-400">Max Yrs</p>
                  </div>
                </div>
              </div>

              {/* Notice Period */}
              <div>
                <label className={labelCls}>Notice Period Preference</label>
                <div className="flex flex-wrap gap-2">
                  {NOTICE_PERIODS.map((np) => (
                    <button
                      key={np.value}
                      type="button"
                      onClick={() => setNoticePeriod(np.value)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${noticePeriod === np.value
                          ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200"
                          : "bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
                        }`}
                    >
                      {np.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* ──────────────────────────────────────────────────
                STEP 3 · Job Description & Responsibilities
            ────────────────────────────────────────────────── */}
            <section className={sectionCls}>
              <div className="flex items-start justify-between">
                <SectionHeader step={3} title="Job Description & Responsibilities" />
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold hover:bg-violet-100 transition-colors shrink-0 ml-2">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.344.344a1 1 0 01-.707.293H9.636a1 1 0 01-.707-.293l-.344-.344z" />
                  </svg>
                  AI Polish
                </button>
              </div>
              <hr className="border-slate-100" />

              {/* Toolbar */}
              <div className="flex items-center gap-1 p-2 bg-slate-50 border border-slate-200 rounded-xl flex-wrap">
                {["B", "I", "U"].map((f) => (
                  <button
                    key={f}
                    className="w-7 h-7 rounded-lg text-xs font-bold text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                    style={{ fontStyle: f === "I" ? "italic" : "normal", textDecoration: f === "U" ? "underline" : "none" }}
                  >
                    {f}
                  </button>
                ))}
                <div className="w-px h-5 bg-slate-200 mx-1" />
                {["H1", "H2", "H3"].map((h) => (
                  <button key={h} className="px-2 h-7 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-white hover:shadow-sm transition-all">
                    {h}
                  </button>
                ))}
                <div className="w-px h-5 bg-slate-200 mx-1" />
                <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all">
                  <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h8m-8 6h16" />
                  </svg>
                </button>
                <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all">
                  <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </button>
                <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all">
                  <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </button>
              </div>

              <textarea
                rows={12}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
              <p className="text-[10px] text-slate-400">{description.length} characters · ~{Math.ceil(description.split(/\s+/).length / 200)} min read</p>
            </section>

            {/* ──────────────────────────────────────────────────
                STEP 4 · Primary Competencies & Tech Stack
            ────────────────────────────────────────────────── */}
            <section className={sectionCls}>
              <SectionHeader
                step={4}
                title="Primary Competencies & Tech Stack"
                badge={
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold tracking-wide">
                    {skills.length} ACTIVE SKILLS
                  </span>
                }
              />
              <hr className="border-slate-100" />

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="w-3.5 h-3.5 rounded-full hover:bg-blue-200 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}

                {/* Add skill inline */}
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addSkill()}
                    placeholder="Add more skills…"
                    className="px-3 py-1.5 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-36"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </section>

            {/* ──────────────────────────────────────────────────
                STEP 5 · Screening Criteria & Assessment
            ────────────────────────────────────────────────── */}
            <section className={sectionCls}>
              <div className="flex items-start justify-between">
                <SectionHeader step={5} title="Screening Criteria & Assessment" />
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shrink-0 ml-2">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  New Question
                </button>
              </div>
              <hr className="border-slate-100" />

              {/* Questions */}
              <div className="space-y-3">
                {questions.map((q, idx) => (
                  <div key={q.id} className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50 group">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      Q{idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-800 leading-relaxed">{q.text}</p>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        {q.mandatory && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-50 border border-red-200 text-red-600 text-[10px] font-bold tracking-wide uppercase">
                            Mandatory Response
                          </span>
                        )}
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-semibold">
                          Type: {q.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button className="w-7 h-7 rounded-lg hover:bg-blue-50 flex items-center justify-center transition-colors">
                        <svg className="w-3.5 h-3.5 text-slate-400 hover:text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors">
                        <svg className="w-3.5 h-3.5 text-slate-400 hover:text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* HackerRank Assessment */}
              <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
                      <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-xs font-bold text-slate-800">HackerRank Technical Assessment</p>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-indigo-100 border border-indigo-200 text-indigo-700 text-[10px] font-bold tracking-wide uppercase">
                          Benchmark Linked
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Evaluation: Full Stack Engineering Evaluation · Threshold: 85%
                      </p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors shrink-0">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Configure Assessment
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
