# Hero video

Drop the 10-second brand film here as:

- `sangfroid-hero.mp4` (H.264)
- `sangfroid-hero.webm` (VP9, optional)

Optionally add a poster frame at `public/posters/hero.jpg`.

The hero scrubs the video with scroll, so encode with EVERY frame as a keyframe, otherwise it will stutter:

```bash
ffmpeg -i hero-master.mp4 -an -vf scale=1920:-2 -c:v libx264 -g 1 -crf 26 -movflags +faststart public/video/sangfroid-hero.mp4
ffmpeg -i hero-master.mp4 -an -vf scale=1920:-2 -c:v libvpx-vp9 -g 1 -crf 36 -b:v 0 public/video/sangfroid-hero.webm
```

If no video file is present the hero falls back to the animated shapes.
