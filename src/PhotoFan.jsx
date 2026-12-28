import { useRef, useState } from 'react'
import * as shots from './photos'
import { albums } from './albums'

const photos = albums.flatMap(album => album.photos)
const highlights = [shots.repairs, shots.wing, shots.florida, shots.frames, shots.launch]
  .map(src => photos.find(photo => photo[0] === src))

export default function PhotoFan({ preview = false }) {
  const [index, setIndex] = useState(0)
  const [album, setAlbum] = useState(null)
  const collection = album?.photos ?? photos
  const viewer = useRef(null)
  const move = delta => setIndex(i => (i + delta + collection.length) % collection.length)
  function openPhoto(i) {
    setIndex(i)
    viewer.current.showModal()
  }

  return <>
    {preview ? <div className="fan">
      {highlights.map((photo, position) => {
        const [src, caption] = photo
        const offset = position - (highlights.length - 1) / 2
        return <button key={src} className="card" aria-haspopup="dialog"
          aria-label={caption}
          style={{ '--offset': offset, '--distance': Math.abs(offset) }}
          onClick={() => openPhoto(photos.indexOf(photo))}>
          <span className="print">
            <img loading="lazy" src={src} alt=""/>
            <span className="caption">{caption}</span>
          </span>
        </button>
      })}
    </div> : <>
      <div className="gallery-filters" role="group" aria-label="Filter photos">
        {[null, ...albums].map(item =>
          <button key={item?.title ?? 'all'} aria-pressed={album === item}
            onClick={() => { setAlbum(item); setIndex(0) }}>
            {item?.title ?? 'All'}
          </button>
        )}
        <span aria-live="polite">{collection.length} photos</span>
      </div>
      <div className="photo-grid">
        {collection.map(([src, caption, thumbnail], i) =>
          <button key={src} aria-haspopup="dialog" onClick={() => openPhoto(i)}>
            <img src={thumbnail ?? src} alt={caption} loading={i < 3 ? 'eager' : 'lazy'}/>
          </button>
        )}
      </div>
    </>}
    <dialog aria-label="Photo viewer" ref={viewer} onKeyDown={e => {
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }} onClick={e => { if (e.target === e.currentTarget) viewer.current.close() }}>
      <button className="close" onClick={() => viewer.current.close()}>Close ×</button>
      <img src={collection[index][0]} alt={collection[index][1]}/>
      <div className="row"><span aria-live="polite">{collection[index][1]}</span>
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          <button aria-label="Next photo" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </dialog>
  </>
}
