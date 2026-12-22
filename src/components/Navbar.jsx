import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, FlaskConical, Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home', end: true, type: 'route' },
  { to: '/subjects', label: 'Subjects', type: 'route' },
  { to: '/#about', label: 'About', type: 'anchor' },
  { to: '/#features', label: 'Features', type: 'anchor' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const routeLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const anchorLinkClass =
    'rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-slate-900"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <FlaskConical className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-slate-900">
              CS Virtual Labs
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-500">
              GATE CS Platform
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((item) =>
            item.type === 'route' ? (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={routeLinkClass}
              >
                {item.label}
              </NavLink>
            ) : (
              <Link key={item.to} to={item.to} className={anchorLinkClass}>
                {item.label}
              </Link>
            )
          )}
          <Link
            to="/subjects"
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Explore Subjects
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) =>
              item.type === 'route' ? (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={routeLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  className={anchorLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/subjects"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Explore Subjects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
