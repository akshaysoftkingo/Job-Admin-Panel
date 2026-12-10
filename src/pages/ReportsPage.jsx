import React, { useState } from "react";

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("Job seeker reports");
  const [dateRange] = useState("Jan 2026 - Nov 2026");

  const reportViews = {
    "Job seeker reports": {
      chartTitle: "New Job Seekers per Month (2026)",
      chartSubtitle: "Candidate registrations across India.",
      unit: "registrations",
      total: "188.4K",
      totalLabel: "Registered Users",
      distributionTitle: "Candidate Source Distribution",
      callout:
        "Candidate registrations peaked in November, with steady growth throughout the year.",
      cohorts: [
        ["Jan 2026", 6200],
        ["Feb 2026", 7000],
        ["Mar 2026", 7800],
        ["Apr 2026", 8450],
        ["May 2026", 9100],
        ["Jun 2026", 9750],
        ["Jul 2026", 10400],
        ["Aug 2026", 11250],
        ["Sep 2026", 12100],
        ["Oct 2026", 13200],
        ["Nov 2026", 14300],
      ],
      distribution: [
        ["Direct Portal", 46, "86,664 users", "#2563eb"],
        ["Employer Referral", 26, "48,984 users", "#1e40af"],
        ["Social & Campaigns", 16, "30,144 users", "#0284c7"],
        ["Partner Network", 12, "22,608 users", "#b45309"],
      ],
    },
    "Job reports": {
      chartTitle: "Job Posting per Month (2026)",
      chartSubtitle: "New job postings created across all industries.",
      unit: "job postings",
      total: "14.3K",
      totalLabel: "Active Postings",
      distributionTitle: "Open Jobs by Industry",
      callout:
        "IT Software has the highest number of active openings across the job portal.",
      cohorts: [
        ["Jan 2026", 780],
        ["Feb 2026", 850],
        ["Mar 2026", 920],
        ["Apr 2026", 1000],
        ["May 2026", 1080],
        ["Jun 2026", 1150],
        ["Jul 2026", 1210],
        ["Aug 2026", 1280],
        ["Sep 2026", 1340],
        ["Oct 2026", 1420],
        ["Nov 2026", 1510],
      ],
      distribution: [
        ["IT Software", 34, "4,210 openings", "#2563eb"],
        ["Sales & Marketing", 24, "2,980 openings", "#1e40af"],
        ["Healthcare", 14, "1,760 openings", "#0284c7"],
        ["Other industries", 28, "3,430 openings", "#b45309"],
      ],
    },
    "Application reports": {
      chartTitle: "Applications per Month (2026)",
      chartSubtitle:
        "Candidate applications submitted to employer requisitions.",
      unit: "applications",
      total: "2.41M",
      totalLabel: "Total Applications",
      distributionTitle: "Application Pipeline Status",
      callout:
        "Most applications are in review or screening, with a strong shortlist conversion rate.",
      cohorts: [
        ["Jan 2026", 182000],
        ["Feb 2026", 198000],
        ["Mar 2026", 214000],
        ["Apr 2026", 225000],
        ["May 2026", 236000],
        ["Jun 2026", 243000],
        ["Jul 2026", 251000],
        ["Aug 2026", 264000],
        ["Sep 2026", 278000],
        ["Oct 2026", 294000],
        ["Nov 2026", 312000],
      ],
      distribution: [
        ["Applied", 46, "1.11M candidates", "#2563eb"],
        ["In Review", 26, "626K candidates", "#1e40af"],
        ["Shortlisted", 16, "386K candidates", "#0284c7"],
        ["Interview / Offer", 12, "289K candidates", "#b45309"],
      ],
    },
    "Revenue reports": {
      chartTitle: "Platform Revenue per Month (2026)",
      chartSubtitle: "Recognized subscription and job-posting revenue.",
      unit: "revenue",
      total: "₹1.84 Cr",
      totalLabel: "Revenue YTD",
      distributionTitle: "Revenue by Subscription",
      callout:
        "Annual enterprise subscriptions contribute the largest share of platform revenue.",
      cohorts: [
        ["Jan 2026", 18],
        ["Feb 2026", 20],
        ["Mar 2026", 23],
        ["Apr 2026", 25],
        ["May 2026", 27],
        ["Jun 2026", 29],
        ["Jul 2026", 31],
        ["Aug 2026", 33],
        ["Sep 2026", 36],
        ["Oct 2026", 39],
        ["Nov 2026", 42],
      ],
      distribution: [
        ["Enterprise", 46, "₹84.6L", "#2563eb"],
        ["Growth", 26, "₹47.8L", "#1e40af"],
        ["Pay As You Post", 16, "₹29.4L", "#0284c7"],
        ["Add-ons", 12, "₹22.1L", "#b45309"],
      ],
    },
  };
  const reportView = reportViews[activeTab];
  const reportMetrics = {
    "Job reports": [
      {
        label: "Active Job Postings",
        value: "14,306",
        note: "4,210 in IT Software",
        tag: "Live inventory",
      },
      {
        label: "Pending Approval",
        value: "410",
        note: "Across employer accounts",
        tag: "Needs review",
      },
      {
        label: "Average Time to Fill",
        value: "19.4 days",
        note: "Current reporting period",
        tag: "Hiring speed",
      },
    ],
    "Application reports": [
      {
        label: "Applications Received",
        value: "2.41M",
        note: "Across all requisitions",
        tag: "All time",
      },
      {
        label: "Shortlisted Candidates",
        value: "1,240",
        note: "Across active jobs",
        tag: "Shortlisted",
      },
      {
        label: "Interview Conversion",
        value: "12.6",
        note: "Application to interview",
        tag: "Conversion",
      },
    ],
    "Revenue reports": [
      { label: "Revenue", value: "₹1.84 Cr", note: "January–November 2026" },
      {
        label: "Enterprise Contracts",
        value: "38",
        note: "Annual subscriptions",
      },
      {
        label: "Average Revenue / Employer",
        value: "₹43,800",
        note: "Across paying accounts",
      },
    ],
  };
  const maxCohort = Math.max(...reportView.cohorts.map(([, value]) => value));
  const cohorts = reportView.cohorts.map(([month, value], index, all) => ({
    month:
      index === all.length - 1 && activeTab === "Job seeker reports"
        ? `${month} (Peak)`
        : month,
    count:
      activeTab === "Revenue reports"
        ? `₹${value}L`
        : value.toLocaleString("en-IN"),
    pct: Math.round((value / maxCohort) * 100),
    isPeak: index === all.length - 1,
  }));
  const sectors = reportView.distribution.map(
    ([name, share, openings, hex]) => ({
      name,
      share: `${share}%`,
      openings,
      hex,
      color:
        hex === "#2563eb"
          ? "bg-[#2563eb]"
          : hex === "#1e40af"
            ? "bg-[#1e40af]"
            : hex === "#0284c7"
              ? "bg-[#0284c7]"
              : "bg-[#b45309]",
    }),
  );
  const monthlyGrowth = cohorts.map((month, index) => {
    const previous = cohorts[index - 1];
    const value = Number(month.count.replace(/[^\d]/g, ""));
    const previousValue = previous
      ? Number(previous.count.replace(/[^\d]/g, ""))
      : value;
    const change = value - previousValue;
    return { month: month.month.slice(0, 3), change, count: month.count };
  });
  const maxMonthlyChange = Math.max(
    1,
    ...monthlyGrowth.map((month) => month.change),
  );

  return (
    <div className="p-8 space-y-6">
      {/* Category Tag & Header */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Reports
            </h1>
          </div>
        </div>
      </div>

      {/* TABS & FILTER BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Pills */}
        <div className="flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab("Job seeker reports")}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
              activeTab === "Job seeker reports"
                ? "bg-[#2563eb] text-white shadow-md shadow-blue-500/20"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>Job seeker reports</span>
          </button>

          <button
            onClick={() => setActiveTab("Job reports")}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
              activeTab === "Job reports"
                ? "bg-[#2563eb] text-white shadow-md shadow-blue-500/20"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span>Job reports</span>
          </button>

          <button
            onClick={() => setActiveTab("Application reports")}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
              activeTab === "Application reports"
                ? "bg-[#2563eb] text-white shadow-md shadow-blue-500/20"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Application reports</span>
          </button>

          <button
            onClick={() => setActiveTab("Revenue reports")}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
              activeTab === "Revenue reports"
                ? "bg-[#2563eb] text-white shadow-md shadow-blue-500/20"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
            <span>Revenue reports</span>
          </button>
        </div>
      </div>

      {/* 2 MAIN CARDS: TRAJECTORY + SECTOR BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {/* Left: Horizontal Cohort Chart (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-2xs p-7 flex flex-col justify-start">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                  <h3 className="font-bold text-slate-900 text-base">
                    {reportView.chartTitle}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {reportView.chartSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2.5 py-1 rounded-md">
                  REPORT PERIOD: {dateRange}
                </span>
              </div>
            </div>

            {/* Monthly vertical bar chart */}
            <div className="mt-6 overflow-x-auto pb-2">
              <div className="grid h-[270px] min-w-[640px] grid-cols-11 items-end gap-2 border-b border-slate-200 px-1">
                {cohorts.map((c) => (
                  <div
                    key={c.month}
                    className="flex h-full min-w-0 flex-col items-center justify-end gap-2"
                  >
                    <span
                      className={`h-4 whitespace-nowrap text-[9px] font-semibold ${c.isPeak ? "text-blue-700" : "text-slate-500"}`}
                    >
                      {c.count}
                    </span>
                    <div className="flex h-[205px] w-full items-end justify-center rounded-t-md bg-slate-50">
                      <div
                        className={`w-[72%] rounded-t-md transition-all duration-500 ${c.isPeak ? "bg-[#1e40af]" : "bg-[#2563eb]"}`}
                        style={{ height: `${c.pct}%` }}
                        title={`${c.month}: ${c.count} ${reportView.unit}`}
                      />
                    </div>
                    <span
                      className={`h-4 text-[10px] ${c.isPeak ? "font-bold text-blue-700" : "text-slate-500"}`}
                    >
                      {c.month.slice(0, 3)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Legend and link */}
          <div className="pt-2 mt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#1e40af]" />
                <span>
                  {activeTab === "Job seeker reports"
                    ? "Current Peak Segment"
                    : "Current Period Peak"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#2563eb]" />
                <span>Earlier Periods</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 BOTTOM METRIC CARDS */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-5 ${activeTab === "Job seeker reports" ? "" : "hidden"}`}
      >
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              New Job Seekers (Nov)
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">
              14,300
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              New Employers
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">
              412
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              Avg. Applications per Job
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">
              17
            </div>
          </div>
        </div>
      </div>
      {activeTab !== "Job seeker reports" && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reportMetrics[activeTab].map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-semibold text-slate-400">
                {metric.label}
              </p>
              <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                {metric.value}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span>{metric.note}</span>
                <span className="font-semibold text-blue-700">
                  {metric.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
