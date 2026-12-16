import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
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
                <Skills />
                <Certifications />
                <Contact />
              </main>
              <Footer />
            </ErrorBoundary>
          )}
        </div>
      </LangProvider>
    </ThemeProvider>
  );
}
