import { lazy, Suspense, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

// Below-the-fold sections load as separate chunks; above-the-fold stays eager.
const Skills = lazy(() => import("./components/Skills"));
const Certifications = lazy(() => import("./components/Certifications"));
const Contact = lazy(() => import("./components/Contact"));

function SectionSkeleton({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 ${className}`}>
      <div className="h-8 w-56 animate-pulse rounded bg-accent-soft" />
      <div className="mt-6 h-40 animate-pulse rounded-lg bg-surface-card" />
    </div>
  );
}
import Loader from "./components/Loader";
import ErrorBoundary from "./components/ErrorBoundary";
import { LangProvider } from "./i18n";
import { ThemeProvider } from "./theme";

export default function App() {
  // Content mounts after the loader so hero entrance animations start
  // exactly as the loading screen lifts.
  const [ready, setReady] = useState(false);

  return (
    <ThemeProvider>
      <LangProvider>
        <div className="min-h-screen scroll-smooth bg-bg-base pt-16 text-text-main antialiased">
          {!ready && <Loader onDone={() => setReady(true)} />}
          {ready && (
            <ErrorBoundary>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-contrast"
              >
                Langsung ke konten / Skip to content
              </a>
              <Navbar />
              <main id="main-content" tabIndex={-1} className="outline-none">
                <Hero />
                <About />
                <Projects />
                <Suspense fallback={<SectionSkeleton className="min-h-[430px]" />}>
                  <Skills />
                </Suspense>
                <Suspense fallback={<SectionSkeleton className="min-h-[560px]" />}>
                  <Certifications />
                </Suspense>
                <Suspense fallback={<SectionSkeleton className="min-h-[360px]" />}>
                  <Contact />
                </Suspense>
              </main>
              <Footer />
            </ErrorBoundary>
          )}
        </div>
      </LangProvider>
    </ThemeProvider>
  );
}
