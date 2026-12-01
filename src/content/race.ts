import type { ScopeIcon } from './services'

export const raceHero = {
  badge: 'Layanan unggulan',
  title: 'Race Management, dari izin jalan sampai hasil resmi.',
  lead: 'Fun run 5K sampai half marathon. Rute, perizinan, registrasi, race pack, water station, medis, dan timing dipegang satu tim dengan satu project manager.',
  image: '/images/services/race.webp',
  alt: 'Peserta di garis start pagi hari, gapura start dan jam timer',
  stats: [
    { value: '5K sampai 21K', label: 'Jarak lomba yang kami tangani' },
    { value: 'H-90', label: 'Persiapan ideal untuk half marathon' },
    { value: '1', label: 'Project manager dari brief sampai laporan' },
    { value: 'H+1', label: 'Hasil resmi dan sertifikat terbit' },
  ],
}

export interface RaceFormat {
  tag: string
  name: string
  text: string
  guests: string
  prep: string
  highlight?: string
}

export const raceFormats: RaceFormat[] = [
  { tag: '5K', name: 'Fun run', text: 'Untuk HUT perusahaan, CSR, atau acara keluarga. Rute pendek, bisa di kawasan tertutup.', guests: '500 sampai 3.000 peserta', prep: 'Persiapan 6 sampai 8 minggu' },
  { tag: '10K', name: 'Road race', text: 'Kategori umum dan master, rute di jalan kota dengan penutupan sebagian.', guests: '1.000 sampai 5.000 peserta', prep: 'Persiapan 8 sampai 10 minggu' },
  { tag: '21K', name: 'Half marathon', text: 'Rute terukur, pos medis rapat, cut-off time, dan hasil per kategori usia.', guests: '1.000 sampai 5.000 peserta', prep: 'Persiapan 12 minggu (H-90)', highlight: 'Paling lengkap' },
  { tag: 'Bebas', name: 'Lari tematik', text: 'Color run, night run, atau charity run dengan panggung hiburan di area finish.', guests: '300 sampai 3.000 peserta', prep: 'Persiapan 6 sampai 10 minggu' },
]

export interface RaceScope {
  icon: ScopeIcon
  title: string
  points: string[]
}

export const raceScopes: RaceScope[] = [
  { icon: 'route', title: 'Rute dan perizinan', points: ['Survei dua sampai tiga alternatif rute', 'Pengukuran jarak dengan alat terkalibrasi', 'Surat izin ke kepolisian, dishub, dan pemda'] },
  { icon: 'bib', title: 'Registrasi dan BIB', points: ['Halaman pendaftaran dan pembayaran online', 'Kuota per kategori dan kode kupon', 'BIB bernomor dengan timing chip'] },
  { icon: 'pack', title: 'Race pack', points: ['Produksi jersey, medali finisher, dan tas', 'Pengambilan dengan jadwal per kategori', 'Cek data peserta di meja pengambilan'] },
  { icon: 'water', title: 'Water station dan medis', points: ['Pos minum setiap 2,5 sampai 3 km', 'Ambulans, tim medis, dan pos medis di finish', 'Jalur evakuasi ke rumah sakit terdekat'] },
  { icon: 'shield', title: 'Marshal dan keamanan', points: ['Marshal di setiap persimpangan dan titik rawan', 'Koordinasi dengan polisi lalu lintas', 'Sweeper di belakang peserta terakhir'] },
  { icon: 'timer', title: 'Timing dan hasil live', points: ['Timing mat di start, checkpoint, dan finish', 'Hasil live yang bisa dicek peserta lewat HP', 'Sertifikat digital per peserta'] },
]

export interface Milestone {
  when: string
  title: string
  text: string
  highlight?: boolean
}

/** Draft timeline half marathon (disusun Claude, menunggu review Alan). */
export const raceTimeline: Milestone[] = [
  { when: 'H-90', title: 'Kickoff dan survei rute', text: 'Brief, target peserta, dan anggaran disepakati. Tim survei dua sampai tiga alternatif rute.' },
  { when: 'H-75', title: 'Perizinan dan pengukuran', text: 'Surat izin masuk ke kepolisian, dishub, dan pemda. Rute final diukur dengan alat terkalibrasi.' },
  { when: 'H-60', title: 'Registrasi dibuka', text: 'Halaman pendaftaran tayang. Desain jersey, medali, dan BIB disetujui.' },
  { when: 'H-30', title: 'Produksi dan rekrutmen', text: 'Race pack diproduksi. Marshal dan relawan direkrut, tim medis dan ambulans dikonfirmasi.' },
  { when: 'H-14', title: 'Registrasi ditutup', text: 'Data peserta dikunci, BIB dicetak. Rapat koordinasi dengan aparat dan warga sekitar rute.' },
  { when: 'H-7', title: 'Technical meeting dan gladi rute', text: 'Titik water station, pos medis, dan marshal ditetapkan. Gladi rute bersama kru inti.' },
  { when: 'H-2', title: 'Race pack collection dan loading', text: 'Peserta mengambil race pack. Gapura start dan finish, panggung, sound, dan timing mat dipasang.' },
  { when: 'Hari H', title: 'Lomba berjalan', text: 'Start bertahap per kategori, marshal di titik rawan, hasil live, dan upacara podium.', highlight: true },
  { when: 'H+1', title: 'Hasil resmi dan laporan', text: 'Hasil resmi dan sertifikat digital terbit. Rute dibersihkan, laporan dan dokumentasi diserahkan.' },
]

export const raceFaq = [
  { q: 'Berapa jumlah peserta minimal?', a: 'Tidak ada batas minimal. Untuk di bawah 300 peserta biasanya kami sarankan rute di kawasan tertutup supaya biaya izin dan marshal lebih ringan.' },
  { q: 'Apakah peserta diasuransikan?', a: 'Bisa. Asuransi kecelakaan peserta kami masukkan sebagai pos terpisah di penawaran.' },
  { q: 'Bisa memakai sistem registrasi milik kami sendiri?', a: 'Bisa. Kami cukup menerima data peserta untuk pencetakan BIB dan timing.' },
  { q: 'Bagaimana kalau hujan di hari H?', a: 'Rencana cuaca buruk disepakati di technical meeting: penundaan start, rute pendek cadangan, atau titik berteduh tambahan.' },
]
