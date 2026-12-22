import { useRef } from 'react'
import type { Video } from '../videos'
import { useOneAtATime } from '../hooks/useOneAtATime'
import { VideoItem } from './VideoItem'

/** One video per screen; scrolling snaps to the next. The one on screen plays, the others pause. */
export function VideoFeed({ videos }: { videos: Video[] }) {
  const feed = useRef<HTMLDivElement>(null)
  useOneAtATime(feed)
  return (
    <div className="feed" ref={feed}>
      {videos.map((v) => (
        <VideoItem key={v.id} video={v} />
      ))}
    </div>
  )
}
