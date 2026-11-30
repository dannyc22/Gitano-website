import Image from 'next/image'
import type { CSSProperties } from 'react'

export default function Clients({ files }: { files: string[] }) {
  if (!files.length) return null
  const loop = files.length >= 3

  return <section className="section clients" aria-labelledby="clients-title">
    <h2 id="clients-title">Empresas que he <i>acompañado.</i></h2>
    <div className="client-logos" role="region" aria-label="Empresas" tabIndex={0}>
      <div className={loop ? 'logo-track looping' : 'logo-track'}
        style={{ '--count': files.length, '--cycle': files.length * 2.8 + 's' } as CSSProperties}>
        {(loop ? [false, true] : [false]).map(copy => <ul key={String(copy)} aria-hidden={copy}>
          {files.map(file => <li key={file}>
            <Image src={'/media/empresas/' + encodeURIComponent(file)} alt={copy ? '' : file.replace(/\.[^.]+$/, '')}
              width={320} height={110} unoptimized loading="eager"/>
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
