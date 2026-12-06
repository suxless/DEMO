import { ADVANTAGES } from '../lib/data'
import Reveal from './Reveal'

const ICONS = [
  'M12 3 3 8l9 5 9-5-9-5Zm-6 8.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5',
  'M12 21s-7-4.6-7-11a7 7 0 0 1 14 0c0 6.4-7 11-7 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  'M20 7 9 18l-5-5',
  'M3 12h4l2 7 4-14 2 7h6',
  'M19 5 5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm11 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  'M2 8.5 12 3l10 5.5L12 19 2 8.5Zm10 10.5V9m0 0L5.5 5.5M12 9l6.5-3.5',
]

export default function Advantages() {
  return (
    <section id="advantages" className="bg-[#1c1408] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Почему выбирают «Авр»
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Работаем напрямую с производством — поэтому держим честные цены и
            отвечаем за качество.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-[#c98a3d]/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c98a3d]/15">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#e8b878"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={ICONS[i]} />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-white/60">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
