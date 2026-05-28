import { storyPoints } from '../data/siteContent'

export default function StorySection() {
  return (
    <section id="story" className="bg-[#fbf5ee] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:px-10 lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-maroon-700">
            ဇာတ်လမ်း
          </p>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
            Designed to feel like Myanmar at a glance
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-ink/72">
            Deep maroon, gold trim, carved-style shapes, and a pagoda-inspired
            mark give the page a clear cultural identity while keeping the
            experience elegant and modern.
          </p>

          <div className="mt-8 grid gap-4">
            {storyPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-4 rounded-[1.3rem] border border-maroon-100 bg-white px-5 py-4 shadow-sm"
              >
                <span className="h-3 w-3 rounded-full bg-maroon-700" />
                <p className="text-sm font-medium text-ink/80">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-[1.6rem] bg-white p-6 text-ink shadow-[0_18px_50px_rgba(122,47,29,0.08)]">
            <p className="text-sm uppercase tracking-[0.24em] text-maroon-700/70">
              Color
            </p>
            <p className="mt-12 font-serif text-4xl text-maroon-900">Lacquer</p>
            <p className="mt-4 text-sm leading-7 text-ink/80">
              Deep maroon tones with gold accents for a dramatic luxury mood.
            </p>
          </div>
          <div className="rounded-[1.6rem] bg-gold-50 p-6 text-ink shadow-[0_18px_50px_rgba(122,47,29,0.08)]">
            <p className="text-sm uppercase tracking-[0.24em] text-maroon-700">
              Mood
            </p>
            <p className="mt-12 font-serif text-4xl text-maroon-900">Warm</p>
            <p className="mt-4 text-sm leading-7 text-ink/80">
              A glowing tea-house feel that stays friendly and premium.
            </p>
          </div>
          <div className="rounded-[1.6rem] bg-[#fff7eb] p-6 text-ink shadow-[0_18px_50px_rgba(122,47,29,0.08)]">
            <p className="text-sm uppercase tracking-[0.24em] text-maroon-700">
              Identity
            </p>
            <p className="mt-12 font-serif text-4xl text-maroon-900">Iconic</p>
            <p className="mt-4 text-sm leading-7 text-ink/80">
              Strong shape language that makes the restaurant memorable.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
