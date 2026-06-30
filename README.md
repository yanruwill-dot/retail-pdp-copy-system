# 零售详情页文案生成系统

这是一个零售详情页文案生成系统原型，包含工作台、临时商品详情页、详情页页面和小红书种草图页面。

## 页面

- `/`：文案生成工作台
- `/site`：图片入口商品详情页
- `/detail`：电商详情页
- `/xhs`：小红书种草图

## 本地运行

```bash
npm install
npm run dev -- --port 5176
```

## GitHub Pages

发布版本构建在 `docs/` 目录：

```bash
npm run build:pages
```

GitHub Pages 选择 `main` 分支的 `/docs` 目录即可公开访问。
