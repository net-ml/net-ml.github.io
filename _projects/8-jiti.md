---
layout: page
title: JITI
description: Dynamic model serving for just-in-time traffic inference
img: assets/img/jiti-thumb.png
importance: 8
category: Dynamic Model Execution
github: https://github.com/noise-lab/JITI
---

![JITI](/assets/img/jiti.png){:class="img-fluid rounded z-depth-1"}

## Overview

JITI (Just-in-Time Traffic Inference) is a model serving system for fast and accurate network traffic inference in machine learning pipelines that operate on raw packet captures. Offline, JITI builds a curated pool of trained models with varied feature and performance requirements; online, an adaptive scheduler selects the model from the pool that offers the highest accuracy-to-efficiency ratio within system resource limits. JITI appeared at ACM CoNEXT 2025; an earlier version of this work was circulated as AC-DC (Adaptive Ensemble Classification for Network Traffic Identification).

## The Problem

Network traffic classifiers face a fundamental trade-off:
- **Flow-based classifiers** using pre-computed statistics are fast but less accurate
- **Packet-capture classifiers** are more accurate but slower and memory-intensive

Existing approaches commit to a single classification method, forcing operators to choose between accuracy and efficiency.

## What JITI Does

- **Adaptive Scheduling**: Dynamically tracks system memory availability and incoming traffic rates
- **Intelligent Classifier Selection**: Determines the optimal classifier and batch size based on current constraints
- **Ensemble Approach**: Maintains a pool of classifiers with different performance characteristics
- **Real-time Adaptation**: Switches between classifiers as system conditions change

## Key Features

1. **Dynamic Resource Management**: Monitors memory and CPU availability in real-time
2. **Performance Optimization**: Selects the best classifier for current system state
3. **Traffic-Aware Processing**: Adapts to varying network traffic loads
4. **Batch Size Optimization**: Adjusts processing batch sizes to maximize throughput

## Use Cases

- Network traffic prioritization
- Anomaly detection
- Service identification
- Real-time traffic classification under resource constraints

## Results

Using traffic application inference as an example task:

- **18% improvement** in inference performance over flow-statistics-based methods
- **Comparable accuracy** to state-of-the-art packet-capture-based methods (worst-case drop in F1-Score of only 12.3%)
- **~127x reduction** in average inference decision time relative to packet-capture-based methods

## Resources

- [Paper (ACM CoNEXT 2025)](https://doi.org/10.1145/3768992)
- [arXiv Paper](https://arxiv.org/abs/2302.11718)
- [GitHub Repository](https://github.com/noise-lab/JITI)

## Citation

```bibtex
@article{jiang2025jiti,
  title={JITI: Dynamic Model Serving for Just-in-Time Traffic Inference},
  author={Jiang, Xi and Liu, Shinan and Naama, Saloua and Bronzino, Francesco and Schmitt, Paul and Feamster, Nick},
  journal={Proceedings of the ACM on Networking (CoNEXT)},
  year={2025},
  doi={10.1145/3768992}
}
```
