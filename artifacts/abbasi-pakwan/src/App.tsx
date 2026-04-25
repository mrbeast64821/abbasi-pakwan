import { useEffect, useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import Menu from "@/pages/Menu";
import Services from "@/pages/Services";
import Gallery from "@/pages/Gallery";
import Booking from "@/pages/Booking";
import SignUp from "@/pages/SignUp";
import NotFound from "@/pages/not-found";
import CinematicLoader from "@/components/cinematic/CinematicLoader";
import LiquidBackground from "@/components/cinematic/LiquidBackground";
import FloatingSpices from "@/components/cinematic/FloatingSpices";
import GoldenGate from "@/components/cinematic/GoldenGate";
import SoundProvider from "@/components/cinematic/SoundProvider";
import AuthModalProvider from "@/components/cinematic/AuthModal";
import MouseSpotlight from "@/components/cinematic/MouseSpotlight";
import IdleSteam from "@/components/cinematic/IdleSteam";
import CursorMagic from "@/components/cinematic/CursorMagic";
import CRTScanlines from "@/components/cinematic/CRTScanlines";
import AmbientMusic from "@/components/cinematic/AmbientMusic";
import AudioVisualizer from "@/components/cinematic/AudioVisualizer";
import GoldDustOverlay from "@/components/cinematic/GoldDustOverlay";
import WaxSealProvider from "@/components/cinematic/WaxSeal";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/menu" component={Menu} />
          <Route path="/services" component={Services} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/booking" component={Booking} />
          <Route path="/signup" component={SignUp} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <GoldenGate />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function App() {
  const [showLoader, setShowLoader] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return sessionStorage.getItem("abbasi_entered") !== "1";
  });

  useEffect(() => {
    document.body.style.overflow = showLoader ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showLoader]);

  const handleEnter = () => {
    sessionStorage.setItem("abbasi_entered", "1");
    setShowLoader(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SoundProvider>
          <GoldDustOverlay>
            <WaxSealProvider>
              <AuthModalProvider>
                <LiquidBackground />
                <FloatingSpices count={18} />
                <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                  <Router />
                </WouterRouter>
                <MouseSpotlight />
                <IdleSteam />
                <CursorMagic />
                <CRTScanlines />
                <AmbientMusic />
                <AudioVisualizer />
                <Toaster />
                {showLoader && <CinematicLoader onEnter={handleEnter} />}
              </AuthModalProvider>
            </WaxSealProvider>
          </GoldDustOverlay>
        </SoundProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
