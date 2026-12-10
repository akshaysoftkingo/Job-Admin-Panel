import React from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';

export default function Sidebar({ pendingJobsCount = 3 }) {
  const location = useLocation();

  const navItems = [
    {
      name: 'Dashboard',
      path: '/',
      matchPaths: ['/', '/dashboard'],
    },
    {
      name: 'Job seekers',
      path: '/job-seekers',
    },
    {
      name: 'Employers',
      path: '/employers',
    },
    {
      name: 'Jobs',
      path: '/jobs',
      badge: pendingJobsCount,
    },
    {
      name: 'Applications',
      path: '/applications',
    },
    {
      name: 'Industries',
      path: '/categories',
    },
    {
      name: 'Locations',
      path: '/locations',
    },
    // {
    //   name: 'CMS pages',
    //   path: '/cms-pages',
    // },
    {
      name: 'Reports',
      path: '/reports',
    },
  ];

  const bottomNavItems = [
    {
      name: 'Settings',
      path: '/settings',
    },
    {
      name: 'Roles and permissions',
      path: '/roles-and-permissions',
    },
  ];

  const isItemActive = (item) => {
    if (item.matchPaths) {
      return item.matchPaths.includes(location.pathname);
    }
    if (item.path === '/jobs') return location.pathname === '/jobs' || (location.pathname.startsWith('/jobs/') && !location.pathname.includes('/new'));
    if (item.path === '/employers') return location.pathname === '/employers' || location.pathname.startsWith('/employers/');
    if (item.path === '/job-seekers') return location.pathname === '/job-seekers' || location.pathname.startsWith('/job-seekers/');
    if (item.path === '/applications') return location.pathname === '/applications' || location.pathname.startsWith('/applications/');
    return location.pathname === item.path;
  };

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 shrink-0 select-none flex-col justify-between overflow-hidden border-r border-slate-200 bg-[#f8fafc] text-slate-700">
      <div className="min-h-0 overflow-y-auto">
        {/* Brand Logo */}
        <NavLink to="/" className="px-6 py-5 flex items-center gap-3 block">
          <img src="/Logo job.png" alt="Softkingo JOBS" className="h-8 w-auto" />
        </NavLink>

        {/* Navigation Links */}
        <nav className="px-3.5 space-y-1 mt-1">
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <NavLink
                key={item.name}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${active
                  ? 'bg-[#2563eb] text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
              >
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          {bottomNavItems.map((item) => {
            const active = isItemActive(item);
            return (
              <NavLink
                key={item.name}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${active
                  ? 'bg-[#2563eb] text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
              >
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
