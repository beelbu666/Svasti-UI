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
      className="bg-[#f7f9fb] text-[#191c1e] min-h-screen flex flex-col md:flex-row overflow-x-hidden"
    >
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-[#c4c6d1]/30 h-screen sticky top-0 z-50">
        <div className="px-6 py-16">
          <button
            onClick={() => onNavigate('home')}
            className="text-2xl font-semibold font-bold text-[#00193c] hover:opacity-80 transition-opacity"
          >
            Svasti Nepal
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
                    : 'text-[#43474f] hover:bg-[#f2f4f6]'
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
                    : 'text-[#43474f] hover:bg-[#f2f4f6]'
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
                    : 'text-[#43474f] hover:bg-[#f2f4f6]'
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
                    : 'text-[#43474f] hover:bg-[#f2f4f6]'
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
                    : 'text-[#43474f] hover:bg-[#f2f4f6]'
                }`}
              >
                <span className="material-symbols-outlined">payments</span>
                <span className="text-sm font-medium">Billing</span>
              </button>
            </li>
          </ul>
        </nav>
        <div className="p-6 border-t border-[#c4c6d1]/20">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 w-full px-6 py-3 text-[#b60e3d] font-bold hover:bg-[#ffdad6]/20 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Header */}
        <header className="bg-[#f7f9fb]/90 backdrop-blur-md sticky top-0 w-full z-40 border-b border-[#c4c6d1]/30 px-4 md:px-12 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-medium text-[#00193c]">Welcome back, Aryan Sharma</h2>
            <p className="text-xs text-[#43474f]">Patient ID: SV-20485-NP</p>
          </div>
          <div className="flex items-center gap-6">
            <button className="material-symbols-outlined text-[#43474f] hover:text-[#00193c] transition-colors">notifications</button>
            <div className="h-10 w-10 rounded-full bg-[#d7e2ff] flex items-center justify-center text-[#001b3f] font-bold">AS</div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="max-w-[1280px] mx-auto p-4 md:p-12 space-y-16">
          {/* Summary Cards */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Next Appointment */}
              <div className="bg-white rounded-xl p-6 border border-[#c4c6d1]/10" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)' }}>
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-[#00193c] p-1 bg-[#d7e2ff] rounded-lg">event</span>
                  <span className="text-sm font-medium text-[#b60e3d]">Upcoming</span>
                </div>
                <h3 className="text-sm font-medium text-[#43474f] mb-1">Next Appointment</h3>
                <p className="text-xl font-medium text-[#00193c] font-bold">Nov 24, 2024</p>
                <p className="text-base text-[#43474f]">09:30 AM — Dr. Sunita Koirala</p>
                <div className="mt-6 pt-6 border-t border-[#c4c6d1]/20 flex gap-3">
                  <button className="text-[#00193c] font-bold text-sm font-medium hover:underline">Reschedule</button>
                </div>
              </div>

              {/* Recent Lab Reports */}
              <div className="bg-white rounded-xl p-6 border border-[#c4c6d1]/10" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)' }}>
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-[#00193c] p-1 bg-[#d7e2ff] rounded-lg">biotech</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-[10px] font-bold uppercase tracking-wider rounded-full">New Result</span>
                </div>
                <h3 className="text-sm font-medium text-[#43474f] mb-1">Recent Lab Reports</h3>
                <p className="text-xl font-medium text-[#00193c] font-bold">Complete Blood Count</p>
                <p className="text-base text-[#43474f]">Status: Finalized & Reviewed</p>
                <div className="mt-6 pt-6 border-t border-[#c4c6d1]/20">
                  <button className="text-[#00193c] font-bold text-sm font-medium hover:underline">View Full Report</button>
                </div>
              </div>

              {/* Outstanding Tasks */}
              <div className="bg-white rounded-xl p-6 border border-[#c4c6d1]/10" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)' }}>
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-[#b60e3d] p-1 bg-[#ffdadb] rounded-lg">assignment</span>
                  <span className="text-sm font-medium text-[#43474f]">2 Tasks</span>
                </div>
                <h3 className="text-sm font-medium text-[#43474f] mb-1">Outstanding Tasks</h3>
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
            <div className="md:col-span-8 bg-[#00193c] rounded-xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row justify-between items-center text-white overflow-hidden relative">
              <div className="z-10 text-center md:text-left space-y-6">
                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[32px] sm:leading-[36px] md:leading-[40px]">Schedule Your Next Visit</h2>
                <p className="text-lg text-[#7796d1] max-w-md">
                  Access specialized care with Nepal&apos;s leading medical professionals. Book, manage, and track appointments in one place.
                </p>
                <button className="bg-[#da3054] text-white px-12 sm:px-16 py-5 sm:py-6 rounded-lg font-bold text-lg sm:text-xl transition-transform hover:scale-105 active:scale-95 shadow-lg">
                  Book New Appointment
                </button>
              </div>
              <div className="hidden md:block relative z-10">
                <div className="h-64 w-64 bg-[#002d62] rounded-xl shadow-2xl border-4 border-[#002d62] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[80px] text-white/30">person</span>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#002d62] opacity-20 -rotate-12 translate-x-1/4 translate-y-1/4 rounded-full blur-3xl"></div>
            </div>

            {/* Emergency Contact */}
            <div className="md:col-span-4 bg-[#e6e8ea] rounded-xl p-6 flex flex-col justify-between border border-[#c4c6d1]/20">
              <div>
                <h3 className="text-xl font-medium text-[#00193c] font-bold mb-1">Emergency Contact</h3>
                <p className="text-base text-[#43474f]">Update your emergency contact information to ensure we can reach your family during critical times.</p>
              </div>
              <button className="mt-6 flex items-center justify-center gap-3 px-6 py-3 bg-white border border-[#747781] text-[#00193c] font-bold rounded-lg hover:bg-[#eceef0] transition-colors">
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
            <div className="bg-white rounded-xl overflow-hidden border border-[#c4c6d1]/10" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)' }}>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#f2f4f6] border-b border-[#c4c6d1]/30">
                    <tr>
                      <th className="px-6 py-3 text-sm font-medium text-[#43474f] uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#43474f] uppercase tracking-wider">Activity</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#43474f] uppercase tracking-wider">Department</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#43474f] uppercase tracking-wider">Note</th>
                      <th className="px-6 py-3 text-sm font-medium text-[#43474f] uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#c4c6d1]/20">
                    <tr className="hover:bg-[#f2f4f6] transition-colors">
                      <td className="px-6 py-6 text-base text-[#191c1e] whitespace-nowrap">Oct 12, 2024</td>
                      <td className="px-6 py-6 text-base text-[#191c1e] font-bold">Annual Wellness Exam</td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <span className="px-3 py-1 bg-[#d7e2ff] text-[#001b3f] text-xs font-medium rounded-full">General Medicine</span>
                      </td>
                      <td className="px-6 py-6 text-base text-[#43474f]">All parameters within normal range.</td>
                      <td className="px-6 py-6 text-right">
                        <button className="material-symbols-outlined text-[#747781] hover:text-[#00193c] transition-colors">visibility</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-[#f2f4f6] transition-colors">
                      <td className="px-6 py-6 text-base text-[#191c1e] whitespace-nowrap">Sep 05, 2024</td>
                      <td className="px-6 py-6 text-base text-[#191c1e] font-bold">Vaccination: Hep B</td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <span className="px-3 py-1 bg-[#d7e2ff] text-[#001b3f] text-xs font-medium rounded-full">Immunization</span>
                      </td>
                      <td className="px-6 py-6 text-base text-[#43474f]">Dose 3 of 3 completed.</td>
                      <td className="px-6 py-6 text-right">
                        <button className="material-symbols-outlined text-[#747781] hover:text-[#00193c] transition-colors">visibility</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-[#f2f4f6] transition-colors">
                      <td className="px-6 py-6 text-base text-[#191c1e] whitespace-nowrap">Aug 18, 2024</td>
                      <td className="px-6 py-6 text-base text-[#191c1e] font-bold">Pharmacy Refill</td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <span className="px-3 py-1 bg-[#d7e2ff] text-[#001b3f] text-xs font-medium rounded-full">Cardiology</span>
                      </td>
                      <td className="px-6 py-6 text-base text-[#43474f]">Amlodipine 5mg - 30 days.</td>
                      <td className="px-6 py-6 text-right">
                        <button className="material-symbols-outlined text-[#747781] hover:text-[#00193c] transition-colors">visibility</button>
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
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#c4c6d1]/30 px-3 py-1 flex justify-between items-center z-50">
        <button
          onClick={() => setActiveNav('dashboard')}
          className={`flex flex-col items-center p-1 ${activeNav === 'dashboard' ? 'text-[#00193c] font-bold' : 'text-[#43474f]'}`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px]">Dashboard</span>
        </button>
        <button
          onClick={() => setActiveNav('appointments')}
          className={`flex flex-col items-center p-1 ${activeNav === 'appointments' ? 'text-[#00193c] font-bold' : 'text-[#43474f]'}`}
        >
          <span className="material-symbols-outlined">calendar_today</span>
          <span className="text-[10px]">Appts</span>
        </button>
        <button className="bg-[#00193c] text-white p-3 rounded-full -translate-y-6 shadow-lg">
          <span className="material-symbols-outlined">add</span>
        </button>
        <button
          onClick={() => setActiveNav('records')}
          className={`flex flex-col items-center p-1 ${activeNav === 'records' ? 'text-[#00193c] font-bold' : 'text-[#43474f]'}`}
        >
          <span className="material-symbols-outlined">folder_shared</span>
          <span className="text-[10px]">Records</span>
        </button>
        <button className="flex flex-col items-center p-1 text-[#43474f]">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px]">Settings</span>
        </button>
      </nav>
    </motion.div>
  );
}
