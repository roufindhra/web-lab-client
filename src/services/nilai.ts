import { api, type ApiRequestOptions } from './api'

export type TipeNilai = 'pertemuan' | 'ujian'
export type StatusKelulusan = 'lulus' | 'gagal' | 'belum'
export type SumberNilai = 'individu' | 'kelompok' | 'plug'
export type TipeKomponen = 'angka' | 'pilihan' | 'teks' | 'checkbox' | 'timer' | 'rentang'

export interface NilaiPraktikum {
  id: number
  label: string
  slug: string
  semester: string
}

export interface NilaiTerbaru {
  tipe: TipeNilai
  judul: string
  tanggal: string | null
  nilai: number | null
  status_kelulusan?: StatusKelulusan | null
}

export interface NilaiPraktikumRingkas {
  praktikum: NilaiPraktikum
  plug: string
  kelompok: string | null
  nilai_terbaru: NilaiTerbaru[]
}

export interface NilaiParameter {
  nama: string
  bobot: number
  nilai: number | null
}

export interface NilaiPertemuan {
  id: number
  nomor: number
  materi: string
  tanggal_mulai: string
  tanggal_selesai: string | null
  tersedia: boolean
  tersedia_pada: string
  total: number | null
  parameter: NilaiParameter[]
}

export interface NilaiUjianKomponen {
  key: string
  label: string
  tipe: TipeKomponen
  bobot: number
  nilai: string | number | boolean | null
  nilai_tampilan: string
  sumber: SumberNilai
}

export interface NilaiUjian {
  id: number
  nama: string
  tipe: string
  tanggal: string | null
  status: string
  kkm: number | null
  nilai: number | null
  status_kelulusan: StatusKelulusan
  komponen: NilaiUjianKomponen[]
}

export interface NilaiDetail {
  praktikum: NilaiPraktikum
  plug: string
  kelompok: string | null
  pertemuan: NilaiPertemuan[]
  ujian: NilaiUjian[]
}

export const nilaiService = {
  async list(options?: ApiRequestOptions): Promise<NilaiPraktikumRingkas[]> {
    const response = await api<{ data: NilaiPraktikumRingkas[] }>('/api/client/nilai', options)
    return response.data ?? []
  },

  async detail(slug: string): Promise<NilaiDetail> {
    const response = await api<{ data: NilaiDetail }>(
      `/api/client/nilai/${encodeURIComponent(slug)}`,
    )
    return response.data
  },
}
