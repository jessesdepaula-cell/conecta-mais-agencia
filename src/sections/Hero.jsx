import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Sparkles, Play } from 'lucide-react'
import Scene3D from '../components/Scene3D'

const metrics = [
  { value: '3', label: 'frentes integradas', sub: 'social, vídeo e tráfego' },
  { value: '100%', label: 'foco em conversão', sub: 'posicionamento + vendas' },
  { value: '1', label: 'parceiro único', sub: 'pra organizar o marketing' },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-screen pt-32 pb-16 sm:pb-24 mesh-bg overflow-hidden grain"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[80vw] max-w-[1100px] aspect-square rounded-full bg-brand/10 blur-[120px] pointer-events-none" />

      <motion.div style={{ y, opacity }} className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs sm:text-sm text-brand-glow"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Agência de marketing para marcas que querem crescer
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
            >
              Posts bonitos não pagam o boleto.
              <span className="block mt-3 text-gradient">
                Estratégia que gera contato e venda, sim.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 max-w-xl text-base sm:text-lg text-white/70 leading-relaxed"
            >
              A <span className="text-white font-medium">Conecta+</span> une social media, videomaker e
              tráfego em uma operação só — construindo posicionamento, atraindo a audiência certa
              e transformando interesse em oportunidade comercial.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#contato" className="btn-primary group">
                Quero falar com a equipe
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#servicos" className="btn-ghost group">
                <Play className="h-4 w-4 text-brand" />
                Ver como funciona
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg"
            >
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-3 sm:p-4"
                >
                  <div className="text-2xl sm:text-3xl font-display font-bold text-gradient">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[11px] sm:text-xs font-medium text-white/85 leading-tight">
                    {m.label}
                  </div>
                  <div className="mt-0.5 text-[10px] sm:text-[11px] text-white/45 leading-tight">
                    {m.sub}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[420px] sm:h-[520px] lg:h-[600px]"
          >
            <Scene3D className="absolute inset-0" />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 right-2 sm:right-6 glass-strong rounded-2xl p-4 max-w-[220px] z-10"
            >
              <div className="text-xs text-brand uppercase tracking-wider font-semibold mb-1">
                Posicionamento
              </div>
              <p className="text-sm text-white/85 leading-snug">
                Narrativa, identidade e constância pra marca parar de parecer amadora.
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="absolute bottom-6 left-2 sm:left-6 glass-strong rounded-2xl p-4 max-w-[220px] z-10"
            >
              <div className="text-xs text-violet uppercase tracking-wider font-semibold mb-1">
                Performance
              </div>
              <p className="text-sm text-white/85 leading-snug">
                Criativos, vídeos e campanhas integrados pra gerar conversas qualificadas.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs"
      >
        <span>scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-6 w-px bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
