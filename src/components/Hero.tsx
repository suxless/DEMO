import { IMAGES, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_LINK } from '../lib/data'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] overflow-hidden">
      <img
        src={IMAGES.hero}
        alt="Производство мебели"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1c1408]/95 via-[#1c1408]/75 to-[#1c1408]/40" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6">
        <Reveal>
          <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#c98a3d]/40 bg-[#c98a3d]/10 px-4 py-1.5 text-sm font-medium text-[#e8b878]">
            Мебельная фабрика в Кумертау
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Мебель на заказ
            <span className="block text-[#e8b878]">по вашим размерам</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Кухни, шкафы-купе, гардеробные и спальни от производителя.
            Бесплатный замер, качественные материалы ЛДСП Lamarty и фурнитура
            Boyard, гарантия на каждое изделие.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contacts"
              className="rounded-full bg-[#c98a3d] px-8 py-4 text-base font-semibold text-[#1c1408] shadow-lg shadow-[#c98a3d]/25 transition-all hover:-translate-y-0.5 hover:bg-[#e8b878]"
            >
              Бесплатный замер
            </a>
            <a
              href={PHONE_LINK}
              className="rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-[#e8b878] hover:text-[#e8b878]"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-white/60 underline-offset-4 transition-colors hover:text-[#e8b878] hover:underline"
            >
              Написать в WhatsApp
            </a>
          </div>
        </Reveal>
        <Reveal delay={400}>
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {[
              { value: '10+', label: 'моделей мебели' },
              { value: '4,4', label: 'рейтинг на Яндекс.Картах' },
              { value: '0 ₽', label: 'выезд замерщика' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#e8b878] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-white/60 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
