import { MAPS_LINK, REVIEWS } from '../lib/data'
import Reveal from './Reveal'

function Stars() {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#e8a33d]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 2 3 6.6 7 .7-5.3 4.8 1.5 7L12 17.4 5.8 21l1.5-7L2 9.3l7-.7L12 2Z" />
        </svg>
      ))}
    </span>
  )
}

export default function Reviews() {
  return (
    <section className="bg-[#faf6f0] pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[#1c1408] sm:text-4xl">
            Отзывы клиентов
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="text-2xl font-bold text-[#1c1408]">4,4</span>
            <Stars />
            <span className="text-sm text-[#1c1408]/55">на Яндекс.Картах</span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.id} delay={i * 100}>
              <figure className="h-full rounded-2xl bg-white p-6 shadow-sm">
                <Stars />
                <blockquote className="mt-4 text-[#1c1408]/70">
                  «{review.text}»
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-[#1c1408]">
                  {review.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[#9c6a26] underline-offset-4 transition-colors hover:text-[#c98a3d] hover:underline"
          >
            Читать все отзывы на Яндекс.Картах
          </a>
        </Reveal>
      </div>
    </section>
  )
}
