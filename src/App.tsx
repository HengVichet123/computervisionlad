import { Header } from './components/Header'
import { VideoFeed } from './components/VideoFeed'
import { VIDEOS } from './videos'

export function App() {
  return (
    <>
      <Header />
      <VideoFeed videos={VIDEOS} />
    </>
  )
}
