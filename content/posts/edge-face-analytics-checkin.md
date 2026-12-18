---
title: "Edge Face Analytics & Check-in System"
description: "GPU-accelerated video analytics for automated check-in: detection, tracking, face quality filtering and identity matching on edge hardware."
date: 2026-12-14T08:00:00+07:00
image: /images/projects/edge-checkin.png
categories: ["computer-vision", "face-recognition", "edge-ai"]
featured: true
draft: false
---

A GPU-accelerated edge video analytics and automated check-in system for real-time camera streaming, clean live monitoring, face quality filtering and identity matching.

[Project on GitHub](https://github.com/thachha901/Edge-Camera-Checkin)

## Pipeline

1. **Ingestion & decoding:** camera streams are decoded on the GPU.
2. **Detection & tracking:** detection and multi-object tracking also run on the GPU for low latency.
3. **Quality & attribute filtering:** each face is scored for sharpness and pose, and attributes such as mask or eyewear are detected before recognition.
4. **Identity matching:** a separate face engine extracts embeddings and matches them against the enrolled database.
5. **Events & review:** check-in events are logged automatically, and unknown faces are grouped for review and enrollment.

## Design choices

- **Live view decoupled from AI processing:** playback stays smooth, and bounding boxes are drawn only on captured event snapshots.
- **Service split:** `face-stream` (ingestion, tracking, filtering, web UI), `face-engine` (embedding and vector matching) and `face-attributes` (auxiliary models) can be scaled independently.

**Stack:** NVIDIA DeepStream, GStreamer, TensorRT, ONNX, NVIDIA Jetson, RTSP, GPU Hardware Decoding (NVDEC), Multi-Object Tracking, Face Recognition, Vector Matching, Docker, Web UI.

The full source is not public. A walkthrough or live demo is available on request at [thachha901@gmail.com](mailto:thachha901@gmail.com).
