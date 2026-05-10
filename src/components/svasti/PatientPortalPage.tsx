'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PageName } from './Navbar';

interface PatientPortalPageProps {
  onNavigate: (page: PageName) => void;
}

export default function PatientPortalPage({ onNavigate }: PatientPortalPageProps) {
  const [activeNav, setActiveNav] = React.useState('dashboard');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#fafbfc] text-[#191c1e] min-h-screen flex flex-col md:flex-row overflow-x-hidden"
    >
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-[#f1f5f9] h-screen sticky top-0 z-50">
        <div className="px-6 py-16">
          <button
            onClick={() => onNavigate('home')}
            className="text-2xl font-semibold font-bold hover:opacity-80 transition-opacity"
          >
            <span className="bg-gradient-to-r from-[#00193c] to-[#0e4a7a] bg-clip-text text-transparent">Svasti</span>
            <span className="text-[#00193c]"> Nepal</span>
          </button>
        </div>
        <nav className="flex-1 px-3">
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => setActiveNav('dashboard')}
                className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all w-full text-left ${
                  activeNav === 'dashboard'
                    ? 'bg-[#00193c] text-white font-bold'
                    : 'text-[#64748b] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="material-symbols-outlined">dashboard</span>
                <span className="text-sm font-medium">Dashboard</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveNav('appointments')}
                className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all w-full text-left ${
                  activeNav === 'appointments'
                    ? 'bg-[#00193c] text-white font-bold'
                    : 'text-[#64748b] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="material-symbols-outlined">calendar_today</span>
                <span className="text-sm font-medium">Appointments</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveNav('records')}
                className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all w-full text-left ${
                  activeNav === 'records'
                    ? 'bg-[#00193c] text-white font-bold'
                    : 'text-[#64748b] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="material-symbols-outlined">folder_shared</span>
                <span className="text-sm font-medium">Records</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveNav('lab')}
                className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all w-full text-left ${
                  activeNav === 'lab'
                    ? 'bg-[#00193c] text-white font-bold'
                    : 'text-[#64748b] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="material-symbols-outlined">biotech</span>
                <span className="text-sm font-medium">Lab Results</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveNav('billing')}
                className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all w-full text-left ${
                  activeNav === 'billing'
                    ? 'bg-[#00193c] text-white font-bold'
                    : 'text-[#64748b] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="material-symbols-outlined">payments</span>
                <span className="text-sm font-medium">Billing</span>
              </button>
            </li>
          </ul>
        </nav>
        <div className="p-6 border-t border-[#f1f5f9]">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 w-full px-6 py-3 text-[#ef4444] font-bold hover:bg-[#fef2f2] rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Header */}
        <header className="bg-[#fafbfc]/90 backdrop-blur-xl sticky top-0 w-full z-40 border-b border-[#f1f5f9] px-4 md:px-12 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-medium text-[#00193c]">Welcome back, Aryan Sharma</h2>
            <p className="text-xs text-[#64748b]">Patient ID: SV-20485-NP</p>
          </div>
          <div className="flex items-center gap-6">
            <button className="material-symbols-outlined text-[#64748b] hover:text-[#00193c] transition-colors">notifications</button>
            <div className="h-10 w-10 rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#0284c7] font-bold">AS</div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="max-w-[1200px] mx-auto p-4 md:p-12 space-y-16">
          {/* Summary Cards */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Next Appointment */}
              <div className="bg-white rounded-2xl p-6 border border-[#f1f5f9] shadow-[0_4px_24px_rgba(0,25,60,0.04)]">
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-[#38bdf8] p-1 bg-[#f0f7ff] rounded-xl">event</span>
                  <span className="text-sm font-medium text-[#b60e3d]">Upcoming</span>
                </div>
                <h3 className="text-sm font-medium text-[#64748b] mb-1">Next Appointment</h3>
                <p className="text-xl font-medium text-[#00193c] font-bold">Nov 24, 2024</p>
                <p className="text-base text-[#64748b]">09:30 AM — Dr. Sunita Koirala</p>
                <div className="mt-6 pt-6 border-t border-[#f1f5f9] flex gap-3">
                  <button className="text-[#00193c] font-bold text-sm font-medium hover:underline">Reschedule</button>
                </div>
              </div>

              {/* Recent Lab Reports */}
              <div className="bg-white rounded-2xl p-6 border border-[#f1f5f9] shadow-[0_4px_24px_rgba(0,25,60,0.04)]">
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-[#38bdf8] p-1 bg-[#f0f7ff] rounded-xl">biotech</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-[10px] font-bold uppercase tracking-wider rounded-full">New Result</span>
                </div>
                <h3 className="text-sm font-medium text-[#64748b] mb-1">Recent Lab Reports</h3>
                <p className="text-xl font-medium text-[#00193c] font-bold">Complete Blood Count</p>
                <p className="text-base text-[#64748b]">Status: Finalized & Reviewed</p>
                <div className="mt-6 pt-6 border-t border-[#f1f5f9]">
                  <button className="text-[#00193c] font-bold text-sm font-medium hover:underline">View Full Report</button>
                </div>
              </div>

              {/* Outstanding Tasks */}
              <div className="bg-white rounded-2xl p-6 border border-[#f1f5f9] shadow-[0_4px_24px_rgba(0,25,60,0.04)]">
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-[#f59e0b] p-1 bg-[#fffbeb] rounded-xl">assignment</span>
                  <span className="text-sm font-medium text-[#64748b]">2 Tasks</span>
                </div>
                <h3 className="text-sm font-medium text-[#64748b] mb-1">Outstanding Tasks</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-amber-500 text-lg">pending</span>
                    <p className="text-base text-[#191c1e]">Update Insurance Info</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-amber-500 text-lg">pending</span>
                    <p className="text-base text-[#191c1e]">Complete Pre-visit Form</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Booking + Emergency */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Booking Card */}
            <div className="md:col-span-8 bg-[#00193c] rounded-2xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row justify-between items-center text-white overflow-hidden relative shadow-[0_4px_24px_rgba(0,25,60,0.12)]">
              <div className="z-10 text-center md:text-left space-y-6">
                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[32px] sm:leading-[36px] md:leading-[40px]">Schedule Your Next Visit</h2>
                <p className="text-lg text-[#94a3b8] max-w-md">
                  Access specialized care with Nepal&apos;s leading medical professionals. Book, manage, and track appointments in one place.
                </p>
                <button className="bg-[#da3054] text-white px-12 sm:px-16 py-5 sm:py-6 rounded-2xl font-bold text-lg sm:text-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_24px_rgba(218,48,84,0.3)]">
                  Book New Appointment
                </button>
              </div>
              <div className="hidden md:block relative z-10">
                <div className="h-64 w-64 bg-[#002d62] rounded-2xl shadow-2xl border-4 border-[#002d62] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[80px] text-white/30">person</span>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#002d62] opacity-20 -rotate-12 translate-x-1/4 translate-y-1/4 rounded-full blur-3xl"></div>
            </div>

            {/* Emergency Contact */}
            <div className="md:col-span-4 bg-[#f8fafc] rounded-2xl p-6 flex flex-col justify-between border border-[#f1f5f9]">
              <div>
                <h3 className="text-xl font-medium text-[#00193c] font-bold mb-1">Emergency Contact</h3>
                <p className="text-base text-[#64748b]">Update your emergency contact information to ensure we can reach your family during critical times.</p>
              </div>
              <button className="mt-6 flex items-center justify-center gap-3 px-6 py-3 bg-white border border-[#e2e8f0] text-[#00193c] font-bold rounded-xl hover:bg-[#f0f7ff] hover:border-[#38bdf8] transition-all">
                <span className="material-symbols-outlined">edit</span>
                <span>Manage Contacts</span>
              </button>
            </div>
          </section>

          {/* Medical History Table */}
          <section className="space-y-6">
            <div className="flex justify-between items-end">
              <h2 className="text-2xl font-semibold text-[#00193c]">Recent Medical Activity</h2>
              <a className="text-sm font-medium text-[#00193c] font-bold hover:underline cursor-pointer">View All Records</a>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden border border-[#f1f5f9] shadow-[0_4px_24px_rgba(0,25,60,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#f8fafc] border-b border-[#f1f5f9]">
                    <tr>
                      <th className="px-6 py-3 text-sm font-medium text-[#64748b] uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#64748b] uppercase tracking-wider">Activity</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#64748b] uppercase tracking-wider">Department</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#64748b] uppercase tracking-wider">Note</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#64748b] uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    <tr className="hover:bg-[#f8fafc] transition-colors">
                      <td className="px-6 py-6 text-base text-[#191c1e] whitespace-nowrap">Oct 12, 2024</td>
                      <td className="px-6 py-6 text-base text-[#191c1e] font-bold">Annual Wellness Exam</td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <span className="px-3 py-1 bg-[#f0f7ff] text-[#0c4a6e] text-xs font-medium rounded-full">General Medicine</span>
                      </td>
                      <td className="px-6 py-6 text-base text-[#64748b]">All parameters within normal range.</td>
                      <td className="px-6 py-6 text-right">
                        <button className="material-symbols-outlined text-[#94a3b8] hover:text-[#00193c] transition-colors">visibility</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-[#f8fafc] transition-colors">
                      <td className="px-6 py-6 text-base text-[#191c1e] whitespace-nowrap">Sep 05, 2024</td>
                      <td className="px-6 py-6 text-base text-[#191c1e] font-bold">Vaccination: Hep B</td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <span className="px-3 py-1 bg-[#f0f7ff] text-[#0c4a6e] text-xs font-medium rounded-full">Immunization</span>
                      </td>
                      <td className="px-6 py-6 text-base text-[#64748b]">Dose 3 of 3 completed.</td>
                      <td className="px-6 py-6 text-right">
                        <button className="material-symbols-outlined text-[#94a3b8] hover:text-[#00193c] transition-colors">visibility</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-[#f8fafc] transition-colors">
                      <td className="px-6 py-6 text-base text-[#191c1e] whitespace-nowrap">Aug 18, 2024</td>
                      <td className="px-6 py-6 text-base text-[#191c1e] font-bold">Pharmacy Refill</td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <span className="px-3 py-1 bg-[#f0f7ff] text-[#0c4a6e] text-xs font-medium rounded-full">Cardiology</span>
                      </td>
                      <td className="px-6 py-6 text-base text-[#64748b]">Amlodipine 5mg - 30 days.</td>
                      <td className="px-6 py-6 text-right">
                        <button className="material-symbols-outlined text-[#94a3b8] hover:text-[#00193c] transition-colors">visibility</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#f1f5f9] px-3 py-1 flex justify-between items-center z-50">
        <button
          onClick={() => setActiveNav('dashboard')}
          className={`flex flex-col items-center p-1 ${activeNav === 'dashboard' ? 'text-[#38bdf8] font-bold' : 'text-[#64748b]'}`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px]">Dashboard</span>
        </button>
        <button
          onClick={() => setActiveNav('appointments')}
          className={`flex flex-col items-center p-1 ${activeNav === 'appointments' ? 'text-[#38bdf8] font-bold' : 'text-[#64748b]'}`}
        >
          <span className="material-symbols-outlined">calendar_today</span>
          <span className="text-[10px]">Appts</span>
        </button>
        <button className="bg-[#00193c] text-white p-3 rounded-full -translate-y-6 shadow-lg">
          <span className="material-symbols-outlined">add</span>
        </button>
        <button
          onClick={() => setActiveNav('records')}
          className={`flex flex-col items-center p-1 ${activeNav === 'records' ? 'text-[#38bdf8] font-bold' : 'text-[#64748b]'}`}
        >
          <span className="material-symbols-outlined">folder_shared</span>
          <span className="text-[10px]">Records</span>
        </button>
        <button className="flex flex-col items-center p-1 text-[#64748b]">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px]">Settings</span>
        </button>
      </nav>
    </motion.div>
  );
}
