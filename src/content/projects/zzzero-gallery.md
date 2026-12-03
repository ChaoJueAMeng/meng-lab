---
title: 绝区零画廊
summary: 基于 Three.js 与 Cloudflare R2 的四角色 3D 动能圆柱画廊。支持 18 图滑动窗口贴图、运行时缩略与视频抽帧预览，点击进入沉浸式灯箱浏览。
stack:
  - React
  - Three.js
  - Cloudflare Workers
  - R2
status: 已上线
href: https://zzz.icue.fyi
readme: private
order: 3
featured: true
---

# 绝区零画廊

面向四位角色图库打造的 3D 动能圆柱画廊，将多组 Cloudflare R2 媒体资源接入 Three.js 旋转圆柱与深色灯箱舞台。支持 URL 查询参数直链同步（`?char=&img=`）、快捷键切换与桌面/移动端双端手势交互。

线上访问：**[https://zzz.icue.fyi](https://zzz.icue.fyi)**

## 交互与浏览体验

- **3D 动能圆柱主舞台**：将当前批次作品拼合成圆柱贴图并搭配下方跑马灯环，支持单指/左键惯性拨动与轻点直达；切换角色或换批时保留旧贴图并以 `0.75s` 交叉淡入过渡，不打断当前转速。
- **沉浸式大图与视频灯箱**：点击作品后暂停圆柱 WebGL 渲染，进入居中堆叠卡片舞台；图片支持「完整适应 / 铺满卡片」与点击缩放，视频支持直接播放与全屏原画无缝续播，并可通过方向键、滚轮或触屏滑动翻页。
- **控制抽屉与移动端适配**：深色毛玻璃控制面板可调节自动轮换开关、换批间隔及圆柱/跑马灯倍率转速；移动端支持从虚拟化底栏拉起瀑布流图库，或一键切换沉浸视图。

## 媒体管线与边缘架构

- **前端与 Worker 同仓协同**：基于 React 19、Tailwind CSS v4 与 Three.js，通过 `@cloudflare/vite-plugin` 打包为 Workers Static Assets，利用 `run_worker_first` 将 `/api/*`、`/media/*`、`/thumb/*` 交给 Worker 处理，前端静态路由走边缘 SPA 分发。
- **18 张滑动窗口与渐进升清**：面对大量高清图库按 18 张为一批做滑动窗口贴图并预取下一批；圆柱、跑马灯与缩略条默认使用轻量缩略图，灯箱开启后按「已缓存缩略图 → 大静帧 → 原图」渐进加载，兼顾首屏速度与原画清晰度。
- **运行时缩略、视频抽帧与流式回退**：图片与 GIF 通过 Cloudflare Image Resizing 抽取首帧并压缩为 WebP（同时兼容预生成缩略图）；无预生成缩略的视频在客户端按并发队列抽取并共享帧缓存；媒体原件优先直连公开对象域，失败时平滑回退至支持 `HEAD`、HTTP `Range` 分段播放与 CORS 的同源代理端点。
