import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import GithubStats from "@/components/sections/GithubStats";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Skeleton from "@/components/ui/Skeleton";

const Testimonials = lazy(() => import("@/components/sections/Testimonials"));

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Arun Gupta | Full-Stack Developer & Data Science Engineer</title>
        <meta
          name="description"
          content="Portfolio of Arun Gupta — full-stack developer and data science engineer building React applications and ML-driven insight tools."
        />
      </Helmet>

      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Achievements />
      <GithubStats />
      <Suspense fallback={<div className="container-page py-24"><Skeleton className="h-96 w-full" /></div>}>
        <Testimonials />
      </Suspense>
      <Blog />
      <Contact />
    </>
  );
}
