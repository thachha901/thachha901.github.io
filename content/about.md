---
title: About Me
description: "Pham Ngoc Thach Ha - AI / Computer Vision Engineer"
layout: about
education:
  title: Education
  degrees:
    - university: "VNU University of Engineering and Technology"
      content: "BSc. Computer Science • 2022 – 2026 • GPA: 8.07/10"
experience:
  title: Skills & Highlights
  list:
    - "Computer Vision & Camera Systems: object detection & multi-object tracking, OCR, face recognition, PTZ camera control (ONVIF/Pelco-D), RTSP video analytics"
    - "Edge AI & Deployment: NVIDIA DeepStream, TensorRT, ONNX, GStreamer, NVIDIA Jetson, Docker, Linux, ROS2"
    - "Languages: Python, C++, Julia"
    - "Frameworks & Tools: PyTorch, OpenCV, Ultralytics (YOLO, RT-DETR), PaddleOCR, NumPy, Scikit-learn"
    - "CVPR 2026 Workshop first author; Best Thesis Award (10/10, rank 1/123)"
    - "English: IELTS 7.5 • Available for Global Remote Roles & Contracts"

---

I am an AI / Computer Vision Engineer who builds vision systems from research to production. My work covers object detection and tracking, OCR, face recognition and video understanding, with a focus on real-time inference on NVIDIA edge devices. I have shipped production pipelines for enterprise clients and published as first author at a CVPR 2026 Workshop. I am open to remote roles and contracts in any timezone.

***

## Work Experience

### **AI Vision Engineer** @ ATIN Advanced Technology Innovation JSC
*Sep 2026 – Present*

* **Production Computer Vision Pipelines** | *PyTorch, NVIDIA DeepStream, GStreamer, TensorRT, ONNX, ONVIF/Pelco-D, Docker, Jetson*
  * Own end-to-end computer vision pipelines across data curation, PyTorch model training, PTZ camera control (ONVIF/Pelco-D), and Dockerized production deployment for real-time OCR, object detection and tracking, and attendance analytics.
  * Engineer high-throughput RTSP video analytics workflows with NVIDIA DeepStream, GStreamer, TensorRT, and ONNX, optimizing inference latency and runtime efficiency on NVIDIA Jetson edge devices under varying lighting and motion blur.
  * Implemented image-quality gating and multi-frame result aggregation so recognition executes only on usable frames, reducing false readings in production camera streams.

### **Computer Vision & Optimization Engineer** @ [AimeSoft](https://www.aimesoft.com/)
*May 2026 – Sep 2026*

* **Industrial AI & CAD Automation Systems** | *Python, Julia, OpenCV, AutoCAD, DIALux*
  * Developed algorithmic pipelines for semantic information extraction, layer understanding, and CAD automation, enabling autonomous room detection with 80–90% accuracy.
  * Designed lighting automation placement optimization algorithms and heuristic methods for layout planning, optimizing CPU/GPU utilization and reducing runtime by 30–50% under real-world constraints.
  * Implemented automated wiring placement algorithms using geometric routing techniques to optimize wire length and reduce component clipping under spatial constraints.
  * Integrated modular software components and backend APIs to connect AI models with user-facing production systems.
* **Facial Recognition & Biometric Systems** | *Linux, PyTorch, TensorRT, FastAPI, InsightFace, RetinaFace*
  * Optimized face detection and recognition workflows, improving inference speed by 30% and boosting detection sensitivity while maintaining high accuracy in production.
  * Built end-to-end machine learning pipelines for industrial AI applications, focusing on robust data preprocessing and model evaluation.

### **Research Programmer** @ [CECCS](http://www.ceccs.edu.vn/) (Center for Environmental Economics and Climate Change Studies)
*Oct 2025 – Apr 2026*

* **VN_RE: Energy Systems Modeling & Placement Optimization** | *Julia, Python, JuMP, GIS, Financial Modeling*
  * Developed mathematical optimization models in Julia to determine optimal power plant placement, minimizing installation and operational costs under national spatial and policy constraints.
  * Reviewed state-of-the-art international literature alongside Vietnamese land-use laws and zoning maps to resolve critical data mismatch issues across heterogeneous datasets during preprocessing.
  * Conducted a specialized techno-economic side-study on Floating Solar Photovoltaics (FPV), accepted in **ICGEA 2026**, integrating geospatial solar data and reservoir characteristics to evaluate regional potential.
  * Applied a Levelized Cost of Electricity (LCOE) framework within the FPV study to analyze financial feasibility across diverse capacity and efficiency scenarios.
  * Evaluated the overall feasibility of Vietnam’s national energy roadmaps up to 2050, delivering data-driven deployment strategies and policy recommendations for sustainable infrastructure expansion.
* **VN_DF_PCA: Regional Electricity Demand Disaggregation** | *Python, PyTorch, Multi-Resolution Learning*
  * Developed a novel sparse-anchor conditional disaggregation framework, accepted at the **EEEIC 2026** conference.
  * Fused heterogeneous datasets across different temporal resolutions, combining daily supply-side production data from EVN with annual demand-side commercial electricity from GSO yearbooks.
  * Resolved critical spatial and data mismatch issues by implementing a dedicated Transmission & Distribution (T&D) scaling factor alignment pipeline during data preprocessing.
  * Engineered a Softmax-Share deep neural network (NN) architecture using weather covariates (ERA5 reanalysis) and demographic intercepts to guarantee exact summation coherence by construction.
  * Formulated a multi-resolution training objective using Huber loss and a distribution-shift-aware audit protocol, reducing the combined-anchor WAPE to 3.56% on the held-out test year.
  * Proposed data-driven subnational development strategies for grid distribution and renewable integration across 25 northern provinces in Vietnam.

### **Data Scientist / AI Quant Research Intern** @ FINPROS Investment JSC
*Aug 2025 – Nov 2025*

* **Algorithmic Trading & Predictive Modeling** | *Python, Scikit-learn, Optuna, Pandas*
  * Built end-to-end technical analysis pipelines based on price action to optimize entry and execution levels, automating the generation of long/short/exit trading signals.
  * Evaluated quantitative trading strategies using market microstructure and technical indicators (RSI, MACD, Bollinger Bands, ATR) to maximize PnL stability.
  * Optimized model hyperparameters using Optuna and applied time-series walk-forward validation, achieving a **best Alpha of 3.41** while significantly reducing Maximum Drawdown.

***

## Research Experience

### **Research Assistant** @ Human Machine Interaction Laboratory (HMI Lab), VNU-UET
*Nov 2024 – Jun 2026*

* **DiffME: Micro-Expression Spotting & Recognition** | *PyTorch, Diffusion Models, Mamba, Vision Transformers*
  * Developed a unified Spot-Then-Recognize (STR) framework combining a conditional diffusion-based denoiser with an L-layer Mamba stack to disentangle subtle local facial twitching from noise and capture long-range temporal dependencies.
  * Engineered a Soft Pseudo-Labeling Method (SPM) using adaptive Gaussian kernels centered at the apex frame to model the continuous intensity variations of the three-phase micro-expression (onset-apex-offset), mitigating quantization bias.
  * Designed dual task-specific heads: a Multi-Scale Deformable Spotting Head leveraging 1D deformable convolutions to handle temporally unaligned muscle jitter, and a Cross-Attentional Recognition Head to aggregate apex emotional frames.
  * Achieved new SOTA results on SAMM-LV and CAS(ME)³ benchmarks, boosting the overall STR analysis score by **41.5%** and **33.7%** respectively over previous baseline methods.
* **Reperio-rPPG: Remote Physiological Measurement** | *PyTorch, Swin Transformers, Graph Neural Networks*
  * Proposed a novel temporal graph learning framework combining a Swin Transformer backbone with a Relational Graph Convolutional Network (R-GCN) and a Graph Transformer to explicitly model the quasi-periodic structure and phase consistency of Blood Volume Pulse (BVP) signals.
  * Formulated a Temporal CutMix (TCM) augmentation strategy tailored for rPPG frequency domains to simulate realistic spectral leakage, integrating it with Normalized Difference Frames (NDF) and Multi-Scale Plane-Orthogonal-to-Skin (MPOS) features.
  * Benchmarked extensive intra- and cross-dataset scenarios on PURE, UBFC-rPPG, and MMPD datasets, demonstrating extreme robustness under challenging motion (rotation, talking, walking) and varied illumination conditions.
  * Optimized the architecture to maintain a lightweight footprint of only **6.63M parameters** and **66.31 GMACs**, enabling real-time inference with a single-sample forward pass of **93.22 ms** on commodity GPU hardware.

***

## Publications

1. **Pham Ngoc Thach Ha**, Luu Tu Nguyen, Le Thanh Ha, Thi Duyen Ngo. **"DiffME: A Diffusion-based Unified Framework with Soft Pseudo-Labeling for Micro-Expression Spotting and Recognition."** *CVPR 2026 Workshop on Subtle Visual Computing.*
2. Ba-Thinh Nguyen, **Thach-Ha Ngoc Pham**, Hoang-Long Duc Nguyen, Thi-Duyen Ngo, Thanh-Ha Le. **"Reperio-rPPG: Relational Graph Networks for Periodicity Learning in Remote Physiological Measurement."** *Journal of Visual Communication and Image Representation (JVCI).*
