# 每日自动刷新数据规范（`data/live-data.json`）

本文件用于指导每日定时任务自动核验全网最新信息，并更新 [live-data.json](file:///E:/AI/Car/data/live-data.json)，以保证线上极氪 001 购车攻略页面始终保持最新状态。

## 每日检查项（按顺序联网核验）

1. **2027款极氪 001 官方售价与上市动态**
   - 检查是否已正式公布 2027款 Max / Ultra / Ultra+ 指导价、103度麒麟电池选装价、蝙蝠侠限量套装（标准版 / Plus 版）选装价以及 KW 绞牙/自动门/星空顶实际选装价。
   - 一旦 2027年1月8日（或提前）正式公布价格：
     - 将 `meta.priceStatus` 改为 `"official_released"`，`meta.priceStatusLabel` 改为 `"正式上市已开售 · 官方首发价已同步"`。
     - 将 `model2027.pricingPublished` 改为 `true`。
     - 将 `model2027.trims[*].officialPrice`、`batteryOptions[1].officialPrice`、`batmanPackages[*].officialPrice` 更新为官方实价（同时同步更新 `estPrice` 保持一致），并把最新大定限时权益（如官方尾款立减、选装限免、金融贴息）写入 `model2027.presaleBenefit` 与 `newsFeed` 置顶。
   - 若有新曝光的配置、颜色、大定/直播时间调整，同步更新 `schedule` 与 `newsFeed`。

2. **国家购置税与 2027 以旧换新国补政策**
   - 核查国家发改委、财政部、商务部关于 **2027年新能源汽车以旧换新（置换/报废）国补** 最新比例与封顶额。
   - 若 2027年新细则发布，立即更新 `policies.nationalRates`、`policies.nationalSubsidyNote` 及 `app.js` 对应提示文案（如比例/封顶变化）。

3. **地方区补 & 市级新购补贴（按当前日期核验有效性）**
   - 核查杭州、成都、深圳、广州、西安、北京、上海、苏州等重点城市当前仍在有效期内的购车区补 / 市补消费券。
   - 剔除已截止且未续期的补贴，新增最新官宣且附带真实官方链接的补贴政策（可更新 `app.js` 中的 `DISTRICT_SUBSIDIES` / `NEW_BUY_REGIONS` 并在 `live-data.json` 记录 `policyLastChecked`）。

4. **新能源车险行情与极氪官方金融政策**
   - 核查新能源商业险基准费率是否有明显政策调整，以及极氪官方最新金融方案（如 2年0息 / 贷5年免2年 / 年费率变化）。

5. **提交与自动部署**
   - 更新 `meta.lastUpdated`、`meta.lastUpdatedTime`、`policies.policyLastChecked`、`policies.insuranceLastChecked`。
   - 遵守仓库根目录 [AGENTS.md](file:///E:/AI/Car/AGENTS.md)：直接 `git add`、`git commit`（清晰中文说明当日刷新结果）并 `git push origin main`。
   - 如当日全网核验无实质数据变动，仅在必要时更新 `meta.lastUpdated` / `meta.lastUpdatedTime`（或在“今日无变化”时按需刷新时间戳以体现每日巡检记录）。
