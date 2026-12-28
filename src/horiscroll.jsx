import PhotoFan from './PhotoFan'
import Reveal from './Reveal'

export default function Preview(){
  return <section className="preview pad" id="gallery">
    <div className="row">
      <Reveal>Gallery</Reveal>
      <a href="#/gallery">View all photos ↗</a>
    </div>
    <PhotoFan preview/>
  </section>
}
