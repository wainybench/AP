import PhotoFan from './PhotoFan'
import Reveal from './Reveal'

export default function Gallery() {
  return <main className="pad gallery">
    <p className="micro">Aero JC / Flight logs</p>
    <Reveal level="h1">Gallery</Reveal>
    <PhotoFan/>
  </main>
}
