# Astra Drive Vision

A free road-perception research prototype by [Samer Tallauze](https://www.samertall.com). Start the Vision Lab to explore an original synthetic scene or analyze selected recorded frames locally with COCO-SSD (TensorFlow.js).

## Run locally

```sh
bash build.sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. The build joins the two parts of Dzoni’s 1080p night ride without transcoding and verifies the output checksum. No package installation is required. Video/image files remain local; model scripts and weights are fetched when analysis is first requested. The browser's experimental model may misidentify or miss objects, and requires connectivity to load the model. No safety certification, real-time collision prediction, maneuver instructions, actual speed, distance or horsepower estimation.

The third-party concept video is attributed to [Skadoosh](https://x.com/SkadooshGG/status/2136533862956314849), shared with the user's permission. It is an illustrative edited concept, not evidence of the app's capabilities.

© 2026 Samer Tallauze.
