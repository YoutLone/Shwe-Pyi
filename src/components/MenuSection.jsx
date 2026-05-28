import { menuItems } from '../data/siteContent'

export default function MenuSection() {
  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-maroon-700">
            မီနူး
          </p>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
            Myanmar-inspired dishes with premium presentation
          </h2>
        </div>
        <p className="max-w-xl text-base leading-7 text-ink/72">
          Traditional flavors, modern plating, and real food photography make
          the dishes instantly appetizing and easy to remember.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {menuItems.map((item, index) => (
          <article
            key={item.name}
            className="group overflow-hidden rounded-[1.8rem] border border-maroon-100 bg-white shadow-[0_18px_50px_rgba(122,47,29,0.08)] transition hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(217,178,74,0.16)]"
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.englishName}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,244,0.02),rgba(255,250,244,0.28))]" />
              <div className="absolute left-4 top-4 rounded-full border border-gold-200/30 bg-white/85 px-3 py-1 text-xs uppercase tracking-[0.25em] text-maroon-700 backdrop-blur">
                {item.tag}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-maroon-700/70">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm uppercase tracking-[0.24em] text-ink/50">
                    {item.englishName}
                  </p>
                </div>
                <span className="rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-sm font-bold text-maroon-700">
                  ${item.price}
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-ink/72">
                {item.description}
              </p>

              <div className="mt-6 h-px w-full bg-maroon-100" />
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.24em] text-ink/45">
                  freshly prepared
                </span>
                <span className="text-xs uppercase tracking-[0.24em] text-maroon-700">
                  နူးညံ့ပြီး အရသာရှိ
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
