import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudyProvider } from "@/context/StudyContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import VerseStudy from "./pages/VerseStudy";
import Practice from "./pages/Practice";
import Progress from "./pages/Progress";
import LoginPage from "./pages/LoginPage";
import RankingPage from "./pages/RankingPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AppContent() {
  const { user, isGuest, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-navy">
        <h1 className="font-hebrew text-6xl text-transparent bg-clip-text bg-gradient-gold animate-pulse mb-4" dir="rtl">
          אוֹר תּוֹרָה
        </h1>
        <p className="text-gold-light text-sm tracking-widest uppercase font-semibold animate-pulse">
          Loading...
        </p>
      </div>
    );
  }

  if (!user && !isGuest) {
    return <LoginPage />;
  }

  return (
    <StudyProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/study" element={<VerseStudy />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/ranking" element={<RankingPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </StudyProvider>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
