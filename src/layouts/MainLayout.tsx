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
      <div className="mx-auto flex w-full max-w-7xl items-center justify-start gap-x-3 bg-surface px-4 py-3 text-left font-semibold text-primary sm:gap-x-4 md:px-6 md:py-4">
        <img
          src="/logo_upn.png"
          alt="Logo UPN"
          className="h-11 w-auto shrink-0 sm:h-14 lg:h-16"
        />
        <p className="min-w-0 text-xs leading-snug tracking-wide sm:text-sm lg:text-base">
          PROGRAM STUDI TEKNIK GEOMATIKA <br />
          FAKULTAS TEKNOLOGI MINERAL <br />
          UPN "VETERAN" YOGYAKARTA
        </p>
        <img
          src="/blu-diktisaintek-1032.webp"
          alt="BLU DIKTISAINTEK"
          className="ml-1 hidden h-11 w-auto shrink-0 sm:ml-3 sm:block sm:h-14 lg:h-16"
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
