"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, Calendar as CalendarIcon, Clock, Video, User, CheckCircle2 } from "lucide-react";

export default function Schedule() {
  const [isBooked, setIsBooked] = useState(false);
  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"
  ];

  return (
    <div className="min-h-screen bg-background-light font-sans text-text-main pb-20 md:pb-0 md:flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-border-color fixed h-full z-10">
        <div className="p-6">
          <h1 className="text-2xl font-display font-bold text-primary-dark">CalmConnect</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/find" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-neutral-surface rounded-xl font-medium transition-colors">
            <ChevronLeft className="w-5 h-5" />
            Back to Search
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 max-w-3xl mx-auto w-full">
        {/* Header */}
        <header className="mb-8 flex items-center gap-4 md:hidden">
          <Link
            href="/find"
            aria-label="Back to Search"
            className="w-10 h-10 rounded-full bg-white border border-border-color flex items-center justify-center text-text-main focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </Link>
          <h1 className="text-xl font-display font-bold text-primary-dark">Schedule Session</h1>
        </header>

        <header className="hidden md:block mb-10">
          <h1 className="text-4xl font-display font-bold text-primary-dark">Schedule Session</h1>
          <p className="text-text-muted text-lg mt-2">Select a time that works best for you.</p>
        </header>

        {/* Therapist Info Card */}
        <div className="bg-white p-6 rounded-3xl border border-border-color mb-8 flex items-center gap-5">
          <Image src="https://picsum.photos/seed/therapist1/150/150" alt="Dr. Emily Chen" width={80} height={80} className="rounded-2xl object-cover" referrerPolicy="no-referrer" />
          <div>
            <h2 className="font-bold text-xl font-display text-text-main">Dr. Emily Chen</h2>
            <p className="text-primary-dark font-medium text-sm mb-2">Clinical Psychologist</p>
            <div className="flex items-center gap-3 text-sm text-text-muted">
              <div className="flex items-center gap-1">
                <Video className="w-4 h-4" />
                <span>Video Call</span>
              </div>
              <div className="w-1 h-1 bg-border-color rounded-full"></div>
              <span>50 min session</span>
            </div>
          </div>
        </div>

        {/* Calendar Section */}
        <section className="bg-white p-6 rounded-3xl border border-border-color mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg font-display">Select Date</h3>
            <div className="flex items-center gap-2 text-primary font-medium">
              <CalendarIcon className="w-5 h-5" />
              <span>October 2023</span>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2 mb-6 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
              <div key={i} className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">{day}</div>
            ))}
            
            {/* Empty cells for offset */}
            <div className="p-2"></div>
            <div className="p-2"></div>
            
            {/* Days */}
            {[...Array(14)].map((_, i) => {
              const date = i + 1;
              const isSelected = date === 24;
              const isPast = date < 23;
              
              return (
                <button 
                  key={i} 
                  disabled={isPast}
                  className={`
                    w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-medium transition-colors
                    ${isSelected ? "bg-primary text-white shadow-md" : ""}
                    ${!isSelected && !isPast ? "hover:bg-primary-light text-text-main" : ""}
                    ${isPast ? "text-border-color cursor-not-allowed" : ""}
                  `}
                >
                  {date}
                </button>
              );
            })}
          </div>
        </section>

        {/* Time Slots */}
        <section className="bg-white p-6 rounded-3xl border border-border-color mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Clock className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-lg font-display">Available Times</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {timeSlots.map((time, i) => (
              <button 
                key={i} 
                className={`
                  py-3 rounded-xl text-sm font-medium border transition-colors
                  ${i === 1 
                    ? "border-primary bg-primary-light text-primary-dark" 
                    : "border-border-color text-text-main hover:border-primary hover:text-primary"}
                `}
              >
                {time}
              </button>
            ))}
          </div>
        </section>

        {/* Action Button */}
        <div className="fixed bottom-0 left-0 w-full p-6 bg-white border-t border-border-color md:relative md:border-none md:bg-transparent md:p-0 z-50">
          {isBooked ? (
            <div className="w-full bg-green-50 text-green-700 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 border border-green-200">
              <CheckCircle2 className="w-6 h-6" />
              Booking Confirmed!
            </div>
          ) : (
            <button 
              onClick={() => setIsBooked(true)}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
            >
              Confirm Booking • $120
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
