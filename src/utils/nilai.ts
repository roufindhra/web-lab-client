import type { StatusKelulusan, SumberNilai } from '@/services/nilai'

export const STATUS_KELULUSAN_LABEL: Record<StatusKelulusan, string> = {
  lulus: 'Lulus',
  gagal: 'Gagal',
  belum: 'Belum dinilai',
}

export const STATUS_KELULUSAN_CLASS: Record<StatusKelulusan, string> = {
  lulus: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  gagal: 'bg-rose-100 text-rose-800 border-rose-300',
  belum: 'bg-gray-100 text-gray-600 border-gray-300',
}

export const SUMBER_LABEL: Record<SumberNilai, string> = {
  individu: 'Individu',
  kelompok: 'Kelompok',
  plug: 'Plug',
}

export const TIPE_UJIAN_LABEL: Record<string, string> = {
  uts: 'UTS',
  uas: 'UAS',
  kuis: 'Kuis',
  lain: 'Lainnya',
}

export function formatNilai(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '-'
  }

  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(value)
}

export function formatTanggal(value: string | null | undefined): string {
  if (!value) return '-'

  const [tahun, bulan, hari] = value.slice(0, 10).split('-').map(Number)
  if (!tahun || !bulan || !hari) return value

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(tahun, bulan - 1, hari))
}

export function formatRentangTanggal(mulai: string, selesai: string | null): string {
  if (!selesai || selesai === mulai) return formatTanggal(mulai)
  return `${formatTanggal(mulai)} – ${formatTanggal(selesai)}`
}
