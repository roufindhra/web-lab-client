import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { cn } from "../utils/cn";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";

export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface NavbarProps {
  items: NavItem[];
  onLogout?: () => void;
  cartCount?: number;
  onOpenCart?: () => void;
  user?: {
    name: string;
    role: string;
  };
}

const ActiveLink: React.FC<NavItem & { onNavigate?: () => void }> = ({
  label,
  path,
  onNavigate,
}) => {
  return (
    <NavLink
      to={path}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex min-h-10 items-center whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium",
          isActive
            ? "text-primary font-bold underline underline-offset-4 decoration-primary decoration-2"
            : "text-primary font-semibold hover:bg-surface-container",
        )
      }
    >
      {label}
    </NavLink>
  );
};

const CartButton: React.FC<{
  count: number;
  onClick: () => void;
}> = ({ count, onClick }) => (
  <button
    onClick={onClick}
    className="relative flex h-11 w-11 items-center justify-center rounded-md text-surface-text hover:bg-surface-container focus:outline-none"
    aria-label="Buka keranjang"
  >
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
    {count > 0 && (
      <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
        {count}
      </span>
    )}
  </button>
);

export const Navbar: React.FC<NavbarProps> = ({
  items,
  onLogout,
  cartCount = 0,
  onOpenCart,
  user,
}) => {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const { pathname } = useLocation();

  // Menu otomatis tertutup saat path berubah (termasuk tombol back browser)
  // tanpa memanggil setState di dalam effect.
  const open = openPath === pathname;
  const toggleMobileMenu = () => setOpenPath(open ? null : pathname)

  useBodyScrollLock(open);

  // Back/forward browser juga menutup menu.
  useEffect(() => {
    const handlePopState = () => setOpenPath(null);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const closeMobileMenu = () => setOpenPath(null);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-surface shadow-xs">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="shrink-0 text-sm font-bold text-primary"
            onClick={closeMobileMenu}
          >
            Lab SGG
          </Link>

          {/* Menu desktop */}
          <div className="hidden items-center gap-1 lg:flex">
            {items.map((item) => (
              <ActiveLink key={item.path} {...item} />
            ))}
          </div>
        </div>

        {/* Area kanan desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          {onOpenCart && <CartButton count={cartCount} onClick={onOpenCart} />}

          <div className="ml-2 flex items-center gap-3 border-l border-gray-200 pl-3">
            {user ? (
              <>
                <div className="hidden max-w-40 text-right sm:block">
                  <p className="truncate text-xs font-semibold text-surface-text">
                    {user.name}
                  </p>
                  <p className="text-[10px] capitalize text-gray-500">
                    {user.role}
                  </p>
                </div>
                <Link to="/akun">
                  <Button variant="outline" size="sm">
                    Akun
                  </Button>
                </Link>
                {onLogout && (
                  <Button variant="outline" size="sm" onClick={onLogout}>
                    Logout
                  </Button>
                )}
              </>
            ) : (
              <Link to="/?login=1">
                <Button variant="primary" size="sm">
                  Masuk
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Tombol kanan mobile: keranjang + avatar + hamburger */}
        <div className="flex items-center gap-1.5 lg:hidden">
          {onOpenCart && <CartButton count={cartCount} onClick={onOpenCart} />}
          {user && (
            <Link
              to="/akun"
              aria-label="Buka halaman akun"
              className="flex h-11 w-11 items-center justify-center"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-accent text-xs font-semibold text-primary">
                {user.name.substring(0, 2).toUpperCase()}
              </span>
            </Link>
          )}
          <button
            onClick={toggleMobileMenu}
            className="flex h-11 w-11 items-center justify-center rounded-md text-surface-text hover:bg-surface-container focus:outline-none"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Menu mobile (dropdown) */}
      {open && (
        <div
          id="mobile-nav-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pt-2 pb-4 md:px-6">
            {items.map((item) => (
              <ActiveLink
                key={item.path}
                {...item}
                onNavigate={closeMobileMenu}
              />
            ))}

            <div className="mt-2 flex items-center gap-3 border-t border-gray-200 pt-3">
              {user ? (
                <>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-accent text-xs font-semibold text-primary">
                    {user.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-surface-text">
                      {user.name}
                    </p>
                    <p className="text-[10px] capitalize text-gray-500">
                      {user.role}
                    </p>
                  </div>
                  {onLogout && (
                    <Button variant="outline" size="sm" onClick={onLogout}>
                      Logout
                    </Button>
                  )}
                </>
              ) : (
                <Link
                  to="/?login=1"
                  onClick={closeMobileMenu}
                  className="w-full"
                >
                  <Button variant="primary" size="sm" className="w-full">
                    Masuk
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
