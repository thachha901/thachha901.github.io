---
title: "DiffME: Micro-Expression Spotting & Recognition (CVPR 2026 Workshop)"
description: "A diffusion-based unified framework with soft pseudo-labeling for spotting and recognizing micro-expressions in long videos."
date: 2026-06-15T09:00:00+07:00
image: /images/diffme-pipeline.png
categories: ["computer-vision", "video-understanding", "research"]
featured: false
draft: false
---

First-author paper at the **CVPR 2026 Workshop on Subtle Visual Computing**, with the official PyTorch implementation.

[Code on GitHub](https://github.com/thachha901/DiffME) · [Paper (PDF)](/documents/DiffME_CVPR2026.pdf)

## Highlights

- **Unified spot-then-recognize framework:** a conditional diffusion-based denoiser with an L-layer Mamba stack separates subtle facial movements from noise and captures long-range temporal dependencies.
- **Soft Pseudo-Labeling Method (SPM):** adaptive Gaussian kernels centered at the apex frame model the onset-apex-offset intensity curve and reduce quantization bias.
- **Task-specific heads:** a multi-scale deformable spotting head with 1D deformable convolutions, and a cross-attentional recognition head.
- **Results:** new state-of-the-art on SAMM-LV and CAS(ME)³, improving the overall STR score by **41.5%** and **33.7%** over previous baselines.

**Stack:** PyTorch, diffusion models, Mamba, Vision Transformers.
