import { Component, type ReactNode } from "react";
import { RefreshCw, Terminal } from "lucide-react";

/**
 * Last-resort guard: a render error in any section shows a recoverable
 * fallback panel instead of a blank page.
 */
export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error(error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-16 sm:px-6">
        <div className="w-full rounded-lg border border-surface-border bg-surface-card p-6 text-center sm:p-8" role="alert">
          <Terminal size={28} aria-hidden="true" className="mx-auto text-danger" />
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text-main">
            Terjadi kesalahan
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            Halaman ini tidak bisa dimuat dengan benar. | Something went wrong while loading this page.
          </p>
          <p className="mt-3 font-mono text-xs text-text-muted">
            GET /portfolio <span className="text-danger">500</span>
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-mono text-sm font-medium text-primary-contrast transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Muat ulang / Reload
          </button>
        </div>
      </main>
    );
  }
}
