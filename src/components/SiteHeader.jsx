import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const menuItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Repay Now', to: '/repay' },
  { label: 'Loan Calculator', to: '/loan-calculator' }
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-lg font-semibold transition-colors ${
      isActive ? 'bg-orange-100 text-[#d35400]' : 'text-[#f26d21] hover:bg-orange-100 hover:text-[#d35400]'
    }`;

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-slate-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.10)]">
      <div className="mx-auto flex h-[96px] w-full max-w-[1280px] items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#f26d21] text-xl font-bold text-[#f26d21]">
            K
          </div>
          <div>
            <p className="text-3xl font-black tracking-[0.12em] text-[#4a4a4a]">KASHLY</p>
            <p className="-mt-1 text-[10px] tracking-[0.16em] text-slate-500">FAST DIGITAL LOANS</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {menuItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/apply"
            className="ml-2 rounded-full bg-gradient-to-br from-[#f26a3e] to-[#e74c3c] px-6 py-2 text-lg font-bold text-white shadow-[0_4px_16px_rgba(242,106,62,0.28)] transition hover:opacity-90"
          >
            Apply Now
          </Link>
        </nav>

        <div className="hidden items-center gap-3 text-sm sm:text-base md:flex">
          <Link
            to="/login"
            className="rounded-full border border-[#f26d21] px-4 py-2 font-semibold text-[#f26d21] transition hover:bg-orange-50 sm:px-7 sm:py-3"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="rounded-full bg-[#f26d21] px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-[#df5d14] sm:px-7 sm:py-3"
          >
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="rounded-md border border-orange-200 p-2 text-[#f26d21] xl:hidden"
          aria-label="Toggle menu"
        >
          <span className="block h-0.5 w-6 bg-[#f26d21]" />
          <span className="my-1 block h-0.5 w-6 bg-[#f26d21]" />
          <span className="block h-0.5 w-6 bg-[#f26d21]" />
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-5 pb-5 pt-3 xl:hidden">
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/apply"
              className="mt-1 rounded-full bg-gradient-to-br from-[#f26a3e] to-[#e74c3c] px-5 py-2 text-center text-base font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Apply Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
