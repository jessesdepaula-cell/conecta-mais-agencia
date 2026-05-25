import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Search, Layers, Rocket } from 'lucide-react'

const steps = [
  {
    icon: Search,
    label: 'Diagnóstico',
    title: 'Entendemos sua operação',
    text: 'Mergulhamos na marca, no funil comercial e nas oportunidades reais de crescimento antes de qualquer entrega.',
  },
  {
    icon: Layers,
    label: 'Estratégia',
    title: 'Conteúdo + Vídeo + Mídia',
    text: 'Montamos um plano onde social, criativo e tráfego trabalham juntos pra um mesmo objetivo — não em silos.',
  },
  {
    icon: Rocket,
    label: 'Execução',
    title: 'Escala orientada por dados',
    text: 'Rodamos, acompanhamos, ajustamos e escalamos. Com transparência total nos números e nas decisões.',
  },
]

export default function Method() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineH = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%'])

  return (
    <section id="metodo" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-4">
            <span className="h-px w-8 bg-brand" /> Método
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Da estratégia à execução, tudo conversa pra sua marca{' '}
            <span className="text-gradient">ganhar tração.</span>
          </h2>
        </motion.div>

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-7 sm:left-1/2 top-0 bottom-0 w-px bg-white/8 -translate-x-px sm:-translate-x-1/2" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-7 sm:left-1/2 top-0 w-px bg-gradient-to-b from-brand via-brand to-transparent -translate-x-px sm:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-20">
            {steps.map((s, i) => {
              const Icon = s.icon
              const isRight = i % 2 === 1
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative grid sm:grid-cols-2 gap-6 sm:gap-12 items-center ${
                    isRight ? 'sm:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className={isRight ? 'sm:text-right sm:pl-12' : 'sm:pr-12'}>
                    <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand mb-3 ${isRight ? 'sm:flex-row-reverse' : ''}`}>
                      <span className="font-display text-2xl text-white/20">0{i + 1}</span>
                      <span>{s.label}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{s.title}</h3>
                    <p className="text-white/65 leading-relaxed">{s.text}</p>
                  </div>

                  <div className={`hidden sm:block ${isRight ? 'sm:order-1' : ''}`}>
                    <motion.div
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="glass-strong rounded-3xl p-8 max-w-sm mx-auto"
                    >
                      <div className="h-16 w-16 grid place-items-center rounded-2xl bg-gradient-to-br from-brand/25 to-violet/15 border border-white/10 ring-glow mb-4">
                        <Icon className="h-7 w-7 text-brand-glow" />
                      </div>
                      <div className="text-xs uppercase tracking-wider text-white/40 mb-1">Etapa {i + 1}</div>
                      <div className="font-display text-xl font-semibold">{s.label}</div>
                    </motion.div>
                  </div>

                  <div className="absolute left-7 sm:left-1/2 top-6 -translate-x-1/2 z-10">
                    <div className="relative h-4 w-4 rounded-full bg-brand">
                      <div className="absolute inset-0 rounded-full bg-brand animate-ping opacity-40" />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
