import { motion } from 'framer-motion'
import { Megaphone, Film, Target, ArrowUpRight } from 'lucide-react'

const services = [
  {
    id: '01',
    icon: Megaphone,
    title: 'Social Media com estratégia',
    text: 'Planejamento editorial, posicionamento, criação de conteúdo e calendário pra transformar presença digital em autoridade.',
    items: ['Editorial e calendário', 'Identidade visual', 'Roteiro e copy', 'Métricas mensais'],
    accent: 'from-brand/30 to-brand/0',
  },
  {
    id: '02',
    icon: Film,
    title: 'Videomaker para vender',
    text: 'Captação e edição com linguagem de marca, foco em retenção e peças desenhadas pra reels, anúncios e campanhas.',
    items: ['Captação profissional', 'Edição com retenção', 'Reels e shorts', 'Vídeos institucionais'],
    accent: 'from-violet/30 to-violet/0',
  },
  {
    id: '03',
    icon: Target,
    title: 'Tráfego com foco em resultado',
    text: 'Campanhas estruturadas pra gerar leads, acelerar vendas e escalar o que realmente funciona.',
    items: ['Meta Ads e Google Ads', 'Funis de conversão', 'Remarketing', 'Otimização contínua'],
    accent: 'from-amber/30 to-amber/0',
  },
]

export default function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-4">
            <span className="h-px w-8 bg-brand" /> O que a Conecta+ entrega <span className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Uma estrutura completa pra{' '}
            <span className="text-gradient">posicionar</span>, criar desejo e{' '}
            <span className="text-gradient">acelerar</span> resultados.
          </h2>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group relative glass-strong rounded-3xl p-7 overflow-hidden"
              >
                <div className={`absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${s.accent} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div className="h-14 w-14 grid place-items-center rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/15 ring-glow">
                      <Icon className="h-6 w-6 text-brand-glow" />
                    </div>
                    <span className="font-display text-sm font-bold text-white/30">
                      {s.id}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-white/65 leading-relaxed mb-6">{s.text}</p>

                  <ul className="space-y-2 mb-6">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-sm text-white/75">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        {it}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contato"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-glow group/cta"
                  >
                    Conhecer plano
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
