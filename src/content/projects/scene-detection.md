---
title: "Lecture video scene detection"
description: "Finding key frames in lecture videos for accessibility."
dateLabel: "Sep 2024 – May 2025 · Research team of five"
order: 4
repoURL: "https://github.com/sbaek21/Accessibility-AI-and-Video"
posterURL: "/files/ISUR%20Research%20Poster%20CS%20STARS.pdf"
---

**Python, OpenCV, TensorFlow/Keras (VGG16), Jupyter**

Lecture videos are hard to use for students who need, or prefer, something to read. Our goal was to pick the frames that best represent a lecture, so the video can become a short PDF without repeated pages.

Comparing pixels or extracted text is not enough. Handwritten notes, highlights, and scrolling all change the picture gradually, without starting a new scene. Our work builds on the scene detection used in ClassTranscribe, the university's lecture video platform, and was advised by Professor Lawrence Angrave.

## Approach

![The team's pipeline: split the video into frames, filter out scrolling, then handle annotations](/images/scene-detection-pipeline.png)

1. **Split the video** into frames and predict where scenes change.
2. **Handle scrolling** with optical flow, which tracks how content moves between frames.
3. **Handle annotations** by masking each frame and subtracting neighboring frames, so only new content remains. My teammates led this part.

## My contributions

- **Scene segmentation:** sampled one frame per second, turned each frame into features with a VGG16 network pretrained on ImageNet, and started a new group when the distance between neighboring frames passed a threshold. This compares what a frame shows rather than individual pixels.
- **Scrolling detection:** with a teammate, compared Lucas-Kanade and Farneback optical flow and used Farneback to measure vertical motion inside each group of similar frames.
- **Motion score:** we weighted vertical motion by how much of the screen was moving. Slow scrolling moves most of the screen, while jitter affects only small areas, so the score helps tell them apart.
- **Labeling tool:** built an interactive notebook that shows two consecutive samples, records whether the scene changed, and saves the answers to CSV.

## Outcome

- The team labeled 11 lecture videos, about 5.5 hours, by hand.
- Adding optical flow reduced false scene changes from scrolling compared with the CNN alone, though results varied by video. We checked this by eye and did not run a full quantitative evaluation.
- Very slow or very fast scrolling was still hard to detect. Combining all the methods into one pipeline was left as future work.

We presented this work at the Undergraduate Research Symposium. There is also a [separate poster on the optical flow work](/files/URS_Research_poster.pdf).
