import { readdir } from 'node:fs/promises'
import path from 'node:path'
import Clients from './clients'
import Stage from './stage'
import Artist from './artist'
import Gallery from './gallery'

const navigation = [
  { symbol: '♠', label: 'El artista', id: 'about' },
  { symbol: '♥', label: 'Shows', id: 'shows' },
  { symbol: '♣', label: 'Portafolio', id: 'portfolio' },
  { symbol: '♦', label: 'Contacto', id: 'contact' },
]

const shows = [
  ['De cerca', 'Para una celebración íntima, consulta por una experiencia que se viva alrededor de la mesa.'],
  ['En escena', 'Si reúnes a un público más amplio, cuéntale a Gitano cómo es el espacio de tu evento.'],
]

export default async function Home() {
  const entries = await readdir(path.join(process.cwd(), 'public/media/empresas'), { withFileTypes: true })
  const logos = entries.filter(entry => entry.isFile() && /\.(svg|webp|png|jpe?g)$/i.test(entry.name))
    .map(entry => entry.name).sort((a, b) => a.localeCompare(b, 'es'))

  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim()
  const whatsapp = number && /^[1-9]\d{6,14}$/.test(number)
    ? 'https://wa.me/' + number + '?text=' + encodeURIComponent('Hola, Gitano. Me gustaría cotizar un show de magia para mi evento.')
    : undefined
  return <>
    <a className="skip" href="#principal">Saltar al contenido</a>
    <header><a className="brand" href="#inicio"><span aria-hidden="true">♠</span> Gitano</a>
      <nav className="suit-nav" aria-label="Principal">
        {navigation.map(({ symbol, label, id }) => <a key={id} href={'#' + id}>
          <span className="nav-symbol" aria-hidden="true">{symbol}</span>
          <span>{label}</span>
        </a>)}
      </nav>
    </header>
    <main id="principal">
      <Stage/>
      <Artist/>
      <section id="shows" className="section shows"><div className="shows-intro"><div className="label">Shows</div><h2>La magia en tu <i>evento.</i></h2></div>
        <div className="formats">{shows.map(([name, copy]) => <article key={name}><h3>{name}</h3><p>{copy}</p></article>)}</div>
        <p className="note">Formatos de referencia. Catálogo de shows pendiente de confirmación.</p>
      </section>
      <section id="portfolio" className="section"><div data-reveal><div className="label">Portafolio</div><h2>La <i>galería.</i></h2></div><Gallery/></section>
      <Clients files={logos}/>
      <section id="contact" className="section contact"><div className="label">Contacto</div><h2 data-reveal>¿Llevamos la magia<br/>a tu próximo <i>evento?</i></h2>
        {whatsapp ? <a className="button" href={whatsapp}>Cotizar por WhatsApp</a> : <><button className="button" disabled aria-describedby="pending">Cotizar por WhatsApp</button><p className="note" id="pending">Número de WhatsApp pendiente de confirmación.</p></>}
      </section>
    </main>
    <footer><a className="brand" href="#inicio">♠ Gitano</a><span>© 2026 Gitano</span></footer>
  </>
}
