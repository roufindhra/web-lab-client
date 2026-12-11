import "@radix-ui/colors"

interface HeroProps {
  onLoginClick: () => void
  isAuthenticated?: boolean
}



export default function Hero({ onLoginClick, isAuthenticated = false }: HeroProps) {
  return (
    <section className="bg-surface-container text-black">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
        <p className="text-xs font-medium uppercase tracking-widest text-accent-orange sm:text-sm">
          Fakultas Teknologi Mineral — UPN "Veteran" Yogyakarta
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">
          Lab Survei Geodesi dan Geometri
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-gray sm:text-lg">
          Mendukung kegiatan praktikum survei, riset, dan pelayanan laboratorium
          bagi mahasiswa dan dosen Program Studi Teknik Geomatika.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onLoginClick}
            className="w-full rounded-md bg-accent-orange px-6 py-3 font-semibold text-white transition hover:brightness-110 sm:w-auto"
          >
            {isAuthenticated ? 'Dashboard Akun' : 'Login Mahasiswa / Asisten'}
          </button>
          <a
            href="#praktikum"
            className="w-full rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:brightness-110 sm:w-auto"
          >
            Lihat Praktikum
          </a>
        </div>
      </div>
    </section>
  )
}
