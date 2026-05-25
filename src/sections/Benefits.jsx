import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles, Workflow, BarChart3, Eye, Zap } from 'lucide-react'

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Marca com identidade forte',
    text: 'Presença profissional, consistência visual e narrativa que diferencia.',
    span: 'md:col-span-2 md:row-span-2',
    accent: 'from-brand/25 via-brand/5',
    big: true,
  },
  {
    icon: Eye,
    title: 'Conteúdo que reduz objeção',
    text: 'Explica valor antes do contato.',
  },
  {
    icon: Workflow,
    title: 'Campanhas integradas',
    text: 'Criativo, oferta e distribuição em sincronia.',
  },
  {
    icon: BarChart3,
    title: 'Clareza no retorno',
    text: 'Métricas que importam, relatórios diretos.',
  },
  {
    icon: Zap,
    title: 'Mais constância',
    text: 'Operação que não para, mês após mês.',
  },
  {
    icon: Sparkles,
    title: 'Mais oportunidades',
    text: 'Lead qualificado, conversa relevante.',
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-4">
            <span className="h-px w-8 bg-brand" /> Benefícios <span className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Marketing mais alinhado, profissional e preparado para{' '}
            <span className="text-gradient">vender</span>.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(160px,auto)] gap-4">
          {benefits.map((b, i) => {
            const Icon = b.icon
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className={`group relative glass rounded-3xl p-5 sm:p-6 overflow-hidden ${b.span || ''}`}
              >
                {b.accent && (
                  <div className={`absolute -top-16 -left-16 h-48 w-48 rounded-full bg-gradient-to-br ${b.accent} to-transparent blur-3xl`} />
                )}
                <div className="relative h-full flex flex-col">
                  <div className="h-11 w-11 grid place-items-center rounded-xl bg-white/5 border border-white/10 mb-4">
                    <Icon className={`${b.big ? 'h-5 w-5' : 'h-5 w-5'} text-brand`} />
                  </div>
                  <h3 className={`font-display font-semibold ${b.big ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'} leading-tight mb-2`}>
                    {b.title}
                  </h3>
                  <p className={`${b.big ? 'text-base text-white/70' : 'text-sm text-white/60'} leading-relaxed`}>
                    {b.text}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
