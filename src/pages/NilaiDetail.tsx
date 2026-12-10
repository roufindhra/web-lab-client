import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KelulusanBadge } from '@/components/nilai/KelulusanBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import {
  nilaiService,
  type NilaiDetail as NilaiDetailData,
  type NilaiPertemuan,
  type NilaiUjian,
} from '@/services'
import { cn } from '@/utils/cn'
import {
  formatNilai,
  formatRentangTanggal,
  formatTanggal,
  SUMBER_LABEL,
  TIPE_UJIAN_LABEL,
} from '@/utils/nilai'

export default function NilaiDetail() {
  const { slug } = useParams<{ slug: string }>()

  return <Detail key={slug} slug={slug} />
}

function Detail({ slug }: { slug?: string }) {
  const [detail, setDetail] = useState<NilaiDetailData | null>(null)
  const [isLoading, setIsLoading] = useState(Boolean(slug))
  const [openPertemuan, setOpenPertemuan] = useState<number | null>(null)

  useEffect(() => {
    if (!slug) return

    let cancelled = false

    nilaiService
      .detail(slug)
      .then((data) => {
        if (!cancelled) setDetail(data)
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
  }, [slug])

  if (isLoading) {
    return <DetailSkeleton />
  }

  if (!detail) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Link to="/nilai" className="text-sm font-medium text-primary hover:underline">
          ← Kembali ke daftar nilai
        </Link>
        <div className="mt-6 rounded-xl border border-gray-200 bg-surface shadow-sm">
          <EmptyState
            title="Data nilai tidak ditemukan"
            description="Praktikum ini tidak ditemukan atau kamu tidak terdaftar di dalamnya."
          />
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link to="/nilai" className="text-sm font-medium text-primary hover:underline">
        ← Kembali ke daftar nilai
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-surface-text">{detail.praktikum.label}</h1>
          <p className="mt-1 text-sm text-gray-500">Semester {detail.praktikum.semester}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-surface-container px-2.5 py-1 text-[11px] font-medium text-gray-600">
            Plug {detail.plug}
          </span>
          <span className="rounded-full bg-surface-container px-2.5 py-1 text-[11px] font-medium text-gray-600">
            Kelompok {detail.kelompok?.trim() || '-'}
          </span>
        </div>
      </div>

      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-surface-text">Pertemuan</h2>
          <p className="text-xs text-gray-500">{detail.pertemuan.length} pertemuan</p>
        </div>

        {detail.pertemuan.length === 0 ? (
          <div className="mt-3 rounded-xl border border-gray-200 bg-surface shadow-sm">
            <EmptyState
              title="Belum ada pertemuan"
              description="Daftar pertemuan akan muncul setelah dosen menyusun kurikulum praktikum."
            />
          </div>
        ) : (
          <div className="mt-3 overflow-hidden rounded-xl border border-gray-200 bg-surface shadow-sm">
            {detail.pertemuan.map((pertemuan) => (
              <PertemuanRow
                key={pertemuan.id}
                pertemuan={pertemuan}
                open={openPertemuan === pertemuan.id}
                onToggle={() =>
                  setOpenPertemuan(openPertemuan === pertemuan.id ? null : pertemuan.id)
                }
              />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-surface-text">Ujian</h2>
          <p className="text-xs text-gray-500">{detail.ujian.length} ujian selesai</p>
        </div>

        {detail.ujian.length === 0 ? (
          <div className="mt-3 rounded-xl border border-gray-200 bg-surface shadow-sm">
            <EmptyState
              title="Belum ada ujian selesai"
              description="Nilai ujian akan muncul setelah dosen atau asisten menyelesaikan penilaian."
            />
          </div>
        ) : (
          <div className="mt-3 space-y-4">
            {detail.ujian.map((ujian) => (
              <UjianCard key={ujian.id} ujian={ujian} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

interface PertemuanRowProps {
  pertemuan: NilaiPertemuan
  open: boolean
  onToggle: () => void
}

function PertemuanRow({ pertemuan, open, onToggle }: PertemuanRowProps) {
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface-container/50"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-accent text-xs font-bold text-primary">
          M{pertemuan.nomor}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-surface-text">
            {pertemuan.materi}
          </span>
          <span className="block text-xs text-gray-500">
            {formatRentangTanggal(pertemuan.tanggal_mulai, pertemuan.tanggal_selesai)}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-3">
          {pertemuan.tersedia ? (
            <span className="text-right">
              <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                Nilai
              </span>
              <span className="block text-sm font-bold text-surface-text">
                {formatNilai(pertemuan.total)}
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-500">
              <LockIcon />
              {formatTanggal(pertemuan.tersedia_pada)}
            </span>
          )}
          <ChevronIcon open={open} />
        </span>
      </button>

      {open && (
        <div className="border-t border-gray-100 bg-surface-container/30 px-4 py-3">
          {!pertemuan.tersedia ? (
            <p className="text-xs text-gray-500">
              Nilai pertemuan ini akan tersedia pada {formatTanggal(pertemuan.tersedia_pada)}.
            </p>
          ) : pertemuan.parameter.length === 0 ? (
            <p className="text-xs text-gray-500">Belum ada rincian parameter penilaian.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-[10px] uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="py-1.5 pr-4 font-semibold">Parameter</th>
                    <th className="py-1.5 pr-4 text-center font-semibold">Bobot</th>
                    <th className="py-1.5 text-right font-semibold">Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/60">
                  {pertemuan.parameter.map((parameter) => (
                    <tr key={parameter.nama}>
                      <td className="py-1.5 pr-4 text-surface-text">{parameter.nama}</td>
                      <td className="py-1.5 pr-4 text-center text-gray-600">
                        {parameter.bobot > 0 ? `${formatNilai(parameter.bobot)}%` : '-'}
                      </td>
                      <td className="py-1.5 text-right font-semibold text-surface-text">
                        {formatNilai(parameter.nilai)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function UjianCard({ ujian }: { ujian: NilaiUjian }) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-surface shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 p-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-surface-text">{ujian.nama}</h3>
            <span className="rounded-full bg-surface-container px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              {TIPE_UJIAN_LABEL[ujian.tipe] ?? ujian.tipe}
            </span>
            <KelulusanBadge status={ujian.status_kelulusan} />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {formatTanggal(ujian.tanggal)}
            {ujian.kkm !== null && ` · KKM ${formatNilai(ujian.kkm)}`}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-gray-400">Nilai</p>
          <p className="text-xl font-bold text-surface-text">{formatNilai(ujian.nilai)}</p>
        </div>
      </div>

      {ujian.komponen.length === 0 ? (
        <p className="px-4 py-3 text-xs text-gray-500">Belum ada komponen penilaian.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container text-[10px] uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-2 font-semibold">Komponen</th>
                <th className="px-4 py-2 font-semibold">Sumber</th>
                <th className="px-4 py-2 text-center font-semibold">Bobot</th>
                <th className="px-4 py-2 text-right font-semibold">Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ujian.komponen.map((komponen) => (
                <tr key={komponen.key}>
                  <td className="px-4 py-2 text-surface-text">{komponen.label}</td>
                  <td className="px-4 py-2 text-gray-500">
                    {SUMBER_LABEL[komponen.sumber] ?? komponen.sumber}
                  </td>
                  <td className="px-4 py-2 text-center text-gray-600">
                    {komponen.bobot > 0 ? `${formatNilai(komponen.bobot)}%` : '-'}
                  </td>
                  <td className="px-4 py-2 text-right font-semibold text-surface-text">
                    {komponen.nilai_tampilan || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={cn('h-4 w-4 text-gray-400 transition-transform', open && 'rotate-180')}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      className="h-3 w-3"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  )
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="h-4 w-36 animate-pulse rounded bg-gray-100" />
      <div className="mt-4 h-8 w-64 animate-pulse rounded bg-gray-100" />
      <div className="mt-8 h-44 animate-pulse rounded-xl border border-gray-200 bg-surface" />
      <div className="mt-6 h-44 animate-pulse rounded-xl border border-gray-200 bg-surface" />
    </div>
  )
}
