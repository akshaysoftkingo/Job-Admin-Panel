// import React, { useState } from 'react';

// export default function CmsPagesPage() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [activeTab, setActiveTab] = useState('All');
//   const [purging, setPurging] = useState(false);

//   const [pages, setPages] = useState([
//     {
//       id: 1,
//       title: 'About Us',
//       slug: '/about-us',
//       icon: 'info',
//       badge: null,
//       category: 'General Info',
//       modified: '14 Nov 2026 11:42 AM EST',
//       authorInitial: 'SA',
//       author: 'Super Admin',
//       published: true,
//       highlightEdit: false,
//     },
//     {
//       id: 2,
//       title: 'Contact Us',
//       slug: '/contact-us',
//       icon: 'chat',
//       badge: null,
//       category: 'Support & Help',
//       modified: '10 Nov 2026 04:15 PM EST',
//       authorInitial: 'SL',
//       author: 'Support Lead',
//       published: true,
//       highlightEdit: false,
//     },
//     {
//       id: 3,
//       title: 'Privacy Policy',
//       slug: '/legal/privacy-policy',
//       icon: 'scroll',
//       badge: 'STRICT CDN',
//       category: 'Legal & Compliance',
//       modified: '02 Nov 2026 09:30 AM EST',
//       authorInitial: 'LC',
//       author: 'Legal Counsel',
//       published: true,
//       highlightEdit: false,
//     },
//     {
//       id: 4,
//       title: 'Terms and Conditions',
//       slug: '/legal/terms-and-conditions',
//       icon: 'shield',
//       badge: null,
//       category: 'Legal & Compliance',
//       modified: '28 Oct 2026 02:18 PM EST',
//       authorInitial: 'LC',
//       author: 'Legal Counsel',
//       published: true,
//       highlightEdit: false,
//     },
//     {
//       id: 5,
//       title: 'Frequently Asked Questions (FAQ)',
//       slug: '/help/faq',
//       icon: 'question',
//       badge: 'Unpublished v2.4',
//       badgeType: 'amber',
//       category: 'Support & Knowledge Base',
//       modified: 'Modified Today Draft version (unreleased)',
//       authorInitial: 'SL',
//       author: 'Support Lead',
//       published: false,
//       highlightEdit: true,
//     },
//     {
//       id: 6,
//       title: 'Trust & Candidate Safety',
//       slug: '/safety-guidelines',
//       icon: 'shield',
//       badge: null,
//       category: 'Anti-Fraud & Compliance',
//       modified: '15 Oct 2026 06:05 PM EST',
//       authorInitial: 'SA',
//       author: 'Super Admin',
//       published: true,
//       highlightEdit: false,
//     },
//     {
//       id: 7,
//       title: 'Employer Pricing & Plans',
//       slug: '/employer/pricing',
//       icon: 'card',
//       badge: null,
//       category: 'Commercial',
//       modified: '05 Nov 2026 01:20 PM EST',
//       authorInitial: 'SA',
//       author: 'Super Admin',
//       published: true,
//       highlightEdit: false,
//     },
//   ]);

//   const handleToggle = (id) => {
//     setPages((prev) =>
//       prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p))
//     );
//   };

//   const handlePurge = () => {
//     setPurging(true);
//     setTimeout(() => setPurging(false), 1500);
//   };

//   const filteredPages = pages.filter((p) => {
//     const matchesSearch =
//       p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.category.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesTab =
//       activeTab === 'All'
//         ? true
//         : activeTab === 'Published'
//         ? p.published
//         : !p.published;
//     return matchesSearch && matchesTab;
//   });

//   return (
//     <div className="p-8 space-y-6">
//       {/* Category Tag & Header */}
//       <div>
//         <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold text-slate-900 tracking-tight">CMS Pages & Legal Content</h1>
//             <p className="text-xs text-slate-500 mt-1">
//               Configure static portal pages, policy documentation, FAQ registries, and legal disclaimers.
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <button className="bg-[#2563eb] hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
//               </svg>
//               <span>+ Create New Page</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 4 STAT CARDS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//         {/* Total Pages */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-slate-400">Total Pages</span>
//             <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//               </svg>
//             </div>
//           </div>
//           <div className="mt-3">
//             <div className="flex items-baseline gap-2">
//               <span className="text-[28px] font-bold text-slate-900 tracking-tight">12</span>
//               <span className="text-xs text-slate-400">managed entities</span>
//             </div>
//             <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
//               <span>Across 5 taxonomies</span>
//               <span className="text-emerald-600 font-semibold">100% indexed</span>
//             </div>
//           </div>
//         </div>

//         {/* Published */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-slate-400">Published</span>
//             <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//             </div>
//           </div>
//           <div className="mt-3">
//             <div className="text-[28px] font-bold text-slate-900 tracking-tight">10</div>
//             <div className="text-[11px] text-blue-600 font-semibold mt-1 flex items-center gap-1">
//               <span>Publicly routable</span>
//               <span>🌐</span>
//             </div>
//           </div>
//         </div>

//         {/* Drafts */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-slate-400">Drafts</span>
//             <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//             </div>
//           </div>
//           <div className="mt-3">
//             <div className="flex items-baseline gap-2">
//               <span className="text-[28px] font-bold text-slate-900 tracking-tight">2</span>
//               <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/50">
//                 Awaiting QA
//               </span>
//             </div>
//             <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
//               <span>FAQ, Seller T&C</span>
//               <span className="font-semibold text-slate-600">Staging Only</span>
//             </div>
//           </div>
//         </div>

//         {/* Last Deploy */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-slate-400">Last Deploy</span>
//             <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//             </div>
//           </div>
//           <div className="mt-3">
//             <div className="text-[22px] font-bold text-slate-900 tracking-tight">28 mins ago</div>
//             <div className="text-[11px] text-slate-400 mt-1 truncate">
//               👤 by Paras (paras@gmail.com)
//             </div>
//             <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
//               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
//               <span>Zero build failures reported</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* FILTER & TABS ROW */}
//       <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="relative min-w-[280px]">
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder="Search pages by slug, title or author..."
//               className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
//             />
//             <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//             </svg>
//           </div>

//           <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 text-xs shadow-2xs">
//             <button
//               onClick={() => setActiveTab('All')}
//               className={`px-3 py-1 rounded-lg font-medium transition ${
//                 activeTab === 'All' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
//               }`}
//             >
//               All Statuses
//             </button>
//             <button
//               onClick={() => setActiveTab('Published')}
//               className={`px-3 py-1 rounded-lg font-medium transition ${
//                 activeTab === 'Published' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
//               }`}
//             >
//               Published (10)
//             </button>
//             <button
//               onClick={() => setActiveTab('Drafts')}
//               className={`px-3 py-1 rounded-lg font-medium transition ${
//                 activeTab === 'Drafts' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
//               }`}
//             >
//               Drafts (2)
//             </button>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button className="bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 px-3 py-1.5 rounded-xl text-xs font-medium shadow-2xs flex items-center gap-1">
//             <span>Legal & Policy</span>
//             <span>⚖️</span>
//           </button>
//           <button className="bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 px-3 py-1.5 rounded-xl text-xs font-medium shadow-2xs">
//             Support
//           </button>
//           <button className="bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 px-3 py-1.5 rounded-xl text-xs font-medium shadow-2xs">
//             Corporate
//           </button>
//         </div>
//       </div>

//       {/* CMS PAGES TABLE */}
//       <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="bg-[#f8fafc] text-slate-400 text-[11px] font-semibold tracking-wider uppercase border-b border-slate-100">
//                 <th className="py-3 px-5">PAGE TITLE & URL SLUG</th>
//                 <th className="py-3 px-5">CATEGORY / SECTION</th>
//                 <th className="py-3 px-5">LAST MODIFIED</th>
//                 <th className="py-3 px-5">AUTHOR</th>
//                 <th className="py-3 px-5">STATUS</th>
//                 <th className="py-3 px-5 text-right">ACTIONS</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 text-xs">
//               {filteredPages.map((page) => (
//                 <tr key={page.id} className="hover:bg-slate-50/70 transition">
//                   {/* Page Title & Slug */}
//                   <td className="py-4 px-5">
//                     <div className="flex items-start gap-2.5">
//                       <span className="text-slate-400 mt-0.5">
//                         {page.icon === 'info' && 'ℹ️'}
//                         {page.icon === 'chat' && '💬'}
//                         {page.icon === 'scroll' && '📜'}
//                         {page.icon === 'shield' && '🛡️'}
//                         {page.icon === 'question' && '❓'}
//                         {page.icon === 'card' && '💳'}
//                       </span>
//                       <div>
//                         <div className="flex items-center gap-2">
//                           <span className="font-semibold text-slate-900 text-sm">{page.title}</span>
//                           {page.badge && (
//                             <span
//                               className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
//                                 page.badgeType === 'amber'
//                                   ? 'bg-amber-100 text-amber-800'
//                                   : 'bg-slate-100 text-slate-700'
//                               }`}
//                             >
//                               {page.badge}
//                             </span>
//                           )}
//                         </div>
//                         <a
//                           href="#"
//                           className="text-blue-600 hover:underline text-[11px] font-mono mt-0.5 flex items-center gap-1"
//                         >
//                           <span>{page.slug}</span>
//                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                           </svg>
//                         </a>
//                       </div>
//                     </div>
//                   </td>

//                   {/* Category / Section */}
//                   <td className="py-4 px-5">
//                     <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">
//                       {page.category}
//                     </span>
//                   </td>

//                   {/* Last Modified */}
//                   <td className="py-4 px-5 text-slate-500 whitespace-nowrap">
//                     {page.modified}
//                   </td>

//                   {/* Author */}
//                   <td className="py-4 px-5">
//                     <div className="flex items-center gap-2">
//                       <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center">
//                         {page.authorInitial}
//                       </div>
//                       <span className="text-slate-800 font-medium">{page.author}</span>
//                     </div>
//                   </td>

//                   {/* Status Toggle */}
//                   <td className="py-4 px-5">
//                     <div className="flex items-center gap-2">
//                       <button
//                         onClick={() => handleToggle(page.id)}
//                         className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
//                           page.published ? 'bg-[#2563eb]' : 'bg-slate-300'
//                         }`}
//                       >
//                         <div
//                           className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
//                             page.published ? 'translate-x-5' : 'translate-x-0'
//                           }`}
//                         />
//                       </button>
//                       <span className={`text-xs font-semibold ${page.published ? 'text-emerald-600' : 'text-slate-400'}`}>
//                         {page.published ? 'Published' : 'Draft'}
//                       </span>
//                     </div>
//                   </td>

//                   {/* Actions */}
//                   <td className="py-4 px-5 text-right">
//                     <div className="flex items-center justify-end gap-2">
//                       {page.highlightEdit ? (
//                         <button className="bg-[#2563eb] hover:bg-blue-700 text-white font-medium px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-2xs transition">
//                           <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
//                           </svg>
//                           <span>Edit Content</span>
//                         </button>
//                       ) : (
//                         <button className="text-slate-600 hover:text-slate-900 font-medium text-xs flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-100">
//                           <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
//                           </svg>
//                           <span>Edit Content</span>
//                         </button>
//                       )}

//                       <button className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100" title="Preview">
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                         </svg>
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Table Footer */}
//         <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
//           <div>
//             Showing <span className="font-semibold text-slate-800">7</span> of{' '}
//             <span className="font-semibold text-slate-800">12</span> pages
//           </div>

//           <div className="flex items-center gap-1">
//             <button className="px-3 h-8 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 flex items-center justify-center">
//               Previous
//             </button>
//             <button className="w-8 h-8 rounded-lg bg-[#2563eb] text-white font-semibold flex items-center justify-center">
//               1
//             </button>
//             <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
//               2
//             </button>
//             <button className="px-3 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center">
//               Next
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
