---
title: "PTZ Camera Control & Multi-Frame OCR"
description: "Closed-loop PTZ camera control that patrols zones, frames targets with optical zoom and reads text with multi-frame OCR consensus."
date: 2026-12-14T09:00:00+07:00
image: /images/projects/ptz-ocr.png
categories: ["computer-vision", "ocr", "edge-ai"]
featured: true
draft: false
---

An automated, closed-loop **PTZ (Pan-Tilt-Zoom)** camera system that patrols monitoring zones, locks onto targets, applies adaptive optical zoom and extracts verified text in real time.

[Project on GitHub](https://github.com/thachha901/PTZ-Camera-Control-and-OCR)

## Pipeline

1. **Video ingestion & detection:** reads the PTZ camera stream and detects targets while patrolling wide-angle presets.
2. **Auto-centering & optical zoom:** steers pan/tilt and steps optical zoom adaptively, so the target is framed clearly without being lost from view.
3. **Quality gate:** checks focus stability and sharpness before any recognition runs.
4. **Multi-frame OCR consensus:** combines OCR results across several frames to filter out single-frame noise.
5. **Events & dashboard:** stores verified results and provides a live web dashboard for monitoring and manual PTZ control.

## What I focused on

- Keeping the control loop stable: the camera moves toward the target without overshooting or losing it.
- Running recognition only on usable frames, which removes most false readings.
- Recent updates cut end-to-end latency, both in PTZ response and OCR inference time.

**Stack:** Python, C++, PyTorch, OpenCV, ONVIF / Pelco-D (PTZ Control), RTSP, NVIDIA DeepStream, TensorRT, ONNX, PaddleOCR, Docker, Web Dashboard.

The full source is not public. A walkthrough or live demo is available on request at [thachha901@gmail.com](mailto:thachha901@gmail.com).
