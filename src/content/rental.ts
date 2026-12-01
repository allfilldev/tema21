export interface RentalTile {
  kind: 'photo' | 'note'
  label: string
  caption?: string
  image?: string
  alt?: string
  /** Class grid untuk bento 4 × 3 di desktop dan 2 kolom di mobile. */
  span: string
  size: 'lg' | 'md'
  sizes?: string
}

export const rentalIntro = {
  label: 'Rental alat',
  title: 'Sewa alat, dengan atau tanpa kru.',
  cta: 'Cek ketersediaan',
  message: 'Halo Sorai, saya mau cek ketersediaan alat untuk acara pada tanggal ...',
}

export const rental: RentalTile[] = [
  {
    kind: 'photo',
    label: 'LED wall',
    caption: 'Indoor dan outdoor, ukuran menyesuaikan panggung.',
    image: '/images/rental/rental-led.webp',
    alt: 'LED wall besar menyala di panggung ballroom',
    span: 'col-span-2 row-span-2',
    size: 'lg',
    sizes: '(min-width: 1024px) 600px, 100vw',
  },
  {
    kind: 'photo',
    label: 'Sound system',
    caption: 'Line array untuk lapangan, speaker portabel untuk ruang rapat.',
    image: '/images/rental/rental-sound.webp',
    alt: 'Speaker line array di sisi panggung konser',
    span: 'col-span-1 row-span-2',
    size: 'md',
    sizes: '(min-width: 1024px) 300px, 50vw',
  },
  {
    kind: 'note',
    label: 'Alat dan kru dalam satu paket',
    caption: 'Operator ikut dari loading sampai bongkar. Sewa lepas juga bisa.',
    span: 'col-span-1 row-span-1',
    size: 'md',
  },
  {
    kind: 'photo',
    label: 'Lighting',
    image: '/images/rental/rental-light.webp',
    alt: 'Lampu moving head menyorot panggung',
    span: 'col-span-1 row-span-1',
    size: 'md',
    sizes: '(min-width: 1024px) 300px, 50vw',
  },
  {
    kind: 'photo',
    label: 'Panggung & rigging',
    image: '/images/rental/rental-stage.webp',
    alt: 'Kru merakit rangka truss panggung',
    span: 'col-span-1 row-span-1',
    size: 'md',
    sizes: '(min-width: 1024px) 300px, 50vw',
  },
  {
    kind: 'photo',
    label: 'Tenda & kursi',
    caption: 'Sarnafil, dome, dan kursi untuk ratusan tamu.',
    image: '/images/rental/rental-tent.webp',
    alt: 'Deretan tenda sarnafil putih dan kursi di halaman',
    span: 'col-span-2 row-span-1',
    size: 'md',
    sizes: '(min-width: 1024px) 600px, 100vw',
  },
  {
    kind: 'photo',
    label: 'Photobooth',
    image: '/images/rental/rental-booth.webp',
    alt: 'Sudut photobooth dengan backdrop polos dan lampu ring',
    span: 'col-span-1 row-span-1',
    size: 'md',
    sizes: '(min-width: 1024px) 300px, 50vw',
  },
]
