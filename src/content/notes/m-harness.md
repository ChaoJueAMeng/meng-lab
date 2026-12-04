---
title: 给 Agent 写文件之前，先挡住工作区里的 .env
description: 写 M-harness 时的安全边界笔记：快照回滚、高危命令拦截，以及为什么要防着工作区里的 .env。
pubDate: 2026-09-20
tags:
  - Agent
  - Java
project: m-harness
---

本地 Coding Agent 一旦能改文件、跑命令，最怕的不是它写错一行代码，而是你不知道它改了什么，以及它会不会被眼前这个仓库里的内容带着走。

所以 M-harness 把边界都写在工具层外面：Ask 模式只读；Agent 真正改动工作区前先自动拍快照——目录里已有 `.git` 就写入仓库的 ref，否则存进 `~/.m-harness/checkpoints/`，不会擅自在用户目录执行 `git init`。至于 `git push --force`、`git reset --hard` 这类高危命令则直接硬拦截，就算开了自动批准也绕不过去。

配置加载上我也踩过坑。API Key 原本就是全局的，放在用户目录的 `.env` 里；如果允许工作区里的 `.env` 覆盖 `M_HARNESS_BASE_URL`，那只要打开一个恶意仓库，Key 就可能被转发到别人的服务器。所以现在改成只有全局配置和环境变量都没提供 Key 时，才会回退去读工作区里的 `.env`。

折腾完这些最大的体会是：工作区里的说明文档和配置文件本质上都是不可信输入，Agent 的权限边界必须在代码里写死，不能指望靠提示词守住。
