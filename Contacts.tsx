import { useState, type FormEvent } from 'react'
import { ADDRESS, MAP_ORG_ID, MAPS_LINK, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_LINK } from '../lib/data'
import Reveal from './Reveal'

export default function Contacts() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Здравствуйте! Заявка с сайта.\nИмя: ${name}\nТелефон: ${phone}${
        message ? `\nСообщение: ${message}` : ''
      }`,
    )
    window.open(`${WHATSAPP_LINK}?text=${text}`, '_blank', 'noopener')
  }

  const inputClass =
    'w-full rounded-xl border border-[#1c1408]/15 bg-white px-4 py-3 text-[#1c1408] placeholder-[#1c1408]/40 outline-none transition-colors focus:border-[#c98a3d] focus:ring-2 focus:ring-[#c98a3d]/25'

  return (
    <section id="contacts" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[#1c1408] sm:text-4xl">
            Оставьте заявку на бесплатный замер
          </h2>
          <p className="mt-4 text-lg text-[#1c1408]/60">
            Позвоните, напишите или заполните форму — обсудим вашу задачу и
            рассчитаем стоимость.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <form onSubmit={handleSubmit} className="rounded-2xl bg-[#faf6f0] p-6 sm:p-8">
              <div className="space-y-4">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя"
                  className={inputClass}
                />
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Телефон"
                  className={inputClass}
                />
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Какая мебель вам нужна? (например, кухня 3×2 м)"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#c98a3d] px-8 py-4 text-base font-semibold text-[#1c1408] transition-all hover:-translate-y-0.5 hover:bg-[#e8b878]"
              >
                Отправить заявку
              </button>
              <p className="mt-3 text-center text-xs text-[#1c1408]/45">
                Заявка откроется в WhatsApp — просто нажмите «Отправить».
              </p>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={PHONE_LINK}
                  className="rounded-2xl bg-[#faf6f0] p-5 transition-colors hover:bg-[#f3ebdf]"
                >
                  <div className="text-xs font-medium uppercase tracking-wide text-[#1c1408]/45">
                    Телефон
                  </div>
                  <div className="mt-1 font-semibold text-[#1c1408]">
                    {PHONE_DISPLAY}
                  </div>
                </a>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-[#faf6f0] p-5 transition-colors hover:bg-[#f3ebdf]"
                >
                  <div className="text-xs font-medium uppercase tracking-wide text-[#1c1408]/45">
                    Адрес
                  </div>
                  <div className="mt-1 font-semibold text-[#1c1408]">{ADDRESS}</div>
                </a>
              </div>
              <div className="min-h-[320px] flex-1 overflow-hidden rounded-2xl bg-[#f3ebdf]">
                <iframe
                  title="Авр на карте"
                  src={`https://yandex.ru/map-widget/v1/?orgId=${MAP_ORG_ID}`}
                  className="h-full min-h-[320px] w-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
