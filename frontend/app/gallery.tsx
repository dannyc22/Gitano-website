'use client'
import { useState } from 'react'

const plates = [
  { suit: '♠', name: 'As de picas', color: 'picas' },
  { suit: '♦', name: 'As de diamantes', color: 'diamantes' },
  { suit: '♣', name: 'As de tréboles', color: 'treboles' },
]

export default function Gallery() {
  const [index, select] = useState(0)
  const plate = plates[index]
  return <div role="region" aria-label="Portafolio ilustrado" aria-roledescription="carrusel">
    <p className="note">Serie ilustrada provisional · Fotografías de presentaciones pendientes.</p>
    <div className={'plate ' + plate.color} aria-hidden="true"><span>{plate.suit}</span></div>
    <div className="controls"><span aria-live="polite">{index + 1} / {plates.length} · {plate.name}</span><div>
      <button onClick={() => select((index + plates.length - 1) % plates.length)}>Anterior</button>
      <button onClick={() => select((index + 1) % plates.length)}>Siguiente</button></div></div>
  </div>
}
