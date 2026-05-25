import { Instagram, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-brand/60 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
          <div>
            <a href="#inicio" className="flex items-center gap-2.5">
              <img src="/logo-mark.png" alt="Conecta+" className="h-10 w-10 object-contain" />
              <span className="font-display font-semibold text-xl">
                Conecta<span className="text-brand">+</span>
              </span>
            </a>
            <p className="mt-4 text-white/55 max-w-sm leading-relaxed text-sm">
              Agência de marketing com social media, videomaker e tráfego para marcas que querem
              crescer com consistência e resultado.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:contato@conectamais.com', label: 'E-mail' },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="h-10 w-10 grid place-items-center rounded-full glass hover:bg-brand/15 hover:border-brand/30 transition"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <div className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-white/80">Navegação</div>
            <ul className="space-y-2.5 text-sm">
              {[
                { l: 'Serviços', h: '#servicos' },
                { l: 'Método', h: '#metodo' },
                { l: 'Benefícios', h: '#beneficios' },
                { l: 'FAQ', h: '#faq' },
                { l: 'Contato', h: '#contato' },
              ].map((i) => (
                <li key={i.h}>
                  <a href={i.h} className="text-white/55 hover:text-brand transition">{i.l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-white/80">Contato</div>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>
                <a href="mailto:contato@conectamais.com" className="hover:text-brand transition">
                  contato@conectamais.com
                </a>
              </li>
              <li>Atendimento de seg. a sex.</li>
              <li>9h às 18h</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <div>© {year} Conecta+ Agência. Todos os direitos reservados.</div>
          <div>
            agenciaconectamais.com.br
          </div>
        </div>
      </div>
    </footer>
  )
}
