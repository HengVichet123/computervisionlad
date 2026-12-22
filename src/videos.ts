// Every video on the site, in lesson order. To add one: put the MP4 in public/videos/,
// its cover in public/posters/, and add an entry here.
export type Video = {
  id: string
  title: string
  /** file name in public/videos/ */
  file: string
  /** file name in public/posters/ */
  poster: string
  note?: string
}

const AI_VOICE = 'AI voice is a stand-in until the real recording. Music is the channel theme.'

export const VIDEOS: Video[] = [
  { id: 'epipolar', title: 'Epipolar geometry', file: 'epipolar.mp4', poster: 'epipolar.jpg', note: AI_VOICE },
  { id: 'disparity', title: 'Depth from disparity', file: 'disparity.mp4', poster: 'disparity.jpg', note: AI_VOICE },
  { id: 'learned-stereo', title: 'Learned stereo', file: 'learned-stereo.mp4', poster: 'learned-stereo.jpg', note: AI_VOICE },
]

/** Path to a file in public/, correct under the site's base path. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
