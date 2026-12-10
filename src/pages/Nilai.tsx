import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { KelulusanBadge } from '@/components/nilai/KelulusanBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import { nilaiService, type NilaiPraktikumRingkas, type NilaiTerbaru } from '@/services'
import { formatNilai, formatTanggal } from '@/utils/nilai'

export default function Nilai() {
  const [items, setItems] = useState<NilaiPraktikumRingkas[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    nilaiService
      .list()
      .then((data) => {
        if (!cancelled) setItems(data)
      })
      .catch(() => {
        // Error sudah ditampilkan otomatis di modal global.
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-text">Nilai</h1>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          Nilai pertemuan dan ujian yang sudah tersedia untuk praktikum yang kamu ikuti.
        </p>
      </div>

      {isLoading ? (
        <ListSkeleton />
      ) : items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-gray-200 bg-surface shadow-sm">
          <EmptyState
            title="Belum ada praktikum"
            description="Nilai akan muncul setelah kamu terdaftar pada praktikum dan dosen atau asisten mengisi penilaian."
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <PraktikumCard key={item.praktikum.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

function PraktikumCard({ item }: { item: NilaiPraktikumRingkas }) {
  const terbaru = item.nilai_terbaru ?? []

  return (
    <Link
      to={`/nilai/${item.praktikum.slug}`}
      className="group flex flex-col rounded-xl border border-gray-200 bg-surface p-5 shadow-sm transition hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-surface-text group-hover:text-primary">
            {item.praktikum.label}
          </h2>
          <p className="mt-1 text-xs text-gray-500">Semester {item.praktikum.semester}</p>
        </div>
        <svg
          className="mt-1 h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-surface-container px-2 py-0.5 text-[11px] font-medium text-gray-600">
          Plug {item.plug}
        </span>
        <span className="rounded-full bg-surface-container px-2 py-0.5 text-[11px] font-medium text-gray-600">
          Kelompok {item.kelompok?.trim() || '-'}
        </span>
      </div>

      <div className="mt-4 border-t border-gray-100 pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Nilai terbaru
        </p>
        {terbaru.length === 0 ? (
          <p className="mt-1 text-xs text-gray-500">Belum ada nilai yang tersedia.</p>
        ) : (
          <ul className="mt-2 space-y-1.5">
            {terbaru.slice(0, 3).map((nilai, index) => (
              <BarisNilai key={`${nilai.tipe}-${nilai.judul}-${index}`} nilai={nilai} />
            ))}
          </ul>
        )}
      </div>
    </Link>
  )
}

function BarisNilai({ nilai }: { nilai: NilaiTerbaru }) {
  return (
    <li className="flex items-center justify-between gap-2 text-xs">
      <span className="min-w-0 truncate text-gray-600">
        <span className="font-medium text-surface-text">
          {nilai.tipe === 'ujian' ? 'Ujian' : 'Materi'}:
        </span>{' '}
        {nilai.judul}
        <span className="text-gray-400"> · {formatTanggal(nilai.tanggal)}</span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5">
        {nilai.status_kelulusan && <KelulusanBadge status={nilai.status_kelulusan} />}
        <span className="font-semibold text-surface-text">{formatNilai(nilai.nilai)}</span>
      </span>
    </li>
  )
}

function ListSkeleton() {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="h-44 animate-pulse rounded-xl border border-gray-200 bg-surface" />
      ))}
    </div>
  )
}
