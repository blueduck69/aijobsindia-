import { Link, NavLink } from "react-router-dom";
import LogoMark from "./LogoMark";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <LogoMark className="size-9 shrink-0" />
          <span className="font-display text-[15px] leading-none tracking-tight sm:text-base">
            <span className="text-brand">AI</span> Jobs India
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-2 py-1.5 text-sm transition-colors ${
                isActive
                  ? "font-bold text-ink underline decoration-highlight decoration-[3px] underline-offset-[6px]"
                  : "font-medium text-muted hover:text-ink"
              }`
            }
          >
            Find jobs
          </NavLink>
          <NavLink
            to="/tools"
            className={({ isActive }) =>
              `px-2 py-1.5 text-sm transition-colors ${
                isActive
                  ? "font-bold text-ink underline decoration-highlight decoration-[3px] underline-offset-[6px]"
                  : "font-medium text-muted hover:text-ink"
              }`
            }
          >
            Tools
          </NavLink>
          <Link
            to="/post"
            className="inline-flex items-center gap-1.5 border-2 border-ink bg-highlight px-3 py-1.5 text-sm font-bold tracking-[0.06em] text-ink uppercase shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Post a job
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
