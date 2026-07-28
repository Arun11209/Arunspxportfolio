import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import Button from "@/components/ui/Button";
import logo from "@/assets/logo-mark.png";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Arun Gupta</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative mb-8 flex h-28 w-28 items-center justify-center"
        >
          <span className="absolute h-full w-full animate-spin rounded-full border border-dashed border-[var(--color-accent-violet)]/40" style={{ animationDuration: "10s" }} />
          <img src={logo} alt="ARUN SPX007" className="h-16 w-16 rounded-xl object-cover" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-[family-name:var(--font-display)] text-7xl font-bold text-gradient sm:text-8xl"
        >
          404
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.6 }}
          className="mt-4 max-w-md text-current/60"
        >
          This route wandered off the map. The page you're looking for doesn't exist — or moved somewhere I haven't linked yet.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26, duration: 0.6 }} className="mt-8">
          <Button as={Link} to="/" variant="primary" icon={<FiArrowLeft />} iconPosition="left" data-cursor="link">
            Back to Home
          </Button>
        </motion.div>
      </section>
    </>
  );
}
