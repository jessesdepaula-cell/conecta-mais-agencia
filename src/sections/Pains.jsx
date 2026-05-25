import { motion } from 'framer-motion'
import { AlertTriangle, TrendingDown, Wallet } from 'lucide-react'

const pains = [
  {
    icon: AlertTriangle,
    title: 'Instagram que não converte',
    text: 'Seu perfil até chama atenção, mas não gera conversas nem pedidos.',
  },
  {
    icon: TrendingDown,
    title: 'Vídeos sem estratégia',
    text: 'Conteúdo solto, sem narrativa, que morre nas primeiras visualizações.',
  },
  {
    icon: Wallet,
    title: 'Tráfego pago sem retorno',
    text: 'Verba indo embora todo mês sem previsibilidade nem clareza no ROI.',
  },
]

export default function Pains() {
  return (
    <section id="dores" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-4">
            <span className="h-px w-8 bg-brand" /> As dores que travam o crescimento
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Quando marketing e comercial{' '}
            <span className="text-gradient-violet">não conversam</span>, a marca perde tempo,
            verba e autoridade.
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {pains.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative glass rounded-3xl p-7 overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-brand/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 grid place-items-center rounded-2xl bg-gradient-to-br from-brand/20 to-violet/15 border border-white/10">
                      <Icon className="h-5 w-5 text-brand" />
                    </div>
                    <span className="font-display text-3xl font-bold text-white/10 group-hover:text-white/20 transition">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-white/65 leading-relaxed text-[15px]">{p.text}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
