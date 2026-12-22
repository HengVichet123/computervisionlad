import { useEffect, type RefObject } from 'react'

/**
 * For every <video> inside the container:
 * - the one on screen starts by itself (with sound if the browser allows it, else muted);
 * - scrolling away pauses it;
 * - starting one pauses all the others;
 * - once you unmute one, the others play with sound too.
 */
export function useOneAtATime(container: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = container.current
    if (!root) return
    const videos = [...root.querySelectorAll('video')]

    const autoplay = (v: HTMLVideoElement) =>
      v.play().catch(() => {
        v.muted = true
        v.play().catch(() => {})
      })

    const onPlay = (e: Event) => videos.forEach((o) => o !== e.target && o.pause())
    const onVolume = (e: Event) => {
      if (!(e.target as HTMLVideoElement).muted) videos.forEach((o) => (o.muted = false))
    }
    videos.forEach((v) => {
      v.addEventListener('play', onPlay)
      v.addEventListener('volumechange', onVolume)
    })

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement
          if (e.isIntersecting) autoplay(v)
          else v.pause()
        }),
      { root, threshold: 0.5 },
    )
    videos.forEach((v) => io.observe(v))

    return () => {
      io.disconnect()
      videos.forEach((v) => {
        v.removeEventListener('play', onPlay)
        v.removeEventListener('volumechange', onVolume)
      })
    }
  }, [container])
}
