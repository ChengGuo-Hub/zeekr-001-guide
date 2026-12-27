# 项目协作约束

## 线上访问地址与双端自动部署
- **首选公网访问地址（对外分享优先给这个）**：`https://zeeker001-waitingnews.top/`（注意拼写为 `zeeker`，非 `zeekr`）
  - **托管平台**：腾讯云 EdgeOne Makers（Pages 免费版），已关联本 GitHub 仓库 `ChengGuo-Hub/zeekr-001-guide` 的 `main` 分支，支持 `git push` 自动触发部署（纯静态 `Other` 预设、根目录 `./`、构建/安装命令留空，约 15–20 秒完成上线）。
  - **网络与证书**：加速区域为 **全球可用区（不含中国大陆）**（免 ICP 备案，走腾讯云香港/亚太节点，专门用于解决国内酒店/公司 Wi-Fi 访问 `*.github.io` 触发 `ERR_CONNECTION_RESET` 的问题）；DNS 托管在腾讯云 DNSPod（`@` CNAME 指向 EdgeOne）；EdgeOne 免费 HTTPS 证书已生效并自动续签（`Cache-Control: public, must-revalidate, max-age=0`）。
- **备用公网访问地址**：`https://chengguo-hub.github.io/zeekr-001-guide/`（GitHub Pages，由 `.github/workflows/deploy.yml` 自动部署）。
- **发布核验与回复交付**：每次推送 `main` 后，双端均会自动同步；线上核验与回复用户时**优先提供 `https://zeeker001-waitingnews.top/?v=YYYYMMDDNN`**（必要时可附带 GitHub Pages 备用链接）。

## 自动提交与推送规则
- 在本仓库（`E:\AI\Car`）完成任何文件修改并确认无误后，**直接执行 `git add`、`git commit`（使用清晰的中文提交说明）并 `git push origin main`**，以自动同步更新线上页面（GitHub Pages + EdgeOne Makers 双端同步），**无需再向用户询问确认**。
- 仅在遇到冲突、推送失败或破坏性操作（如强制覆盖历史、删除重要文件）时才暂停并汇报。
