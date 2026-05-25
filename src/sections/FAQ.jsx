import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'A Conecta+ atende empresas de quais segmentos?',
    a: 'Atendemos negócios que precisam fortalecer posicionamento, melhorar a comunicação digital e gerar mais oportunidades comerciais com estratégia.',
  },
  {
    q: 'Os serviços de social media, vídeo e tráfego podem ser contratados juntos?',
    a: 'Sim — e esse é o formato mais forte. Conteúdo, criativo e distribuição passam a trabalhar de forma integrada, não em silos.',
  },
  {
    q: 'A agência monta um plano personalizado?',
    a: 'Sim. Cada proposta é pensada conforme o momento da empresa, os objetivos, a estrutura comercial e o potencial de crescimento.',
  },
  {
    q: 'Como funciona o primeiro contato?',
    a: 'Você preenche o formulário ou nos chama direto, e a equipe organiza uma conversa pra entender a necessidade e apresentar o melhor caminho.',
  },
  {
    q: 'Em quanto tempo aparecem resultados?',
    a: 'Posicionamento e fluxo orgânico começam nos primeiros 30 a 60 dias. Tráfego pago pode gerar lead já na primeira semana, dependendo da oferta.',
  },
]

function Item({ q, a, i }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: i * 0.06 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left group"
      >
        <span className="font-display font-medium text-base sm:text-lg text-white group-hover:text-brand-glow transition">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 h-9 w-9 grid place-items-center rounded-full bg-white/5 border border-white/10 text-brand"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 sm:px-6 pb-6 text-white/65 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-4">
            <span className="h-px w-8 bg-brand" /> Perguntas frequentes <span className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
            Algumas respostas pra facilitar seu próximo passo.
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Item key={f.q} {...f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
