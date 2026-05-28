import BrandMark from './BrandMark'

export default function Header() {
  return (
    <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-full border border-gold-200/55 bg-white p-2 shadow-[0_10px_30px_rgba(122,47,29,0.12)]">
          <BrandMark />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.42em] text-maroon-700/90">
            မြန်မာ့အမွေအနှစ် အစားအစာ
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-ink">
            Shwe Pyi Noodle Restaurant
          </h1>
        </div>
      </div>

      <nav className="hidden gap-8 text-sm text-ink/78 md:flex">
        <a href="#menu" className="transition hover:text-maroon-700">
          မီနူး
        </a>
        <a href="#story" className="transition hover:text-maroon-700">
          ဇာတ်လမ်း
        </a>
        <a href="#visit" className="transition hover:text-maroon-700">
          လာရောက်ရန်
        </a>
      </nav>

      <a
        href="#visit"
        className="rounded-full border border-maroon-200 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-maroon-50"
      >
        စားပွဲယူရန်
      </a>
    </header>
  )
}
