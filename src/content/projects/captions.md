---
title: 长音频中文字幕
summary: 长音频自动切片、Whisper 转录并翻译生成中文 ASS 字幕的自用流水线，适合处理数小时的音视频。
stack:
  - Python
  - Whisper
  - ASS
status: 自用工具
order: 7
---

将数小时的长音频按时长切片，经 Whisper 转录后再批量翻译，最终生成带描边和阴影样式的中文 ASS 字幕文件，方便在本地播放器里直接加载观看。
