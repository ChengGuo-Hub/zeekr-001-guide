# 极氪 001 购车全攻略网页（静态公网发布包）

本目录为纯静态零构建依赖的响应式网页（`index.html` + `styles.css` + `app.js` + `assets/`），兼容 PC 与手机端微信/小红书内浏览，可直接发布到任意静态网站托管平台供所有人访问。

## 一键公网发布方式（推荐 3 种）

### 方式 1：EdgeOne Pages / Cloudflare Pages / Netlify Drop（最简单，10 秒上线）
- **Netlify Drop（免命令行）**：打开 [https://app.netlify.com/drop](https://app.netlify.com/drop)，将整个 `E:\AI\Car` 文件夹直接拖入网页，几秒钟即生成永久免费 `https://xxx.netlify.app` 公网访问链接。
- **Cloudflare Pages**：登录 Cloudflare Dashboard → Workers & Pages → 创建 Pages → Direct Upload（直接上传 `E:\AI\Car` 文件夹）即可获得全球 CDN 加速的 `https://xxx.pages.dev` 链接（支持绑定自定义域名）。
- **腾讯 EdgeOne Pages（国内访问极快）**：登录 EdgeOne Pages → 直接上传静态目录即可生成国内高速访问链接。

### 方式 2：Vercel CLI 一键部署
在 `E:\AI\Car` 目录下执行：
```powershell
npx vercel --prod
```
按提示完成一次登录授权，15 秒内即生成全球可访问的 `https://xxx.vercel.app` 链接。

### 方式 3：GitHub Pages 自动部署（已内置 Workflow）
1. 在 GitHub 新建一个公开仓库（如 `zeekr-001-guide`）。
2. 在 `E:\AI\Car` 目录执行：
   ```powershell
   git init
   git add .
   git commit -m "发布极氪001购车全攻略网页"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/zeekr-001-guide.git
   git push -u origin main
   ```
3. 在仓库 `Settings → Pages → Source` 选择 **GitHub Actions**，等待 30 秒即可通过 `https://<你的用户名>.github.io/zeekr-001-guide/` 公开访问。

## 本地预览
```powershell
npx serve .
```
或使用 Python：
```powershell
python -m http.server 8080
```
浏览器打开 `http://localhost:8080` 即可预览完整体验。
