import { Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useSewaCart } from "@/contexts/SewaCartContext";
import { Navbar, type NavItem } from "./Navbar";
// import { Breadcrumb } from "@/components/ui/Breadcrumb";
import CartDrawer from "@/components/CartDrawer";
import Footer from "./Footer";

type MenuItem = NavItem & { authRequired?: boolean };

const menuItems: MenuItem[] = [
  { label: "Beranda", path: "/" },
  { label: "Dashboard", path: "/dashboard", authRequired: true },
  { label: "Nilai", path: "/nilai", authRequired: true },
  { label: "Peminjaman Alat", path: "/alat", authRequired: true },
  { label: "Sewa Alat", path: "/sewa" },
  { label: "Pembelajaran", path: "/akademik"},
  // TODO(riset): menu disembunyikan sampai halaman Riset siap. Aktifkan
  // kembali bersamaan dengan rute /riset di src/App.tsx.
  // { label: "Riset", path:"/riset" },
  // { label: "Design System Test", path: "/test" },
];

export default function MainLayout() {
  const { isAuthenticated, user, logout } = useAuth();
  const { items: cartItems, isCartOpen, openCart, closeCart } = useCart();
  const { items: sewaItems } = useSewaCart();

  const cartCount =
    (isAuthenticated ? cartItems.length : 0) + sewaItems.length;

  const visibleMenuItems: NavItem[] = menuItems.filter(
    (item) => !item.authRequired || isAuthenticated,
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-surface px-4 pt-4 text-center font-semibold text-primary sm:flex-nowrap sm:text-left md:px-6">
        <img
          src="/logo_upn.png"
          alt="Logo UPN"
          className="h-10 w-auto shrink-0 sm:h-14 lg:h-18"
        />
        <p className="min-w-0 text-[10px] leading-tight sm:text-xs lg:text-sm">
          PROGRAM STUDI TEKNIK GEOMATIKA <br />
          FAKULTAS TEKNOLOGI MINERAL <br />
          UPN "VETERAN" YOGYAKARTA
        </p>
        <img
          src="/blu-diktisaintek-1032.webp"
          alt="BLU DIKTISAINTEK"
          className="h-10 w-auto shrink-0 sm:h-14 lg:h-18"
        />
      </div>
      <Navbar
        items={visibleMenuItems}
        onLogout={() => void logout()}
        cartCount={cartCount}
        onOpenCart={openCart}
        user={
          isAuthenticated && user
            ? { name: user.nama, role: user.role }
            : undefined
        }
      />

      <main className="flex-1 overflow-x-clip">
        {/* overflow-x-clip, bukan -hidden: hidden menjadikan main scroll container
            dan mematikan position:sticky (TOC scroll-spy) di halaman di dalamnya */}
        {/* <Breadcrumb /> */}
        <Outlet />
      </main>

      <div className="mt-8 border-t pt-4">
        <Footer companyName="Laboratorium Survei Geodesi dan Geometri - UPN Veteran Yogyakarta" />
      </div>

      {isCartOpen && <CartDrawer onClose={closeCart} />}
    </div>
  );
}
