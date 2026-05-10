'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  location: string;
  avatar: string;
  available: boolean;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Sunita Koirala',
    specialty: 'Cardiology',
    experience: '15 years',
    rating: 4.9,
    reviews: 324,
    location: 'Kathmandu',
    avatar: 'SK',
    available: true,
  },
  {
    id: 2,
    name: 'Dr. Rajesh Thapa',
    specialty: 'Pediatrics',
    experience: '12 years',
    rating: 4.8,
    reviews: 256,
    location: 'Pokhara',
    avatar: 'RT',
    available: true,
  },
  {
    id: 3,
    name: 'Dr. Anita Sharma',
    specialty: 'General Medicine',
    experience: '10 years',
    rating: 4.7,
    reviews: 189,
    location: 'Lalitpur',
    avatar: 'AS',
    available: false,
  },
  {
    id: 4,
    name: 'Dr. Bikash Gurung',
    specialty: 'Orthopedics',
    experience: '18 years',
    rating: 4.9,
    reviews: 412,
    location: 'Kathmandu',
    avatar: 'BG',
    available: true,
  },
  {
    id: 5,
    name: 'Dr. Priya Maharjan',
    specialty: 'Dermatology',
    experience: '8 years',
    rating: 4.6,
    reviews: 145,
    location: 'Bhaktapur',
    avatar: 'PM',
    available: true,
  },
  {
    id: 6,
    name: 'Dr. Deepak Bhatta',
    specialty: 'Neurology',
    experience: '20 years',
    rating: 4.8,
    reviews: 367,
    location: 'Kathmandu',
    avatar: 'DB',
    available: false,
  },
  {
    id: 7,
    name: 'Dr. Maya Tamang',
    specialty: 'Gynecology',
    experience: '14 years',
    rating: 4.9,
    reviews: 298,
    location: 'Pokhara',
    avatar: 'MT',
    available: true,
  },
  {
    id: 8,
    name: 'Dr. Suresh Adhikari',
    specialty: 'General Medicine',
    experience: '9 years',
    rating: 4.5,
    reviews: 132,
    location: 'Biratnagar',
    avatar: 'SA',
    available: true,
  },
];

const specialties = [
  'All Specialties',
  'Cardiology',
  'Pediatrics',
  'General Medicine',
  'Orthopedics',
  'Dermatology',
  'Neurology',
  'Gynecology',
];

export default function FindDoctorPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === 'All Specialties' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-24 max-w-[1200px] mx-auto px-6 md:px-12"
    >
      {/* Page Header */}
      <div className="text-center mb-12 pt-8">
        <div className="inline-flex items-center gap-2 bg-[#f0f7ff] text-[#0c4a6e] px-4 py-1.5 rounded-full text-xs font-bold mb-6 border border-[#bfdbfe]/50">
          <span className="material-symbols-outlined text-[#38bdf8] text-lg">search</span>
          Find the Right Doctor
        </div>
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[40px] sm:leading-[48px] md:leading-[56px] mb-4 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">
          Find a Doctor
        </h1>
        <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
          Browse verified medical professionals across Nepal. Book consultations with specialists in every field.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="space-y-6 mb-12">
        {/* Search Bar */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]">search</span>
          <input
            type="text"
            placeholder="Search by doctor name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-[#f1f5f9] text-[#191c1e] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 transition-all"
          />
        </div>

        {/* Specialty Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {specialties.map((specialty) => (
            <button
              key={specialty}
              onClick={() => setSelectedSpecialty(specialty)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedSpecialty === specialty
                  ? 'bg-[#00193c] text-white'
                  : 'bg-[#f8fafc] text-[#64748b] border border-[#f1f5f9] hover:border-[#e2e8f0] hover:text-[#00193c]'
              }`}
            >
              {specialty}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
        {filteredDoctors.map((doctor) => (
          <motion.div
            key={doctor.id}
            whileHover={{ y: -4 }}
            className="bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:border-[#e2e8f0] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all"
          >
            {/* Top Row */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#0284c7] font-bold text-lg flex-shrink-0">
                {doctor.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-[#00193c] truncate">{doctor.name}</h3>
                <p className="text-sm text-[#64748b]">{doctor.specialty}</p>
              </div>
              <span
                className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  doctor.available
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {doctor.available ? 'Available' : 'Busy'}
              </span>
            </div>

            {/* Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-[#64748b]">
                <span className="material-symbols-outlined text-[#38bdf8] text-[18px]">work_history</span>
                {doctor.experience}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#64748b]">
                <span className="material-symbols-outlined text-[#38bdf8] text-[18px]">location_on</span>
                {doctor.location}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="material-symbols-outlined text-[18px] text-amber-500">star</span>
                <span className="font-semibold text-[#00193c]">{doctor.rating}</span>
                <span className="text-[#94a3b8]">({doctor.reviews} reviews)</span>
              </div>
            </div>

            {/* Book Button */}
            <button
              className={`w-full py-3 rounded-xl font-medium text-sm transition-all ${
                doctor.available
                  ? 'bg-[#00193c] text-white hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-[#f8fafc] text-[#94a3b8] cursor-not-allowed border border-[#f1f5f9]'
              }`}
              disabled={!doctor.available}
            >
              {doctor.available ? 'Book Appointment' : 'Unavailable'}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredDoctors.length === 0 && (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-[64px] text-[#e2e8f0] mb-4 block">person_off</span>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">No doctors found</h3>
          <p className="text-[#64748b]">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </motion.main>
  );
}
