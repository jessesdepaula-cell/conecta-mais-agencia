import { motion } from 'framer-motion'
import { useState } from 'react'
import { Send, MessageCircle, Mail, MapPin, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = data.get('name')
    const phone = data.get('phone')
    const company = data.get('company')
    const service = data.get('service')
    const msg = data.get('message')
    const text =
      `Ola Conecta+!%0A%0A` +
      `*Nome:* ${name}%0A` +
      `*WhatsApp:* ${phone}%0A` +
      `*Empresa:* ${company}%0A` +
      `*Servico:* ${service}%0A` +
      `*Mensagem:* ${msg}`
    window.open(`https://wa.me/?text=${text}`, '_blank')
    setSent(true)
  }

  return (
    <section id="contato" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand/8 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-4">
              <span className="h-px w-8 bg-brand" /> Fale com a equipe
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Pronto pra <span className="text-gradient">destravar</span> seu marketing?
            </h2>
            <p className="mt-5 text-white/65 leading-relaxed max-w-md">
              Preencha rápido e a gente entra em contato pra entender seu momento e indicar o
              melhor formato. Quanto mais contexto, mais objetiva a primeira conversa.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: MessageCircle, title: 'Atendimento consultivo', sub: 'Entendimento do momento e da meta comercial.' },
                { icon: CheckCircle2, title: 'Plano com estratégia', sub: 'Indicação do melhor formato pra você.' },
                { icon: Mail, title: 'contato@conectamais.com', sub: 'Respondemos em até 24h úteis.' },
              ].map((it) => {
                const Icon = it.icon
                return (
                  <div key={it.title} className="flex items-start gap-3.5">
                    <div className="h-10 w-10 grid place-items-center rounded-xl bg-brand/15 border border-brand/25 shrink-0">
                      <Icon className="h-4.5 w-4.5 text-brand-glow" />
                    </div>
                    <div>
                      <div className="font-medium text-white">{it.title}</div>
                      <div className="text-sm text-white/55">{it.sub}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            onSubmit={onSubmit}
            className="glass-strong rounded-3xl p-6 sm:p-8 space-y-4 ring-1 ring-white/5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nome" name="name" placeholder="Seu nome" required />
              <Field label="WhatsApp" name="phone" type="tel" placeholder="(00) 00000-0000" required />
            </div>
            <Field label="Empresa" name="company" placeholder="Nome da sua empresa" />
            <div>
              <label className="block text-xs font-medium text-white/60 mb-1.5 ml-1">Qual serviço você procura?</label>
              <select
                name="service"
                defaultValue=""
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand/60 focus:ring-2 focus:ring-brand/20 outline-none transition"
              >
                <option value="" disabled className="bg-ink">Selecione uma opção</option>
                <option value="social-media" className="bg-ink">Social media</option>
                <option value="videomaker" className="bg-ink">Videomaker</option>
                <option value="trafego" className="bg-ink">Tráfego pago</option>
                <option value="completo" className="bg-ink">Estrutura completa</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/60 mb-1.5 ml-1">Conte sobre seu momento</label>
              <textarea
                name="message"
                rows={4}
                placeholder="O que você quer melhorar no marketing hoje?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-brand/60 focus:ring-2 focus:ring-brand/20 outline-none transition resize-none"
              />
            </div>

            <button type="submit" className="btn-primary w-full justify-center group">
              {sent ? 'Solicitado!' : 'Enviar pra WhatsApp'}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="text-[11px] text-white/40 text-center">
              Ao enviar você é redirecionado pro WhatsApp com sua mensagem pronta.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder, required }) {
  return (
    <div>
      <label className="block text-xs font-medium text-white/60 mb-1.5 ml-1">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-brand/60 focus:ring-2 focus:ring-brand/20 outline-none transition"
      />
    </div>
  )
}
