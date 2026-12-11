import { useEffect } from "react";

/**
 * Mengunci scroll halaman selama overlay (menu/drawer/modal) terbuka.
 * Mengembalikan nilai overflow body seperti semula saat overlay ditutup.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [locked]);
}
