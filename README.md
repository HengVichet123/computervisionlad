<img src="public/logo.png" width="96" alt="ComputerVisionLad logo">

# ComputerVisionLad

> 🚧 **Project in progress.** Nothing here is finished yet. The page and the videos are still drafts.

A place for my computer vision lesson videos. I add new ones here over time, and anyone can watch them in the browser.

**Watch: https://hengvichet123.github.io/computervisionlad/**

## How it works

A Vite + React + TypeScript app. GitHub Actions builds it on every push to `main` and deploys it to GitHub Pages.

- `src/videos.ts`: the list of videos, in lesson order
- `src/components/`: `Header`, `VideoFeed` (one video per screen), `VideoItem`
- `src/hooks/useOneAtATime.ts`: the video on screen autoplays; only one plays at a time
- `public/videos/`, `public/posters/`: the MP4s and their covers

## Add a video

1. Put the MP4 in `public/videos/` and its cover in `public/posters/`.
2. Add an entry to `VIDEOS` in `src/videos.ts`.
3. Push to `main`. The site updates after the Actions build.

When you replace a video, give it a new file name so browsers don't show the old one from their cache.

## Run it locally

```sh
npm install
npm run dev
```
