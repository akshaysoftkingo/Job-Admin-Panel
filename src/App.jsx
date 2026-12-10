import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import JobSeekersPage from './pages/JobSeekersPage';
import JobSeekerProfilePage from './pages/JobSeekerProfilePage';
import EmployersPage from './pages/EmployersPage';
import EmployerDetailsPage from './pages/EmployerDetailsPage';
import JobsPage from './pages/JobsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import CategoriesPage from './pages/CategoriesPage';
import LocationsPage from './pages/LocationsPage';
// import CmsPagesPage from './pages/CmsPagesPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import RolesPermissionsPage from './pages/RolesPermissionsPage';
import PostNewJobPage from './pages/PostNewJobPage';
import RegisterEmployerPage from './pages/RegisterEmployerPage';
import EditJobPage from './pages/EditJobPage';
import EditCandidateProfilePage from './pages/EditCandidateProfilePage';
import JobDetailsPage from './pages/JobDetailsPage';
import ApplicationDetailsPage from './pages/ApplicationDetailsPage';

export default function App() {
  const [pendingJobsCount, setPendingJobsCount] = useState(3);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-[#f4f6fa] text-slate-800 font-sans">
        {/* Left Navigation Sidebar */}
        <Sidebar pendingJobsCount={pendingJobsCount} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto ml-64">
          <Header />

          <main className="flex-1">
            <Routes>
              {/* 1. Dashboard */}
              <Route
                path="/"
                element={
                  <DashboardPage
                    onPendingChange={(count) => setPendingJobsCount(count)}
                  />
                }
              />
              <Route
                path="/dashboard"
                element={
                  <DashboardPage
                    onPendingChange={(count) => setPendingJobsCount(count)}
                  />
                }
              />

              {/* 2. Job Seekers */}
              <Route path="/job-seekers" element={<JobSeekersPage />} />
              <Route path="/job-seekers/detail" element={<JobSeekerProfilePage />} />
              <Route path="/job-seekers/:id" element={<JobSeekerProfilePage />} />

              {/* 3. Employers Directory */}
              <Route path="/employers" element={<EmployersPage />} />
              <Route path="/employers/detail" element={<EmployerDetailsPage />} />
              <Route path="/employers/:id" element={<EmployerDetailsPage />} />

              {/* 4. Jobs Directory */}
              <Route
                path="/jobs"
                element={
                  <JobsPage
                    onPendingCountChange={(count) => setPendingJobsCount(count)}
                  />
                }
              />

              {/* 5. Applicant Tracking Pipeline */}
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="/applications/detail" element={<Navigate to="/applications" replace />} />
              <Route path="/applications/:id" element={<ApplicationDetailsPage />} />

              {/* 6. Job Categories & Taxonomy */}
              <Route path="/categories" element={<CategoriesPage />} />

              {/* 7. Locations & Regional Hubs */}
              <Route path="/locations" element={<LocationsPage />} />

              {/* 8. CMS Pages & Legal Content */}
              {/* <Route path="/cms-pages" element={<CmsPagesPage />} /> */}

              {/* 9. Reports & Analytics */}
              <Route path="/reports" element={<ReportsPage />} />

              {/* 10. Settings */}
              <Route path="/settings" element={<SettingsPage />} />

              {/* 11. Roles & Permissions */}
              <Route
                path="/roles-and-permissions"
                element={<RolesPermissionsPage />}
              />

              {/* WORKFLOW & EDIT ACTIONS */}
              {/* Post New Job */}
              <Route path="/jobs/new" element={<PostNewJobPage />} />

              {/* Add New Employer */}
              <Route path="/employers/new" element={<RegisterEmployerPage />} />

              {/* Edit Job */}
              <Route path="/jobs/:id/edit" element={<EditJobPage />} />
              <Route path="/jobs/edit" element={<EditJobPage />} />

              {/* Edit Candidate Profile */}
              <Route path="/job-seekers/:id/edit" element={<EditCandidateProfilePage />} />
              <Route path="/job-seekers/edit" element={<EditCandidateProfilePage />} />

              {/* Application Details */}
              <Route path="/applications/:id" element={<ApplicationDetailsPage />} />
              <Route path="/applications/detail" element={<ApplicationDetailsPage />} />

              {/* DETAIL VIEWS */}
              {/* Job Details */}
              <Route path="/jobs/detail" element={<JobDetailsPage />} />
              <Route path="/jobs/:id" element={<JobDetailsPage />} />

              {/* Employer Details */}
              <Route path="/employers/detail" element={<EmployerDetailsPage />} />
              <Route path="/employers/:id" element={<EmployerDetailsPage />} />

              {/* Fallback to Dashboard */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
