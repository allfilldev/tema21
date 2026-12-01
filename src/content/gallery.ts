export interface GalleryPhoto {
  src: string
  alt: string
  label: string
  /** Lebar tile di desktop (tinggi tetap 220 px), mengikuti rasio foto. */
  width: 330 | 220 | 391
}

export const galleryIntro = {
  label: 'Galeri',
  title: 'Momen dari acara-acara kami.',
  instagramLabel: 'Lihat lebih banyak di Instagram →',
}

const g = (n: number) => `/images/gallery/gal-${String(n).padStart(2, '0')}.webp`

export const galleryRows: GalleryPhoto[][] = [
  [
    { src: g(1), width: 330, label: 'Seminar nasional · Jakarta', alt: 'Peserta seminar di ruang konvensi' },
    { src: g(2), width: 220, label: 'Gala dinner · Semarang', alt: 'Meja gala dengan dekorasi bunga' },
    { src: g(3), width: 391, label: 'Fun run · Magelang', alt: 'Pelari melewati pita finish pagi hari' },
    { src: g(4), width: 330, label: 'Pameran · Yogyakarta', alt: 'Pengunjung di lorong booth pameran' },
    { src: g(5), width: 220, label: 'Konser · Semarang', alt: 'Penyanyi di panggung dengan lampu sorot' },
    { src: g(6), width: 330, label: 'Ground breaking · Solo', alt: 'Tamu memegang sekop di prosesi peletakan batu pertama' },
    { src: g(7), width: 391, label: 'Family gathering · Bali', alt: 'Karyawan bermain games tim di pantai' },
  ],
  [
    { src: g(8), width: 391, label: 'Rapat kerja · Surabaya', alt: 'Meja rapat U-shape dengan layar presentasi' },
    { src: g(9), width: 220, label: 'Photobooth · Semarang', alt: 'Tamu berpose di photobooth' },
    { src: g(10), width: 330, label: 'Peluncuran produk · Jakarta', alt: 'Unveiling produk di panggung dengan konfeti' },
    { src: g(11), width: 220, label: 'Race pack · Magelang', alt: 'Antrean pengambilan race pack' },
    { src: g(12), width: 330, label: 'Konferensi hybrid · Semarang', alt: 'Kamera streaming dan operator di belakang audiens' },
    { src: g(13), width: 391, label: 'HUT perusahaan · Kudus', alt: 'Karyawan bersorak di aula dengan panggung dekorasi' },
    { src: g(14), width: 330, label: 'Malam penghargaan · Semarang', alt: 'Pemenang menerima piala di panggung' },
  ],
]
