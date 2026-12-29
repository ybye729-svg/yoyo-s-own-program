# yoyo｜个人网站

个人网站项目：基于Framer，本地化所有资源与脚本，内容为个人作品集。

## 目录结构

```
.
├── index.html          # 首页
├── about/index.html    # 关于我
├── work/index.html     # 案例总览
├── journal/index.html  # 笔记列表及文章
├── framer/index.html
├── contact/index.html
├── assets/             # 图片、字体、音频、视频、JS 模块等静态资源
└── server.py           # 本地预览服务器（支持无后缀路径）
```

## 本地预览

```bash
python3 server.py
# 打开 http://127.0.0.1:8766
```

## 部署

纯静态站点，可直接部署到 GitHub Pages、Vercel、Netlify 等静态托管服务。

## 在线预览

GitHub Pages：https://ybye729-svg.github.io/yoyo-s-own-program/
