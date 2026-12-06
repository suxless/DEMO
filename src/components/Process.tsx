import { PROCESS_STEPS } from '../lib/data'
import Reveal from './Reveal'

export default function Process() {
  return (
    <section id="process" className="bg-[#faf6f0] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[#1c1408] sm:text-4xl">
            Как мы работаем
          </h2>
          <p className="mt-4 text-lg text-[#1c1408]/60">
            От первого звонка до готовой мебели — пять простых шагов.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.step} delay={i * 80}>
              <li className="relative h-full rounded-2xl bg-white p-6 shadow-sm">
                <span className="text-3xl font-bold text-[#c98a3d]/30">
                  {step.step}
                </span>
                <h3 className="mt-3 font-semibold text-[#1c1408]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#1c1408]/60">{step.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
