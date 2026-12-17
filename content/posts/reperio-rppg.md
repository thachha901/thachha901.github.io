---
title: "Reperio-rPPG: Remote Heart-Rate Measurement from Video"
description: "Relational graph networks for periodicity learning in remote physiological measurement, published in JVCI (Q1)."
date: 2026-05-20T09:00:00+07:00
image: /images/rppg-pipeline.png
categories: ["computer-vision", "video-understanding", "research"]
featured: false
draft: false
---

Co-authored paper in the **Journal of Visual Communication and Image Representation** (Q1): estimating heart rate from ordinary face video.

[Paper (PDF)](/documents/Reperio_rPPG_JVCI.pdf)

## Highlights

- **Temporal graph learning:** a Swin Transformer backbone with a Relational Graph Convolutional Network (R-GCN) and a Graph Transformer to model the quasi-periodic structure of the blood volume pulse signal.
- **Temporal CutMix:** an augmentation strategy designed for the rPPG frequency domain, combined with normalized difference frames and multi-scale POS features.
- **Robust evaluation:** intra- and cross-dataset benchmarks on PURE, UBFC-rPPG and MMPD under head rotation, talking, walking and varied lighting.
- **Lightweight:** 6.63M parameters and 66.31 GMACs, with a 93.22 ms single-sample forward pass on a commodity GPU.

**Stack:** PyTorch, Swin Transformer, graph neural networks.
