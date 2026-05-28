import { reviews } from '../data/siteContent'

export default function ReviewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="rounded-[2rem] bg-[linear-gradient(135deg,#fffdf9_0%,#fff2db_50%,#f6e0b4_100%)] p-6 text-ink shadow-[0_24px_80px_rgba(122,47,29,0.08)] lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-maroon-700">
              ဧည့်သည်များ၏ခံစားချက်
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Attractive before they even taste the food
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-ink/72">
              When customers land on the page, they should immediately feel the
              Myanmar culture, the night atmosphere, and the confidence of a
              restaurant worth visiting.
            </p>
          </div>

          <div className="grid gap-4">
            {reviews.map((review) => (
              <figure
                key={review.name}
                className="rounded-[1.5rem] border border-maroon-100 bg-white p-5 shadow-sm"
              >
                <blockquote className="text-base leading-8 text-ink/80">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold text-maroon-700">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
