import { experiences, heroPhotos } from '../data/siteContent'
import BrandMark from './BrandMark'
import PatternRibbon from './PatternRibbon'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(217,178,74,0.14),transparent_0_25%),linear-gradient(180deg,#fffaf4_0%,#f9efe2_52%,#f6e9d8_100%)]">
      <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,241,184,0.24),transparent_0_18%),radial-gradient(circle_at_80%_12%,rgba(122,47,29,0.06),transparent_0_16%),radial-gradient(circle_at_70%_78%,rgba(202,162,74,0.12),transparent_0_24%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-10 lg:pb-24 lg:pt-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-gold-200/35 bg-white px-4 py-2 text-xs uppercase tracking-[0.35em] text-maroon-700 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-maroon-500" />
            Myanmar night dining experience
          </div>

          <h2 className="mt-7 font-serif text-5xl leading-none text-ink sm:text-6xl lg:text-[5.3rem]">
            မြန်မာ့အရသာ
            <span className="block text-maroon-700">Luxurious day mood.</span>
            <span className="block">Noodles that feel unforgettable.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-ink/82 sm:text-lg">
            A darker, more luxurious Shwe Pyi website inspired by Myanmar
            heritage, traditional motifs, and warm restaurant-night energy. The
            design is made to grab attention immediately and feel premium.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-maroon-700 px-6 py-3 text-sm font-bold text-parchment transition hover:-translate-y-0.5 hover:bg-maroon-800"
            >
              မီနူးကိုကြည့်ရန်
            </a>
            <a
              href="#story"
              className="inline-flex items-center justify-center rounded-full border border-maroon-200 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-maroon-50"
            >
              ကျွန်ုပ်တို့၏ဇာတ်လမ်း
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {experiences.map((item) => (
              <div
                key={item.title}
                  className="rounded-[1.4rem] border border-maroon-100 bg-white p-5 shadow-[0_18px_50px_rgba(122,47,29,0.08)]"
                >
                <h3 className="text-sm font-bold text-maroon-700">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/78">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-8 h-28 w-28 rounded-full border border-gold-200/35 bg-gold-100/50 blur-xl" />
          <div className="absolute -right-2 bottom-12 h-36 w-36 rounded-full border border-maroon-200/30 bg-maroon-100/50 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-maroon-100 bg-white p-4 shadow-[0_24px_80px_rgba(122,47,29,0.1)]">
            <div className="rounded-[1.6rem] border border-gold-200/20 bg-[linear-gradient(180deg,#fffdf8,#f8efe4)] p-5 text-ink">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-maroon-700/78">
                    Featured identity
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
                    Golden Pagoda Night
                  </h3>
                </div>
                <span className="rounded-full border border-gold-200/30 bg-gold-50 px-3 py-1 text-xs uppercase tracking-[0.25em] text-maroon-700">
                  traditional motif
                </span>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                <div className="overflow-hidden rounded-[1.5rem] border border-gold-200/20 bg-maroon-50 p-4">
                  <div className="aspect-square rounded-[1.2rem] border border-gold-200/20 bg-[radial-gradient(circle_at_50%_35%,rgba(255,233,170,0.35),transparent_0_18%),linear-gradient(180deg,#fffef9,#f3e2c5)] p-4">
                    <BrandMark />
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-gold-200/15 bg-[#fff7eb] p-5 text-ink">
                  <PatternRibbon />
                  <p className="mt-4 text-xs uppercase tracking-[0.3em] text-maroon-700">
                    စားဖိုမှူး၏အကြံပြုချက်
                  </p>
                  <h4 className="mt-2 font-serif text-3xl text-ink">
                    Shan Noodle Signature Bowl
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-ink/80">
                    Bright herbs, handmade noodles, savory broth, and warm
                    golden plating inspired by Myanmar dining culture.
                  </p>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-maroon-700/80">
                        စတင်ဈေး
                      </p>
                      <p className="font-serif text-4xl text-maroon-900">$8.50</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="h-12 w-12 rounded-full bg-maroon-700/12" />
                      <div className="h-3 w-28 rounded-full bg-maroon-700/16" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {heroPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-[1.6rem] border border-maroon-100 bg-white shadow-[0_18px_50px_rgba(122,47,29,0.08)]"
                >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-56 w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
