import Link from "next/link";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-[#2A0202] text-[#F3E5D8] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#3A0303] border border-[#D4AF37]/30 p-10 rounded-2xl text-center shadow-2xl backdrop-blur-sm">
        <h1 className="text-4xl font-serif text-[#D4AF37] mb-2 tracking-wider">CHARIS</h1>
        <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]/70 mb-8">Client Portal Access</p>

        <div className="space-y-4">
          <Link 
            href="/dashboard"
            className="block w-full bg-[#D4AF37] text-[#2A0202] py-4 rounded-lg uppercase tracking-widest text-xs font-bold hover:bg-[#F3E5D8] transition-all shadow-md"
          >
            Continue as Guest
          </Link>

          <button 
            disabled
            className="block w-full border border-[#D4AF37]/20 text-[#F3E5D8]/40 py-4 rounded-lg uppercase tracking-widest text-xs font-medium cursor-not-allowed"
          >
            VIP Member Access
          </button>
        </div>

        <p className="text-[10px] text-[#F3E5D8]/40 mt-8 uppercase tracking-wider">
          Private & Confidential • Member Services
        </p>
      </div>
    </div>
  );
}