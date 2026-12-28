import { useRef, useState } from 'react'

const photos = [
  'The team at SAE 2024', 'Third place in design reporting', 'Runway checks',
  'At the flying field', 'The team in transit', 'Between test flights'
]

export default function PhotoFan({ preview = false }) {
  const [index, setIndex] = useState(0)
  const viewer = useRef(null)
  const move = delta => setIndex(i => (i + delta + photos.length) % photos.length)
  const order = preview ? [4, 3, 0, 5, 2] : [0, 1, 2, 3, 4, 5]

  return <>
    <div className={preview ? 'fan' : 'fan full'}>
      {order.map((i, position) => {
        const offset = position - (order.length - 1) / 2
        return <button key={i} className="card" aria-haspopup="dialog"
          aria-label={photos[i]}
          style={{ '--offset': offset, '--distance': Math.abs(offset) }}
          onClick={() => {
            setIndex(i)
            viewer.current.showModal()
          }}>
          <span className="print">
            <img loading="lazy" src={`gal${i+1}.avif`} alt=""/>
            <span className="caption">{photos[i]}</span>
          </span>
        </button>
      })}
    </div>
    <dialog aria-label="Photo viewer" ref={viewer} onKeyDown={e => {
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }} onClick={e => { if (e.target === e.currentTarget) viewer.current.close() }}>
      <button className="close" onClick={() => viewer.current.close()}>Close ×</button>
      <img src={`gal${index+1}.avif`} alt={photos[index]}/>
      <div className="row"><span aria-live="polite">{photos[index]}</span>
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          <button aria-label="Next photo" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </dialog>
  </>
}
