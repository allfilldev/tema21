import { Button } from '@/components/Button'

export default function NotFound() {
  return (
    <>
      <div aria-hidden="true" className="h-[var(--header-h)] bg-hero" />
      <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
        <span className="text-sm font-semibold text-muted">404</span>
        <h1 className="m-0 text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] md:text-[56px]">Halaman tidak ditemukan.</h1>
        <p className="m-0 max-w-[480px] text-base leading-[1.6] text-muted">
          Alamat yang Anda buka tidak ada atau sudah dipindah. Kembali ke beranda untuk melihat layanan kami.
        </p>
        <Button href="/" arrow>
          Kembali ke beranda
        </Button>
      </section>
    </>
  )
}
