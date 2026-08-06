import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const testimonials = [
  {
    name: 'Aarav Mehta',
    trip: 'Goa Honeymoon',
    quote: 'The itinerary was spot on. Every hotel, every beach, every meal — perfectly planned.',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
  },
  {
    name: 'Priya Sharma',
    trip: 'Thailand Family Trip',
    quote: 'Unlocked the PDF in ₹10 and got the full plan instantly. So easy and worth it.',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
  },
  {
    name: 'Rohan & Sneha',
    trip: 'Bali Getaway',
    quote: 'From flights to local cabs, everything was taken care of. We just showed up and relaxed.',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
  },
]

const steps = [
  {
    n: '01',
    title: 'Free preview',
    desc: 'Full day-by-day itinerary and hotels, visible before you pay a rupee.',
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Unlock in ₹10',
    desc: 'One-time payment via Razorpay unlocks the complete detail PDF for download.',
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Transport enquiries',
    desc: 'Need a cab or pickup? Tell us and we\'ll get back to you quickly.',
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
]

const Stars = () => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

const initialsOf = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .filter((c) => /[A-Za-z]/.test(c))
    .join('')
    .slice(0, 2)

export default function Home() {
  return (
    <div>
      <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-slate-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80"
          alt="Tropical beach"
          className="absolute inset-0 -z-20 h-full w-full animate-zoom-slow object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/75 via-slate-950/40 to-slate-950/90" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(20,184,166,0.35),transparent_55%)]" />

        <div className="pointer-events-none absolute -left-24 top-16 -z-10 h-72 w-72 animate-float rounded-full bg-brand-light/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-20 -z-10 h-80 w-80 animate-float rounded-full bg-amber-400/15 blur-3xl [animation-delay:2.5s]" />

        <div className="pointer-events-none absolute right-[7%] top-24 hidden w-56 animate-float rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md lg:block [animation-delay:1.4s]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/90 text-lg text-white">★</span>
            <div>
              <p className="text-sm font-extrabold">4.9 / 5</p>
              <p className="text-xs text-slate-200">12,000+ traveller reviews</p>
            </div>
          </div>
        </div>
{/* 
        <div className="pointer-events-none absolute bottom-32 left-[5%] hidden animate-float rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 shadow-2xl backdrop-blur-md lg:block [animation-delay:2.2s]">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <p className="text-xs font-semibold text-slate-100">214 travellers exploring right now</p>
          </div>
        </div> */}

        <div className="mx-auto w-full max-w-6xl px-4 py-28 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex animate-fade-in-up items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-teal-100 backdrop-blur">
              ✈ Plan with a real travel expert
            </span>
            <h1 className="mt-6 animate-fade-in-up font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl" style={{ animationDelay: '120ms' }}>
              Explore the world,{' '}
              <span className="bg-gradient-to-r from-teal-300 via-white to-teal-200 bg-clip-text text-transparent">
                priced from the very first step.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl animate-fade-in-up text-lg text-slate-200" style={{ animationDelay: '240ms' }}>
              Pick a destination, preview the itinerary and hotels for free, then unlock the full
              detailed PDF for just ₹10. No subscription, no surprises.
            </p>
            <div className="mt-9 flex animate-fade-in-up flex-wrap items-center gap-4" style={{ animationDelay: '360ms' }}>
              <Link
                to="/domestic"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-brand-dark shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:bg-teal-50"
              >
                Explore India <span aria-hidden>→</span>
              </Link>
              <Link
                to="/international"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                Go International <span aria-hidden>→</span>
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg animate-fade-in-up grid-cols-3 gap-6 border-t border-white/15 pt-8" style={{ animationDelay: '480ms' }}>
              <div>
                <dd className="font-display text-2xl font-extrabold sm:text-3xl">12k+</dd>
                <dt className="mt-1 text-xs uppercase tracking-wider text-slate-300">Happy travellers</dt>
              </div>
              <div>
                <dd className="font-display text-2xl font-extrabold sm:text-3xl">15+</dd>
                <dt className="mt-1 text-xs uppercase tracking-wider text-slate-300">Countries</dt>
              </div>
              <div>
                <dd className="font-display text-2xl font-extrabold sm:text-3xl">4.9★</dd>
                <dt className="mt-1 text-xs uppercase tracking-wider text-slate-300">Traveller rating</dt>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <Link
              to="/domestic"
              className="group relative block h-[420px] overflow-hidden rounded-[2rem] shadow-xl shadow-slate-900/10"
            >
              <img
                src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80"
                alt="Taj Mahal, India"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/25 to-slate-950/10" />
              <div className="relative flex h-full flex-col justify-end p-8">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
                  🏔 Go Domestic
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Beaches, mountains & heritage anywhere in India.
                </h2>
                <p className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-brand-dark">₹500 consultation</span>
                  <span className="text-sm font-semibold text-teal-200 transition duration-300 group-hover:translate-x-1">
                    Browse domestic packages →
                  </span>
                </p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <Link
              to="/international"
              className="group relative block h-[420px] overflow-hidden rounded-[2rem] shadow-xl shadow-slate-900/10"
            >
              <img
                src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80"
                alt="Bali rice terraces"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/25 to-slate-950/10" />
              <div className="relative flex h-full flex-col justify-end p-8">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
                  🌍 Go International
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Handpicked getaways across Thailand, Dubai, Bali and more.
                </h2>
                <p className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-teal-800">₹1000 consultation</span>
                  <span className="text-sm font-semibold text-teal-200 transition duration-300 group-hover:translate-x-1">
                    Browse international packages →
                  </span>
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">Simple & transparent</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Plan your trip in three easy steps
            </h2>
          </Reveal>

          <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent md:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 140}>
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-teal-800 text-white shadow-lg shadow-brand/30">
                  {s.icon}
                </div>
                <p className="mt-5 font-display text-xs font-bold uppercase tracking-widest text-brand">{s.n}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Happy travellers</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">What our travellers say</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Watch real stories from people who planned their trips with us.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-slate-200/60 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-300/60">
                <div className="relative overflow-hidden">
                  <video
                    className="aspect-video w-full bg-slate-900 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    src={t.video}
                    poster={t.poster}
                    controls
                    preload="metadata"
                    playsInline
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/50 to-transparent" />
                </div>
                <figcaption className="p-6">
                  <Stars />
                  <blockquote className="mt-3 text-slate-700">"{t.quote}"</blockquote>
                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-teal-800 font-display text-sm font-bold text-white">
                      {initialsOf(t.name)}
                    </span>
                    <div>
                      <p className="font-display font-bold text-slate-900">{t.name}</p>
                      <p className="text-sm text-brand">{t.trip}</p>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-brand-dark to-teal-900 px-6 py-16 text-center text-white shadow-2xl shadow-brand/30 sm:px-16">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-light/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-amber-300/15 blur-3xl" />
            <div className="relative">
              <span className="text-4xl">🧭</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Ready to plan your escape?</h2>
              <p className="mx-auto mt-3 max-w-xl text-teal-100">
                Tell us where you're headed and we'll craft a free preview itinerary — unlock the full plan for just ₹10.
              </p>
              <Link
                to="/transport-enquiry"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-brand-dark shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-teal-50"
              >
                Request a callback →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
