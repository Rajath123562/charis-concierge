import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#2A0202] text-[#F3E5D8] flex flex-col items-center justify-center p-6 md:p-12 relative">
      <div className="max-w-3xl text-center space-y-8">
        <div className="inline-block border-b border-[#D4AF37]/40 pb-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
            Haute Gifting Concierge
          </span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-serif tracking-widest text-[#D4AF37] font-normal">
          CHARIS
        </h1>

        <p className="text-xl md:text-3xl font-light text-[#F3E5D8]/90 font-serif italic">
          "Thoughtful luxury, effortlessly curated."
        </p>

        <p className="text-sm md:text-base text-[#F3E5D8]/70 max-w-xl mx-auto leading-relaxed">
          Skip the endless catalogue browsing. CHARIS understands your relationship, occasion, and emotional intent to discover bespoke luxury gifts that leave a lasting memory.
        </p>

        <div className="pt-6">
          <Link 
            href="/auth"
            className="inline-block bg-[#D4AF37] text-[#2A0202] px-10 py-4 rounded-full text-sm uppercase tracking-widest font-semibold hover:bg-[#F3E5D8] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300"
          >
            Enter the Atelier
          </Link>
        </div>
      </div>
    </div>
  );
}