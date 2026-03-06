import Image from "next/image";
import Link from "next/link";
import { Search, Filter, Star, MapPin, Video, ChevronLeft, Calendar } from "lucide-react";

export default function FindTherapist() {
  const therapists = [
    {
      id: 1,
      name: "Dr. Emily Chen",
      title: "Clinical Psychologist",
      rating: 4.9,
      reviews: 156,
      tags: ["Anxiety", "Depression", "Trauma"],
      image: "therapist1",
      available: "Today",
      price: "$120/session",
    },
    {
      id: 2,
      name: "Dr. Marcus Johnson",
      title: "Cognitive Behavioral Therapist",
      rating: 4.8,
      reviews: 124,
      tags: ["CBT", "Stress", "Relationships"],
      image: "therapist2",
      available: "Tomorrow",
      price: "$110/session",
    },
    {
      id: 3,
      name: "Sarah Williams, LCSW",
      title: "Licensed Clinical Social Worker",
      rating: 4.9,
      reviews: 89,
      tags: ["Family Therapy", "Grief", "Life Transitions"],
      image: "therapist3",
      available: "This week",
      price: "$95/session",
    },
    {
      id: 4,
      name: "Dr. David Rodriguez",
      title: "Psychiatrist",
      rating: 4.7,
      reviews: 210,
      tags: ["Medication Management", "ADHD", "Bipolar"],
      image: "therapist4",
      available: "Next week",
      price: "$150/session",
    },
  ];

  return (
    <div className="min-h-screen bg-background-light font-sans text-text-main pb-20 md:pb-0 md:flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-border-color fixed h-full z-10">
        <div className="p-6">
          <h1 className="text-2xl font-display font-bold text-primary-dark">CalmConnect</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-neutral-surface rounded-xl font-medium transition-colors">
            <ChevronLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 max-w-4xl mx-auto w-full">
        {/* Header */}
        <header className="mb-8 flex items-center gap-4 md:hidden">
          <Link
            href="/"
            aria-label="Back to Dashboard"
            className="w-10 h-10 rounded-full bg-white border border-border-color flex items-center justify-center text-text-main focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </Link>
          <h1 className="text-2xl font-display font-bold text-primary-dark">Find Therapist</h1>
        </header>

        <header className="hidden md:block mb-10">
          <h1 className="text-4xl font-display font-bold text-primary-dark">Find Therapist</h1>
          <p className="text-text-muted text-lg mt-2">Discover the right professional for your journey.</p>
        </header>

        {/* Search and Filter */}
        <div className="flex gap-3 mb-8">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" aria-hidden="true" />
            <input 
              type="text" 
              aria-label="Search therapists"
              placeholder="Search by name, specialty, or condition..." 
              className="w-full bg-white border border-border-color rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <button
            aria-label="Filter therapists"
            className="w-14 h-14 bg-white border border-border-color rounded-2xl flex items-center justify-center text-text-main hover:bg-neutral-surface transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <Filter className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          {["All", "Anxiety", "Depression", "Relationships", "Stress", "Trauma"].map((cat, i) => (
            <button 
              key={i} 
              className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                i === 0 
                  ? "bg-primary text-white" 
                  : "bg-white border border-border-color text-text-muted hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="space-y-4">
          {therapists.map((therapist) => (
            <div key={therapist.id} className="bg-white p-5 rounded-3xl border border-border-color hover:shadow-md transition-all flex flex-col sm:flex-row gap-5">
              <div className="relative shrink-0">
                <Image src={`https://picsum.photos/seed/${therapist.image}/120/120`} alt={therapist.name} width={128} height={128} className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                <div className="absolute -bottom-2 -right-2 bg-white p-1 rounded-full shadow-sm">
                  <div className="bg-green-100 text-green-700 p-1.5 rounded-full">
                    <Video className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-lg font-display text-text-main">{therapist.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-current text-yellow-500" />
                    <span className="text-sm font-bold text-yellow-700">{therapist.rating}</span>
                  </div>
                </div>
                
                <p className="text-primary-dark font-medium text-sm mb-3">{therapist.title}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {therapist.tags.map((tag, i) => (
                    <span key={i} className="bg-neutral-surface text-text-muted px-2.5 py-1 rounded-md text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border-color">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-text-muted">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium text-text-main">{therapist.available}</span>
                    </div>
                    <div className="w-1 h-1 bg-border-color rounded-full"></div>
                    <div className="font-medium text-text-main">{therapist.price}</div>
                  </div>
                  <Link href="/schedule" className="bg-primary text-white px-6 py-2.5 rounded-xl font-medium hover:bg-primary-dark transition-colors w-full sm:w-auto text-sm text-center">
                    Book Session
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
