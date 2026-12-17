---
title: "Engineering Drawing Detection & OCR"
description: "RT-DETR layout detection plus multi-pass, multi-engine OCR and table structure recovery for technical drawings."
date: 2026-04-03T09:00:00+07:00
image: /images/projects/engineering-drawing.png
categories: ["computer-vision", "ocr", "object-detection"]
featured: true
draft: false
---

An OCR system built for **technical drawings**: parts lists (BOM), technical notes, title blocks, and both printed and handwritten Vietnamese and English text.

[Project on GitHub](https://github.com/thachha901/engineering-drawing)

## Pipeline

1. **Layout detection:** an RT-DETR model (Ultralytics) finds notes, tables and part drawings. Part drawings skip OCR.
2. **Image enhancement:** Real-ESRGAN upscaling for low-resolution scans, plus adaptive preprocessing.
3. **Multi-pass OCR:** five preprocessing strategies (color CLAHE, line removal for handwriting, super-resolution, Otsu thresholding, unsharp masking for faded text). The result with the highest confidence is kept.
4. **Multi-engine recognition:** PaddleOCR, EasyOCR, VietOCR and Surya OCR.
5. **Domain correction:** a technical dictionary of 200+ terms with fuzzy matching and column-aware validation.
6. **Table structure recovery:** grid-intersection detection, PP-Structure HTML tables and contour-based cells as a fallback. Output is structured JSON.

**Stack:** Python, RT-DETR (Ultralytics), PaddleOCR, EasyOCR, VietOCR, Surya, Real-ESRGAN, OpenCV.
