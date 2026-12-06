import { PRODUCTS } from '../lib/data'
import Reveal from './Reveal'

export default function Catalog() {
  return (
    <section id="catalog" className="bg-[#faf6f0] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[#1c1408] sm:text-4xl">
            Что мы изготавливаем
          </h2>
          <p className="mt-4 text-lg text-[#1c1408]/60">
            Корпусная мебель любой сложности — от простой тумбы до полной
            обстановки квартиры.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {PRODUCTS.map((product, i) => (
            <Reveal key={product.id} delay={(i % 2) * 120}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-[#1c1408]">
                      {product.title}
                    </h3>
                    <span className="whitespace-nowrap rounded-full bg-[#c98a3d]/15 px-3 py-1 text-sm font-semibold text-[#9c6a26]">
                      {product.price}
                    </span>
                  </div>
                  <p className="mt-3 text-[#1c1408]/65">{product.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-[#1c1408]/55">
          Также делаем: комоды, тумбы, мебель для детской и гостиной, фасады и
          мебельные щиты — всё по индивидуальным размерам.
        </Reveal>
      </div>
    </section>
  )
}
