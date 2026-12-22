import { Link } from 'react-router-dom'

const LINKS = [
  { to: '/proyecto', label: 'El proyecto' },
  { to: '/futbolistas', label: 'Futbolistas' },
  { to: '/noticias', label: 'Noticias' },
  { to: '/contacto', label: 'Contacto' },
]

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1AMJSUm1bw/?mibextid=wwXIfr',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M14 8h3V4.2A13 13 0 0 0 13.8 4C11.2 4 9.4 5.6 9.4 8.7V11H6v4h3.4v7h4.1v-7h3.4l.5-4h-3.9V9.1c0-1 .3-1.1.5-1.1Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/liganacionaldefutbolcolombiano?gwpx=a3djcXI0bnZveWpn',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@liganacionalfutbolcolom',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M16.7 5.1c-.8-.9-1.2-2-1.3-3.1h-3v13.2a3.1 3.1 0 1 1-2.7-3.1V9.1a6.1 6.1 0 1 0 5.7 6.1V9.1a8 8 0 0 0 4.6 1.4V7.5a5 5 0 0 1-3.3-2.4Z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="heading text-lg">Liga Nacional de Futbolistas Colombianos</p>
          <p className="mt-2 text-sm text-text-muted">
            El talento tiene un lugar. Los sueños tienen una oportunidad.
          </p>
        </div>
        <nav aria-label="Enlaces del pie de página" className="flex flex-col gap-2 text-sm">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-text-muted hover:text-accent">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm leading-6 text-text-muted">
          Las fechas, cifras y metas publicadas son proyecciones compartidas para el proyecto y están sujetas a confirmación oficial.
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row">
          <p className="text-sm text-text-muted">Síguenos en redes sociales</p>
          <nav aria-label="Redes sociales" className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar ${social.label}`}
                title={social.label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                {social.icon}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
