import React, { useState } from 'react';

export const INDUSTRY_CATEGORIES = [
  { id: 1, name: 'IT Software', trending: true, iconType: 'code', code: 'CAT-ITS-01', activeJobs: '4,210', subRoles: '48 sub-roles', applicants: '84,320', active: true },
  { id: 2, name: 'Sales and Marketing', trending: false, iconType: 'megaphone', code: 'CAT-SAM-02', activeJobs: '2,980', subRoles: '22 sub-roles', applicants: '51,200', active: true },
  { id: 3, name: 'Healthcare', trending: false, iconType: 'health', code: 'CAT-HLT-03', activeJobs: '1,760', subRoles: '19 sub-roles', applicants: '19,450', active: true },
  { id: 4, name: 'Finance', trending: false, iconType: 'finance', code: 'CAT-FIN-04', activeJobs: '1,420', subRoles: '14 sub-roles', applicants: '28,900', active: true },
  { id: 5, name: 'Design', trending: false, iconType: 'design', code: 'CAT-DSG-05', activeJobs: '940', subRoles: '8 sub-roles', applicants: '14,600', active: true },
  { id: 6, name: 'Logistics', trending: false, iconType: 'truck', code: 'CAT-LOG-06', activeJobs: '820', subRoles: '11 sub-roles', applicants: '11,800', active: true },
  { id: 7, name: 'Education', trending: false, iconType: 'education', code: 'CAT-EDU-07', activeJobs: '610', subRoles: '7 sub-roles', applicants: '9,300', active: true },
  { id: 8, name: 'BPO', trending: false, iconType: 'headset', code: 'CAT-BPO-08', activeJobs: '1,210', subRoles: '15 sub-roles', applicants: '26,750', active: true },
];

export default function CategoriesPage() {
  const [categoryNameInput, setCategoryNameInput] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [reindexing, setReindexing] = useState(false);

  const [categories, setCategories] = useState(INDUSTRY_CATEGORIES);

  // Compute live slug from input
  const generatedSlug = categoryNameInput.trim()
    ? categoryNameInput
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')
    : 'pending-input';

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!categoryNameInput.trim()) return;

    const initials = categoryNameInput
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 3);
    const newCode = `CAT-${initials || 'GEN'}-0${categories.length + 1}`;

    const newCategory = {
      id: Date.now(),
      name: categoryNameInput.trim(),
      trending: false,
      iconType: 'code',
      code: newCode,
      activeJobs: '0',
      subRoles: '0 sub-roles',
      applicants: '0',
      active: true,
    };

    setCategories([newCategory, ...categories]);
    setCategoryNameInput('');
  };

  const handleToggle = (id) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, active: !cat.active } : cat))
    );
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const handleReindex = () => {
    setReindexing(true);
    setTimeout(() => setReindexing(false), 1200);
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    cat.code.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const activeCategories = categories.filter((c) => c.active);

  // Render category icon helper
  const renderCategoryIcon = (type) => {
    switch (type) {
      case 'code':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        );
      case 'megaphone':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
        );
      case 'health':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        );
      case 'finance':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
          </svg>
        );
      case 'design':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        );
      case 'truck':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
        );
      case 'education':
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 14l9-5-9-5-9 5 9 5z" />
            <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5" />
          </svg>
        );
      case 'headset':
      default:
        return (
          <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
          </svg>
        );
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Category Engine Tag & Header */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Industries</h1>
            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
              {categories.length} records
            </span>
          </div>

          <div className="flex items-center gap-3">
          </div>
        </div>
      </div>

      {/* CARD 1: ADD NEW CATEGORY FORM */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6">

        {/* Inputs Form */}
        <form onSubmit={handleAddCategory} className="pt-3 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Category Name */}
          <div className="md:col-span-6 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label>Category Name *</label>
            </div>
            <div className="relative">
              <input
                type="text"
                value={categoryNameInput}
                onChange={(e) => setCategoryNameInput(e.target.value)}
                placeholder="e.g. Artificial Intelligence, Legal, Cybersecurity"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition shadow-2xs"
              />
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
          </div>

          {/* Add Category Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-[#2563eb] hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20 transition"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add category</span>
            </button>
          </div>
        </form>
      </div>

      {/* CARD 2: ACTIVE CATEGORIES CHIPS */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h3 className="font-bold text-slate-900 text-sm">Active Categories ({activeCategories.length})</h3>
          </div>
        </div>

        {/* Chips Wrap */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {activeCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-slate-700 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2 shadow-2xs transition group"
            >
              {renderCategoryIcon(cat.iconType)}
              <span className="font-semibold text-slate-800">{cat.name}</span>
              <span className="text-[11px] text-slate-400">{cat.activeJobs} jobs</span>
              <button
                onClick={() => handleToggle(cat.id)}
                className="text-slate-400 hover:text-red-500 font-bold ml-0.5"
                title="Archive category"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FILTER & SORT BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative min-w-[280px]">
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter categories..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* MAIN TAXONOMIES TABLE */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
                <th className="py-3 px-5">NAME</th>
                <th className="py-3 px-5">TOTAL ACTIVE JOBS</th>
                <th className="py-3 px-5">TOTAL APPLICANTS</th>
                <th className="py-3 px-5">STATUS</th>
                <th className="py-3 px-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No taxonomy records found matching your filter.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50/70 transition">
                    {/* Category Name with Drag Handle & Trending Badge */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        {/* Drag Handle Icon */}
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900 text-sm">{cat.name}</span>
                          {cat.trending && (
                            <span className="bg-[#1e293b] text-white text-[9px] font-bold px-2 py-0.5 rounded-md tracking-wider">
                              TRENDING
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Total Active Jobs */}
                    <td className="py-4 px-5">
                      <div>
                        <span className="font-bold text-slate-900 text-sm pe-2">{cat.activeJobs}</span>
                        <span className="text-[11px] text-slate-400 mt-0.5">({cat.subRoles})</span>
                      </div>
                    </td>

                    {/* Total Applicants */}
                    <td className="py-4 px-5">
                      <span className="font-semibold text-slate-900 text-sm">{cat.applicants}</span>
                    </td>

                    {/* Status Toggle Switch */}
                    <td className="py-4 px-5">
                      <button
                        onClick={() => handleToggle(cat.id)}
                        className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${cat.active ? 'bg-[#2563eb]' : 'bg-slate-300'
                          }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${cat.active ? 'translate-x-5' : 'translate-x-0'
                            }`}
                        />
                      </button>
                    </td>

                    {/* Quick Actions (Branch/Tree, Edit, Delete) */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2 text-slate-400">

                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(cat.id)}
                          className="text-red-500 p-1.5 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing <span className="font-semibold text-slate-800">{filteredCategories.length}</span> of{' '}
            <span className="font-semibold text-slate-800">{categories.length}</span> active{' '}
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
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 flex items-center justify-center">
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
