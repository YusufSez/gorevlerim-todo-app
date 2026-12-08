import { NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="border-b border-teal-900/10 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <NavLink to="/" className="group flex items-center gap-2 no-underline">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-teal-50 shadow-sm transition group-hover:bg-teal-800"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-slate-900">
            Görevlerim
          </span>
        </NavLink>

        <nav aria-label="Ana menü" className="flex items-center gap-1 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 no-underline transition ${
                isActive
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:bg-teal-50 hover:text-teal-900'
              }`
            }
            end
          >
            Görevler
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 no-underline transition ${
                isActive
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:bg-teal-50 hover:text-teal-900'
              }`
            }
          >
            Hakkında
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
