# Hero video

Place the 10-second drone clip here as `sangfroid-hero.mp4`, and a still frame at `public/posters/hero.jpg`.
Until the files exist, the hero shows a brand-gradient fallback and nothing breaks.

Compress for the web (muted, no audio track, fast start):

```bash
ffmpeg -i drone.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart public/video/sangfroid-hero.mp4
```

Poster frame (pick the timestamp you like after -ss):

```bash
ffmpeg -ss 1 -i drone.mp4 -frames:v 1 -vf "scale=1920:-2" -q:v 3 public/posters/hero.jpg
```

Optional smaller WebM; if you add it, set `webm: '/video/sangfroid-hero.webm'` in `src/lib/homeContent.ts`:

```bash
ffmpeg -i drone.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 public/video/sangfroid-hero.webm
```

Aim for under about 6 MB for the MP4. Crop focus is set per breakpoint with `focal` and `focalMobile` in `homeContent.ts`.
