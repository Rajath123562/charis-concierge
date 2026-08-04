import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#1A0101] text-[#F3E5D8] p-8 md:p-16">
      <header className="flex justify-between items-center mb-16 border-b border-[#D4AF37]/20 pb-6">
        <h1 className="text-2xl font-serif text-[#D4AF37] tracking-widest">CHARIS</h1>
        <span className="text-xs uppercase tracking-widest text-[#F3E5D8]/70">Welcome Back</span>
      </header>

      <main className="max-w-5xl mx-auto space-y-16">
        {/* New Consultation Hero Card */}
        <section className="bg-gradient-to-r from-[#2A0202] to-[#3A0303] border border-[#D4AF37]/30 p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#D4AF37]"></div>
          <div className="mb-6 md:mb-0 flex items-center gap-6">
            <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center border border-[#D4AF37]/30">
              <span className="text-3xl">✨</span>
            </div>
            <div>
              <h2 className="text-3xl font-serif text-[#D4AF37] mb-2">Start New Consultation</h2>
              <p className="text-[#F3E5D8]/70 font-light">Let our AI concierge guide you to the perfect luxury gift. A few questions, one unforgettable present.</p>
            </div>
          </div>
          <Link 
            href="/chat"
            className="bg-[#D4AF37] text-[#2A0202] px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-[#F3E5D8] transition-all whitespace-nowrap shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center gap-3"
          >
            Begin <span>→</span>
          </Link>
        </section>

        {/* Restored Past Consultations */}
        <section>
          <h3 className="text-sm uppercase tracking-widest text-[#D4AF37]/70 mb-8 border-b border-[#D4AF37]/10 pb-2 inline-block">Past Consultations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#2A0202] p-6 rounded-xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-serif text-lg text-white">For Sarah</h4>
                  <p className="text-xs text-[#F3E5D8]/50">Birthday</p>
                </div>
                <span className="text-[9px] uppercase bg-green-900/40 text-green-400 px-2 py-1 rounded border border-green-700/50">Delivered</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">🎁</span>
                <p className="text-sm text-[#D4AF37]">Hermès Silk Scarf</p>
              </div>
              <p className="text-xs text-[#F3E5D8]/40 mt-4">$800 • Jul 15, 2026</p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#2A0202] p-6 rounded-xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-serif text-lg text-white">For James</h4>
                  <p className="text-xs text-[#F3E5D8]/50">Anniversary</p>
                </div>
                <span className="text-[9px] uppercase bg-green-900/40 text-green-400 px-2 py-1 rounded border border-green-700/50">Delivered</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">🖋️</span>
                <p className="text-sm text-[#D4AF37]">Montblanc Meisterstück</p>
              </div>
              <p className="text-xs text-[#F3E5D8]/40 mt-4">$650 • Jun 20, 2026</p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#2A0202] p-6 rounded-xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-serif text-lg text-white">For Mom</h4>
                  <p className="text-xs text-[#F3E5D8]/50">Mother's Day</p>
                </div>
                <span className="text-[9px] uppercase bg-green-900/40 text-green-400 px-2 py-1 rounded border border-green-700/50">Delivered</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">🕯️</span>
                <p className="text-sm text-[#D4AF37]">Diptyque Baies Candle</p>
              </div>
              <p className="text-xs text-[#F3E5D8]/40 mt-4">$350 • May 10, 2026</p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#2A0202] p-6 rounded-xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-serif text-lg text-white">For David</h4>
                  <p className="text-xs text-[#F3E5D8]/50">Promotion</p>
                </div>
                <span className="text-[9px] uppercase bg-amber-900/40 text-amber-400 px-2 py-1 rounded border border-amber-700/50">In Transit</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">🍾</span>
                <p className="text-sm text-[#D4AF37]">Dom Pérignon Vintage</p>
              </div>
              <p className="text-xs text-[#F3E5D8]/40 mt-4">$450 • Jul 28, 2026</p>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}