import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Search, Home, MessageCircle, User, ChevronRight, Play, Star } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background-light font-sans text-text-main pb-20 md:pb-0 md:flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-border-color fixed h-full z-10">
        <div className="p-6">
          <h1 className="text-2xl font-display font-bold text-primary-dark">CalmConnect</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="#" className="flex items-center gap-3 px-4 py-3 bg-primary-light text-primary-dark rounded-xl font-medium">
            <Home className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/find" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-neutral-surface rounded-xl font-medium transition-colors">
            <Search className="w-5 h-5" />
            Find Therapist
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-neutral-surface rounded-xl font-medium transition-colors">
            <Calendar className="w-5 h-5" />
            Appointments
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-neutral-surface rounded-xl font-medium transition-colors">
            <MessageCircle className="w-5 h-5" />
            Messages
          </Link>
        </nav>
        <div className="p-4 border-t border-border-color">
          <div className="flex items-center gap-3 px-4 py-3">
            <Image src="https://picsum.photos/seed/user1/100/100" alt="User" width={40} height={40} className="rounded-full object-cover" referrerPolicy="no-referrer" />
            <div>
              <p className="font-medium text-sm">Sarah Jenkins</p>
              <p className="text-xs text-text-muted">View Profile</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 max-w-5xl mx-auto w-full">
        {/* Header Mobile */}
        <header className="flex justify-between items-center mb-8 md:hidden">
          <div>
            <p className="text-text-muted text-sm font-medium">Good Morning,</p>
            <h1 className="text-2xl font-display font-bold text-primary-dark">Sarah</h1>
          </div>
          <Image src="https://picsum.photos/seed/user1/100/100" alt="User" width={48} height={48} className="rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
        </header>

        {/* Header Desktop */}
        <header className="hidden md:block mb-10">
          <p className="text-text-muted text-lg font-medium">Good Morning,</p>
          <h1 className="text-4xl font-display font-bold text-primary-dark mt-1">Sarah Jenkins</h1>
        </header>

        {/* Mood Tracker */}
        <section className="mb-10">
          <h2 className="text-lg font-bold mb-4 font-display">How are you feeling today?</h2>
          <div className="flex justify-between gap-2 md:gap-4">
            {[
              { emoji: "😢", label: "Sad" },
              { emoji: "😕", label: "Anxious" },
              { emoji: "😐", label: "Neutral" },
              { emoji: "🙂", label: "Good" },
              { emoji: "😄", label: "Great" },
            ].map((mood, i) => (
              <button key={i} className="flex flex-col items-center gap-2 flex-1 bg-white py-4 rounded-2xl border border-border-color hover:border-primary hover:bg-primary-light transition-all shadow-sm">
                <span className="text-3xl">{mood.emoji}</span>
                <span className="text-xs font-medium text-text-muted">{mood.label}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Upcoming Session */}
            <section>
              <div className="flex justify-between items-end mb-4">
                <h2 className="text-lg font-bold font-display">Upcoming Session</h2>
                <Link href="#" className="text-sm text-primary font-medium hover:underline">View all</Link>
              </div>
              <div className="bg-primary-dark text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full -ml-8 -mb-8"></div>
                
                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex gap-4 items-center">
                    <Image src="https://picsum.photos/seed/therapist1/150/150" alt="Dr. Emily Chen" width={64} height={64} className="rounded-2xl object-cover border-2 border-white/20" referrerPolicy="no-referrer" />
                    <div>
                      <h3 className="font-bold text-lg">Dr. Emily Chen</h3>
                      <p className="text-white/80 text-sm">Clinical Psychologist</p>
                    </div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current text-yellow-400" /> 4.9
                  </div>
                </div>
                
                <div className="relative z-10 mt-6 bg-white/10 rounded-2xl p-4 flex items-center justify-between backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-white/70" />
                      <span>Today, Oct 24</span>
                    </div>
                    <div className="w-1 h-1 bg-white/30 rounded-full"></div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-white/70" />
                      <span>10:00 AM</span>
                    </div>
                  </div>
                </div>
                
                <div className="relative z-10 mt-6 flex gap-3">
                  <button className="flex-1 bg-white text-primary-dark font-bold py-3 rounded-xl hover:bg-primary-light transition-colors">
                    Join Session
                  </button>
                  <button
                    aria-label="Message Therapist"
                    className="px-4 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>

            {/* Recommended Therapists */}
            <section>
              <div className="flex justify-between items-end mb-4">
                <h2 className="text-lg font-bold font-display">Recommended for you</h2>
                <Link href="#" className="text-sm text-primary font-medium hover:underline">See more</Link>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Dr. Marcus Johnson", spec: "Anxiety & Depression", img: "therapist2", rating: "4.8", reviews: "124" },
                  { name: "Sarah Williams, LCSW", spec: "Relationship Issues", img: "therapist3", rating: "4.9", reviews: "89" },
                ].map((therapist, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-border-color flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-4">
                      <Image src={`https://picsum.photos/seed/${therapist.img}/100/100`} alt={therapist.name} width={56} height={56} className="rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <h3 className="font-bold text-text-main">{therapist.name}</h3>
                        <p className="text-sm text-text-muted">{therapist.spec}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 fill-current text-yellow-400" />
                          <span className="text-xs font-medium">{therapist.rating}</span>
                          <span className="text-xs text-text-muted">({therapist.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                    <button
                      aria-label={`View ${therapist.name}'s profile`}
                      className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            {/* Daily Exercises */}
            <section>
              <h2 className="text-lg font-bold mb-4 font-display">Daily Exercises</h2>
              <div className="space-y-4">
                <div className="bg-warm-white p-5 rounded-3xl border border-[#f0e5d8] relative overflow-hidden group cursor-pointer">
                  <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-[#f0e5d8]/50 to-transparent"></div>
                  <div className="relative z-10">
                    <span className="text-xs font-bold text-[#b88655] uppercase tracking-wider mb-2 block">Meditation</span>
                    <h3 className="font-bold text-lg mb-1">Mindful Breathing</h3>
                    <p className="text-sm text-text-muted mb-4">5 mins • Focus</p>
                    <button
                      aria-label="Start Mindful Breathing exercise"
                      className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#b88655] group-hover:scale-110 transition-transform focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Play className="w-4 h-4 ml-1" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#f0f4f8] p-5 rounded-3xl border border-[#dce5ed] relative overflow-hidden group cursor-pointer">
                  <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-[#dce5ed]/50 to-transparent"></div>
                  <div className="relative z-10">
                    <span className="text-xs font-bold text-[#5c82a6] uppercase tracking-wider mb-2 block">Journaling</span>
                    <h3 className="font-bold text-lg mb-1">Gratitude Log</h3>
                    <p className="text-sm text-text-muted mb-4">10 mins • Reflection</p>
                    <button
                      aria-label="Start Gratitude Log exercise"
                      className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#5c82a6] group-hover:scale-110 transition-transform focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Play className="w-4 h-4 ml-1" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-border-color px-6 py-4 flex justify-between items-center z-50 pb-safe">
        <Link href="#" className="flex flex-col items-center gap-1 text-primary">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/find" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <Search className="w-6 h-6" />
          <span className="text-[10px] font-medium">Find</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] font-medium">Schedule</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <MessageCircle className="w-6 h-6" />
          <span className="text-[10px] font-medium">Chat</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
