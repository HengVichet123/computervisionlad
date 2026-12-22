import { asset, type Video } from '../videos'

export function VideoItem({ video }: { video: Video }) {
  return (
    <section className="item">
      <h2>{video.title}</h2>
      <video
        src={asset(`videos/${video.file}`)}
        poster={asset(`posters/${video.poster}`)}
        controls
        playsInline
        preload="metadata"
      />
      {video.note && <p className="note">{video.note}</p>}
    </section>
  )
}
