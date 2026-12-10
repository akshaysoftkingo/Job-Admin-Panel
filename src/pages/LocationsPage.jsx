import React, { useState } from "react";

export default function LocationsPage() {
  const [cityName, setCityName] = useState("");
  const [tierCategory, setTierCategory] = useState("Tier 1 Metro");
  const [stateRegion, setStateRegion] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [searchFilter, setSearchFilter] = useState("");

  const [locations, setLocations] = useState([
    {
      id: 1,
      code: "BLR",
      name: "Bengaluru",
      subtext: "Silicon Valley of India",
      state: "Karnataka",
      tier: "Tier-1 Metro",
      tierType: "blue",
      jobs: "4,820",
      candidates: "64,200",
      active: true,
    },
    {
      id: 2,
      code: "BOM",
      name: "Mumbai",
      subtext: "Financial Capital",
      state: "Maharashtra",
      tier: "Tier-1 Metro",
      tierType: "blue",
      jobs: "3,640",
      candidates: "48,100",
      active: true,
    },
    {
      id: 3,
      code: "DEL",
      name: "Delhi NCR",
      subtext: "Gurugram / Noida / Delhi",
      state: "National Capital Region",
      tier: "Tier-1 Metro",
      tierType: "blue",
      jobs: "4,110",
      candidates: "58,400",
      active: true,
    },
    {
      id: 4,
      code: "HYD",
      name: "Hyderabad",
      subtext: "Cyberabad Corridor",
      state: "Telangana",
      tier: "Tier-1 Metro",
      tierType: "blue",
      jobs: "2,750",
      candidates: "36,900",
      active: true,
    },
    {
      id: 5,
      code: "MAA",
      name: "Chennai",
      subtext: "OMR IT Expressway",
      state: "Tamil Nadu",
      tier: "Tier-1 Metro",
      tierType: "blue",
      jobs: "1,890",
      candidates: "24,500",
      active: true,
    },
    {
      id: 6,
      code: "PNQ",
      name: "Pune",
      subtext: "Hinjewadi & Magarpatta",
      state: "Maharashtra",
      tier: "Tier-2 Tech Hub",
      tierType: "amber",
      jobs: "1,620",
      candidates: "21,800",
      active: true,
    },
    {
      id: 7,
      code: "CCU",
      name: "Kolkata",
      subtext: "Salt Lake Sector V",
      state: "West Bengal",
      tier: "Tier-1 Metro",
      tierType: "blue",
      jobs: "940",
      candidates: "14,200",
      active: true,
    },
    {
      id: 8,
      code: "ALL",
      name: "Remote / Pan-India",
      subtext: "Distributed Workplace",
      state: "All Regions",
      tier: "Remote",
      tierType: "slate",
      jobs: "3,420",
      candidates: "42,600",
      active: true,
    },
  ]);

  const handleAddLocation = (e) => {
    e.preventDefault();
    if (!cityName.trim()) return;

    const code = cityName.slice(0, 3).toUpperCase();
    const newLoc = {
      id: Date.now(),
      code,
      name: cityName.trim(),
      subtext: "Verified Regional Cluster",
      state: stateRegion.trim() || "Pan-India",
      tier: tierCategory,
      tierType: tierCategory.includes("Tier 1") ? "blue" : "amber",
      jobs: "0",
      candidates: "0",
      active: true,
    };

    setLocations([newLoc, ...locations]);
    setCityName("");
    setStateRegion("");
  };

  const handleToggle = (id) => {
    setLocations((prev) =>
      prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l)),
    );
  };

  const handleDelete = (id) => {
    setLocations((prev) => prev.filter((l) => l.id !== id));
  };

  const filteredLocations = locations.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      l.state.toLowerCase().includes(searchFilter.toLowerCase()) ||
      l.code.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesTab =
      activeTab === "All"
        ? true
        : activeTab === "Tier-1"
          ? l.tier.includes("Tier-1")
          : activeTab === "Tier-2"
            ? l.tier.includes("Tier-2")
            : l.tier === "Remote";
    return matchesSearch && matchesTab;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Category Tag & Header */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Locations
            </h1>
            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
              48 records
            </span>
          </div>

          <div className="flex items-center gap-3"></div>
        </div>
      </div>

      {/* 4 STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Total Locations</span>
            </div>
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
              48 Cities
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Tier-1 Cities</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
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
                  d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">
              8
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-purple-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>Remote Friendly Jobs</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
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
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">
              3,420
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-400" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Regional Coverage</span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[28px] font-bold text-slate-900 tracking-tight">
              98.4%
            </div>
          </div>
        </div>
      </div>

      {/* 2 SETUP CARDS: ADD LOCATION & ACTIVE HUBS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Add New Location */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Add New Location
                </h3>
              </div>
            </div>

            <form onSubmit={handleAddLocation} className="mt-4 space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  New City or District Name
                </label>
                <div className="relative mt-1">
                  <input
                    type="text"
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    placeholder="e.g. Pune, Gurugram, Ahmedabad"
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                  <svg
                    className="w-4 h-4 text-slate-400 absolute left-3 top-2.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Metro Tier Category
                  </label>
                  <select
                    value={tierCategory}
                    onChange={(e) => setTierCategory(e.target.value)}
                    className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Tier 1 Metro</option>
                    <option>Tier 2 Tech Hub</option>
                    <option>Tier 3 Emerging</option>
                    <option>Remote</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    State / Governing Region
                  </label>
                  <input
                    type="text"
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                    placeholder="e.g. Maharashtra"
                    className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Activate for all recruiter portals</span>
                </label>

                <button
                  type="submit"
                  className="bg-[#2563eb] hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-2xs transition"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <span>Add location</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Active Employment Hubs */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 3v3m0 12v3m9-9h-3M6 12H3"
                  />
                </svg>
                <h3 className="font-bold text-slate-900 text-sm">
                  Active Employment Hubs
                </h3>
              </div>
            </div>

            {/* City Chips */}
            <div className="flex flex-wrap items-center gap-2.5 my-6">
              {locations.slice(0, 8).map((loc) => (
                <div
                  key={loc.id}
                  className="bg-blue-50/70 border border-blue-100 text-blue-900 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span>{loc.name}</span>
                  <span className="text-[11px] font-normal text-blue-600">
                    {loc.jobs} jobs
                  </span>
                  <button
                    onClick={() => handleDelete(loc.id)}
                    className="text-blue-400 hover:text-red-500 font-bold ml-0.5"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FILTER ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[280px]">
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter cities, state, or metro tier..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            />
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3 top-2.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 text-xs shadow-2xs">
            {["All", "Tier-1", "Tier-2", "Remote"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-lg font-medium transition ${
                  activeTab === tab
                    ? "bg-blue-50 text-blue-600 font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab === "All" ? "All (48)" : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* LOCATIONS TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-5">LOCATION</th>
                <th className="py-3 px-5">STATE / REGION</th>
                <th className="py-3 px-5">TIER</th>
                <th className="py-3 px-5">TOTAL ACTIVE JOBS</th>
                <th className="py-3 px-5">CANDIDATE</th>
                <th className="py-3 px-5">STATUS</th>
                <th className="py-3 px-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLocations.map((loc) => (
                <tr key={loc.id} className="hover:bg-slate-50/70 transition">
                  {/* City Name with code badge */}
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-1 rounded-lg font-bold text-[11px] ${
                          loc.tierType === "amber"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {loc.code}
                      </span>
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">
                          {loc.name}
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5">
                          {loc.subtext}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* State / Region */}
                  <td className="py-4 px-5 text-slate-700 font-medium">
                    {loc.state}
                  </td>

                  {/* Tier */}
                  <td className="py-4 px-5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 w-max ${
                        loc.tierType === "amber"
                          ? "bg-amber-50 text-amber-700"
                          : loc.tierType === "slate"
                            ? "bg-slate-100 text-slate-600"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          loc.tierType === "amber"
                            ? "bg-amber-500"
                            : loc.tierType === "slate"
                              ? "bg-slate-400"
                              : "bg-blue-600"
                        }`}
                      />
                      {loc.tier}
                    </span>
                  </td>

                  {/* Total Active Jobs */}
                  <td className="py-4 px-5 font-bold text-slate-900 text-sm">
                    {loc.jobs}
                  </td>

                  {/* Candidate Pool */}
                  <td className="py-4 px-5 text-slate-600">{loc.candidates}</td>

                  {/* Status Toggle */}
                  <td className="py-4 px-5">
                    <button
                      onClick={() => handleToggle(loc.id)}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                        loc.active ? "bg-[#2563eb]" : "bg-slate-300"
                      }`}
                    >
                      <div
                        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                          loc.active ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-2 text-slate-400">
                      <button
                        onClick={() => handleDelete(loc.id)}
                        className="p-1.5 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                        title="Delete"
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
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
            Showing <span className="font-semibold text-slate-800">1</span> to{" "}
            <span className="font-semibold text-slate-800">
              {filteredLocations.length}
            </span>{" "}
            of <span className="font-semibold text-slate-800">48</span>{" "}
            locations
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
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
              6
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
