import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bharat Saksham AI | Proactive Citizen Welfare",
  description: "Government should find citizens, not citizens find government.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* EMERGENCY TAILWIND INJECTION - BYPASSES ALL BUNDLER ERRORS */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              darkMode: 'class',
              theme: {
                extend: {
                  colors: {
                    primary: '#FF9933',
                    secondary: '#138808',
                    neutral: {
                      950: '#0a0a0a',
                    }
                  }
                }
              }
            }
          `
        }} />
        <style dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;300;400;700;900&display=swap');
            body { font-family: 'Inter', sans-serif; background-color: #0a0a0a; color: white; }
            .glass-card { 
              background: rgba(255, 255, 255, 0.03); 
              backdrop-filter: blur(16px); 
              border: 1px solid rgba(255, 255, 255, 0.1); 
              border-radius: 1.5rem;
            }
            .hero-gradient {
              background: linear-gradient(135deg, #FF9933 0%, #FFFFFF 50%, #138808 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            ::-webkit-scrollbar { display: none; }
            @keyframes slideUp {
              from { transform: translateY(100%); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
            .animate-slide-up {
              animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
          `
        }} />
      </head>
      <body className={`${inter.className} antialiased selection:bg-primary/30`}>
        <AuthProvider>
          <div className="relative min-h-screen w-full">
            {/* Ambient Background Gradients */}
            <div className="fixed top-0 -z-10 h-full w-full pointer-events-none overflow-hidden">
              <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-orange-500/10 blur-[120px]"></div>
              <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-green-500/10 blur-[120px]"></div>
            </div>
            
            {/* Main Content */}
            <div className="relative z-10">
              {children}
            </div>

            {/* SPONSOR INTEGRATION: Alchemyst AI Proactive Insight Toast */}
            <div className="fixed bottom-8 right-8 z-[100] animate-slide-up">
              <div className="glass-card px-6 py-4 border-primary/30 bg-primary/10 shadow-2xl flex items-center gap-4">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em]">Alchemyst AI Insight</p>
                  <p className="text-xs font-bold text-white">AI is scanning 42 new schemes for your profile...</p>
                </div>
              </div>
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}