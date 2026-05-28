export default function VisitSection() {
  return (
    <section id="visit" className="pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="overflow-hidden rounded-[2rem] border border-maroon-100 bg-white px-6 py-10 shadow-[0_18px_50px_rgba(122,47,29,0.08)] lg:px-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-maroon-700">
                လာရောက်ရန်
              </p>
              <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
                Bring the energy of Myanmar to every guest visit
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink/72">
                Add your real address, phone number, and opening hours here.
                This section keeps the same luxurious night style while making
                it easy for customers to act.
              </p>
            </div>

            <div className="grid gap-4 rounded-[1.6rem] bg-[#fff7eb] p-6 text-ink shadow-[0_18px_50px_rgba(122,47,29,0.08)]">
              <div className="flex items-center justify-between border-b border-maroon-100 pb-4">
                <span className="text-sm text-ink/60">Phone</span>
                <span className="font-semibold text-ink">+95 9 123 456 789</span>
              </div>
              <div className="flex items-center justify-between border-b border-maroon-100 pb-4">
                <span className="text-sm text-ink/60">Location</span>
                <span className="font-semibold text-ink">Shwe Pyi, Myanmar</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink/60">Hours</span>
                <span className="font-semibold text-ink">10:00 AM - 9:30 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
