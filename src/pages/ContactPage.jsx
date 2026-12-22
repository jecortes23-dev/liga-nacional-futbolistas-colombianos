import { useState } from 'react'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import BackToHome from '../components/ui/BackToHome'

const PHONE = '573142736731'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const phone = data.get('phone')
    const subject = data.get('subject')
    const message = data.get('message')

    const text = [
      'Hola, quiero ponerme en contacto con la Liga Nacional de Futbolistas Colombianos.',
      '',
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Teléfono: ${phone || 'No proporcionado'}`,
      `Asunto: ${subject}`,
      '',
      `Mensaje: ${message}`,
    ].join('\n')

    setSent(true)
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <article className="flex flex-col gap-8 sm:gap-10">
      <BackToHome />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Estamos para escucharte</p>
        <h1 className="heading mt-3 text-5xl leading-tight sm:text-6xl">Hablemos de fútbol y oportunidades.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-text-muted">
          Escríbenos sobre clubes, futbolistas, alianzas o cualquier información relacionada con la Liga Nacional.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[.72fr_1.28fr]">
        <aside className="relative overflow-hidden rounded-3xl border border-accent/20 bg-accent/[.07] p-6 sm:p-8">
          <div aria-hidden="true" className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-accent/15 blur-3xl" />
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Contacto directo</p>
          <h2 className="heading mt-3 text-3xl">Conectemos con el talento colombiano</h2>

          <div className="mt-7 flex flex-col gap-5">
            <a
              href={`https://wa.me/${PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-text-muted transition-colors hover:text-accent"
            >
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="block text-text">WhatsApp</strong>
                +57 314 273 6731
              </span>
            </a>
            <div className="flex items-start gap-3 text-sm text-text-muted">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="block text-text">Atención</strong>
                Coordinación de la Liga Nacional
              </span>
            </div>
            <div className="flex items-start gap-3 text-sm text-text-muted">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="block text-text">Cobertura</strong>
                Municipios y territorios de Colombia
              </span>
            </div>
          </div>
        </aside>

        <section aria-labelledby="contact-form-heading" className="rounded-3xl border border-white/10 bg-white/[.035] p-6 shadow-2xl shadow-black/20 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-ink">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-accent">Formulario</p>
              <h2 id="contact-form-heading" className="heading text-2xl">Envíanos tu mensaje</h2>
            </div>
          </div>

          {sent && (
            <div role="status" className="mt-6 rounded-xl border border-mint/30 bg-mint/10 px-4 py-3 text-sm text-mint">
              Tu mensaje está listo para enviarse por WhatsApp.
            </div>
          )}

          <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Nombre completo *
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Tu nombre"
                  className="h-12 rounded-xl border border-white/15 bg-ink/60 px-4 text-text outline-none transition-colors placeholder:text-text-muted/60 focus:border-accent"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Correo electrónico *
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="tunombre@correo.com"
                  className="h-12 rounded-xl border border-white/15 bg-ink/60 px-4 text-text outline-none transition-colors placeholder:text-text-muted/60 focus:border-accent"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Teléfono
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+57 300 000 0000"
                  className="h-12 rounded-xl border border-white/15 bg-ink/60 px-4 text-text outline-none transition-colors placeholder:text-text-muted/60 focus:border-accent"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Asunto *
                <select
                  name="subject"
                  required
                  defaultValue=""
                  className="h-12 rounded-xl border border-white/15 bg-ink/60 px-4 text-text outline-none transition-colors focus:border-accent"
                >
                  <option value="" disabled>Selecciona una opción</option>
                  <option value="Vinculación de un club">Vinculación de un club</option>
                  <option value="Información para futbolistas">Información para futbolistas</option>
                  <option value="Alianza o patrocinio">Alianza o patrocinio</option>
                  <option value="Prensa y comunicación">Prensa y comunicación</option>
                  <option value="Otro tema">Otro tema</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium">
              Mensaje *
              <textarea
                name="message"
                required
                rows="5"
                placeholder="Cuéntanos cómo podemos ayudarte..."
                className="resize-y rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-text outline-none transition-colors placeholder:text-text-muted/60 focus:border-accent"
              />
            </label>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 font-semibold text-ink transition-colors hover:bg-accent-strong"
            >
              Enviar por WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      </div>
    </article>
  )
}
