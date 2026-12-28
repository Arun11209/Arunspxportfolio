import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Button from "@/components/ui/Button";

export default function NotFound() {
  useSetNavTone("light");
  return (
    <PageTransition>
      <Helmet>
        <title>Page Not Found | Arun Gupta</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="hero-pastel-wash flex min-h-[85svh] flex-col items-center justify-center px-6 text-center text-[#0f172a]">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-6 flex h-24 w-24 items-center justify-center"
        >
          <span
            className="absolute h-full w-full rounded-full border border-dashed border-indigo-400/60"
            style={{ animation: "spin-slow 12s linear infinite" }}
          />
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0f172a] font-[family-name:var(--font-display)] text-xl font-bold text-white shadow-lg">
            AG
          </span>
        </motion.div>

        <h1 className="display-xl text-7xl sm:text-8xl">404</h1>
        <p className="mt-4 max-w-md text-slate-600">
          This page wandered off the map. Head back home to explore projects, case studies and contact details.
        </p>
        <div className="mt-8">
          <Button as={Link} to="/" variant="dark" icon={<FiArrowLeft />} iconPosition="left">
            Back to Home
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
