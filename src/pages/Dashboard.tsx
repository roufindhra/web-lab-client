import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { KelulusanBadge } from '@/components/nilai/KelulusanBadge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { useAuth } from '@/contexts/AuthContext'
import { nilaiService, type NilaiPraktikumRingkas } from '@/services'
import { formatNilai, formatTanggal } from '@/utils/nilai'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {user && (
        <div className="mt-6 rounded-lg border bg-white p-6">
          <p className="text-lg font-semibold">{user.nama}</p>
          <p className="mt-1 text-sm text-gray-600">
            NIM: {user.nim} · Role: {user.role}
          </p>
        </div>
      )}

      <NilaiTerbaruCard />
    </section>
  )
}

function NilaiTerbaruCard() {
  const [items, setItems] = useState<NilaiPraktikumRingkas[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    nilaiService
      .list({ silent: true })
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

  const terbaru = items
    .flatMap((item) =>
      (item.nilai_terbaru ?? []).map((nilai) => ({
        ...nilai,
        praktikum: item.praktikum.label,
        slug: item.praktikum.slug,
      })),
    )
    .sort((a, b) => (b.tanggal ?? '').localeCompare(a.tanggal ?? ''))
    .slice(0, 3)

  return (
    <Card className="mt-6">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Nilai</CardTitle>
        <Link to="/nilai" className="text-xs font-semibold text-primary hover:underline">
          Lihat semua
        </Link>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="py-2 text-sm text-gray-500">Memuat...</p>
        ) : terbaru.length === 0 ? (
          <EmptyState
            title="Belum ada nilai"
            description="Nilai pertemuan dan ujian yang sudah tersedia akan muncul di sini."
            className="py-4"
          />
        ) : (
          <ul className="divide-y divide-gray-100">
            {terbaru.map((nilai) => (
              <li
                key={`${nilai.slug}-${nilai.tipe}-${nilai.judul}`}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-surface-text">{nilai.judul}</p>
                  <p className="text-xs text-gray-500">
                    {nilai.praktikum} · {formatTanggal(nilai.tanggal)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {nilai.status_kelulusan && <KelulusanBadge status={nilai.status_kelulusan} />}
                  <span className="text-sm font-bold text-surface-text">
                    {formatNilai(nilai.nilai)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
