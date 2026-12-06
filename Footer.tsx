import { ADDRESS, MAPS_LINK, PHONE_DISPLAY, PHONE_LINK } from '../lib/data'

export default function Footer() {
  return (
    <footer className="bg-[#1c1408] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c98a3d] text-lg font-bold text-[#1c1408]">
            А
          </span>
          <span className="text-xl font-bold tracking-wide">Авр</span>
          <span className="text-xs text-white/50">мебель на заказ, Кумертау</span>
        </div>

        <div className="flex flex-col gap-1 text-sm text-white/60">
          <a href={PHONE_LINK} className="transition-colors hover:text-[#e8b878]">
            {PHONE_DISPLAY}
          </a>
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#e8b878]"
          >
            {ADDRESS}
          </a>
        </div>

        <a
          href="#top"
          className="text-sm text-white/50 transition-colors hover:text-[#e8b878]"
        >
          Наверх ↑
        </a>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-xs text-white/35 sm:px-6">
        © {new Date().getFullYear()} Мебельная фабрика «Авр». Работаем по
        предварительной записи.
      </div>
    </footer>
  )
}
