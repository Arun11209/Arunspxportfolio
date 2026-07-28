import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "@/context/ThemeContext";
import { useLenis } from "@/hooks/useLenis";
import AuroraBackground from "@/components/layout/AuroraBackground";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSocialBar from "@/components/layout/FloatingSocialBar";
import BackToTop from "@/components/layout/BackToTop";
import CommandMenu from "@/components/layout/CommandMenu";
import Loader from "@/components/layout/Loader";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  return (
    <ThemeProvider>
      {loading && <Loader onFinish={() => setLoading(false)} />}

      <div className="cursor-active relative min-h-screen">
        <AuroraBackground />
        <CustomCursor />
        <ScrollProgress />
        <CommandMenu />
        <Navbar />
        <FloatingSocialBar />

        <main>
          <AnimatedRoutes />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}
