import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Work from "./pages/Work";
import Principles from "./pages/Principles";
import Writing from "./pages/Writing";
import About from "./pages/About";
import Install from "./pages/Install";
import FAQ from "./pages/FAQ";
import AICapitalScale from "./pages/AICapitalScale";
import MedtronicCaseStudy from "./pages/MedtronicCaseStudy";
import Speaking from "./pages/Speaking";
import SVPolicyMap from "./pages/SVPolicyMap";
import SoCalPolicyMap from "./pages/SoCalPolicyMap";
import BlogHealthcareAIGovernance from "./pages/BlogHealthcareAIGovernance";
import GovernanceFramework from "./pages/GovernanceFramework";
import MeasuringROI from "./pages/MeasuringROI";
import AgenticAI from "./pages/AgenticAI";
import AxivaBriefing from "./pages/AxivaBriefing";
import IDPDecisionSystem from "./pages/IDPDecisionSystem";
import ResumeMatchPro from "./pages/ResumeMatchPro";
import EbookReadingPlanner from "./pages/EbookReadingPlanner";
import ResearchInformatics from "./pages/ResearchInformatics";
import ResearchVisionFrameworks from "./pages/ResearchVisionFrameworks";
import ResearchWishToSystem from "./pages/ResearchWishToSystem";
import BookYourHealthDataAI from "./pages/BookYourHealthDataAI";
import TheNumberThatLooksFine from "./pages/TheNumberThatLooksFine";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/work" element={<Work />} />
            <Route path="/ai-capital-scale" element={<AICapitalScale />} />
            <Route path="/case-studies/medtronic-770-to-780" element={<MedtronicCaseStudy />} />
            <Route path="/principles" element={<Principles />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/about" element={<About />} />
            <Route path="/install" element={<Install />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/speaking" element={<Speaking />} />
            <Route path="/sv-policy-map" element={<SVPolicyMap />} />
            <Route path="/socal-policy-map" element={<SoCalPolicyMap />} />
            <Route path="/writing/healthcare-ai-governance-executive-competency" element={<BlogHealthcareAIGovernance />} />
            <Route path="/healthcare-ai-governance-framework" element={<GovernanceFramework />} />
            <Route path="/measuring-roi-of-ai-in-healthcare" element={<MeasuringROI />} />
            <Route path="/agentic-ai-in-clinical-and-operational-workflows" element={<AgenticAI />} />
            <Route path="/axiva-daily-briefing" element={<AxivaBriefing />} />
            <Route path="/idp-decision-system" element={<IDPDecisionSystem />} />
            <Route path="/resume-match-pro" element={<ResumeMatchPro />} />
            <Route path="/ebook-reading-planner" element={<EbookReadingPlanner />} />
            <Route path="/research-informatics-hpc" element={<ResearchInformatics />} />
            <Route path="/research-vision-frameworks" element={<ResearchVisionFrameworks />} />
            <Route path="/writing/research-computing-wish-to-system" element={<ResearchWishToSystem />} />
            <Route path="/your-health-your-data-your-ai" element={<BookYourHealthDataAI />} />
            <Route path="/writing/the-number-that-looks-fine" element={<TheNumberThatLooksFine />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
