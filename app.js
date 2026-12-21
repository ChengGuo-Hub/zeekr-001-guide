/* =====================================================================
   极氪 001 购车全攻略 — 交互逻辑、倒计时、购置税/金融精算、城市车险定位
   ===================================================================== */

(() => {
  "use strict";

  // 2026款极氪 001 官方及汽车媒体实拍原图图集（全部为真实拍摄原图，非 AI 生成）
  const HERO_GALLERY = [
    {
      src: "assets/zeekr26-5th-front.jpg",
      short: "5周年官图",
      caption: "2026款 极氪 001 五周年纪念版 · 冰川银官方棚拍原图",
      badge: "官方原图"
    },
    {
      src: "assets/zeekr26-ext-front.jpg",
      short: "26款前脸",
      caption: "2026款 焕新极氪 001 · 星际紫前45°户外实拍原图（来源：新出行）",
      badge: "26款实拍"
    },
    {
      src: "assets/zeekr26-ext-side.jpg",
      short: "26款侧颜",
      caption: "2026款 焕新极氪 001 · 暗夜紫猎装侧面与22寸轮毂实拍（来源：新出行）",
      badge: "26款实拍"
    },
    {
      src: "assets/zeekr26-interior.jpg",
      short: "26款座舱",
      caption: "2026款 焕新极氪 001 · 全新豪华座舱与向日葵中控屏实拍（来源：新出行）",
      badge: "26款内饰"
    },
    {
      src: "assets/zeekr26-5th-rear.jpg",
      short: "5周年车尾",
      caption: "2026款 极氪 001 五周年纪念版 · 碳纤维尾翼与贯穿尾灯官方原图",
      badge: "官方原图"
    },
    {
      src: "assets/zeekr26-5th-interior.jpg",
      short: "黑曜红内饰",
      caption: "2026款 极氪 001 五周年纪念版 · 黑曜红 FR-LINE 性能座舱官方原图",
      badge: "官方原图"
    }
  ];

  // ------------------------------------------------------------------
  // 1. 核心数据模型（2026款往年指导价 + 2027款预估价 + 五款车型配置）
  // ------------------------------------------------------------------
  const TRIMS = [
    {
      id: "95awd",
      shortName: "95四驱 Max",
      fullName: "95度四驱 Max 版",
      badge: "12C 超快充 · 四驱入门",
      featured: false,
      special: false,
      oldPrice: 269800,
      estPrice: 269800,
      estRange: "25.98 – 26.98万",
      summary: "95度神盾金砖电池 · 双电机 925马力 · 7分钟补能",
      highlights: [
        "95kWh 磷酸铁锂神盾金砖电池（12C 超充）",
        "双电机四驱 680kW / 925马力 · 约3.08s 破百",
        "CLTC 续航 710km · 标配 CCD 电磁减振",
        "192线激光雷达 + Thor-U 700TOPS 智驾"
      ],
      standardOptions: []
    },
    {
      id: "103rwd",
      shortName: "103后驱 Max",
      fullName: "103度后驱 Max 版",
      badge: "810km 最长续航",
      featured: false,
      special: false,
      oldPrice: 269800,
      estPrice: 269800,
      estRange: "25.98 – 26.98万",
      summary: "103度麒麟三元锂 · 370kW 后驱 · 长途务实首选",
      highlights: [
        "103kWh 宁德时代麒麟三元锂（6C 超充）",
        "后置单电机 370kW / 503马力 · 4.98s 破百",
        "CLTC 续航 810km（全系最长）",
        "2027款申报另传推磷酸铁锂后驱下探25万级"
      ],
      standardOptions: []
    },
    {
      id: "103awd",
      shortName: "103四驱 Ultra",
      fullName: "103度四驱 Ultra 版",
      badge: "销量均衡甜点",
      featured: true,
      special: false,
      oldPrice: 299800,
      estPrice: 299800,
      estRange: "28.98 – 29.98万",
      summary: "103度大电池 + 双腔空悬 + 925马力四驱",
      highlights: [
        "103kWh 麒麟三元锂 · CLTC 续航 762km",
        "双电机四驱 925马力 · 零百加速 2.83s",
        "标配闭式双腔空气悬架 + CCD + 魔毯悬架",
        "标配 21 英寸运动大轮毂与高阶舒适配置"
      ],
      standardOptions: []
    },
    {
      id: "103ultraplus",
      shortName: "顶配 Ultra+",
      fullName: "103度四驱 Ultra+ 版（常规顶配）",
      badge: "豪华科技拉满",
      featured: false,
      special: false,
      oldPrice: 329800,
      estPrice: 329800,
      estRange: "31.98 – 32.98万",
      summary: "标配自动门 + 浩瀚星空顶 + 后排 2K 娱乐屏",
      highlights: [
        "103kWh 麒麟三元锂 + 双腔空悬魔毯 + 2.83s 四驱",
        "标配智能感应自动门（4门无框 + 脚踢尾门）",
        "标配浩瀚星空顶（LV 分区调光天幕）",
        "标配 8 英寸 2K 后排娱乐控制屏与旗舰音响"
      ],
      standardOptions: ["autoDoor", "skyRoof"]
    },
    {
      id: "anniv5",
      shortName: "5周年纪念版",
      fullName: "103度四驱 5周年纪念版（限量顶配）",
      badge: "001 FR 性能图腾",
      featured: false,
      special: true,
      oldPrice: 365000,
      estPrice: 365000,
      estRange: "官方限量价 36.50万",
      summary: "原厂 KW 绞牙避震 + 碳纤维套件 + Brembo 六活塞",
      highlights: [
        "原厂标配 001 FR 同款 KW 高性能可调绞牙避震",
        "22英寸暗影黑锻造轮毂 + P ZERO + Brembo 六活塞红卡钳",
        "专属冰川银黑撞顶 + 碳纤维风刀/尾翼 + 黑曜红麂皮内饰",
        "搭载极氪赛道软件 + 4680W 音响 + 自动感应门"
      ],
      standardOptions: ["wheel22", "caliper", "autoDoor"]
    }
  ];

  // 配置对比表数据
  const SPEC_ROWS = [
    { group: "三电架构与补能效率", category: "power" },
    {
      label: "高压架构与快充",
      category: "power",
      diff: false,
      values: [
        "全栈 900V（2027款全系标配兆瓦智充）",
        "全栈 900V（2027款全系标配兆瓦智充）",
        "全栈 900V（2027款全系标配兆瓦智充）",
        "全栈 900V（2027款全系标配兆瓦智充）",
        "全栈 900V（峰值电压 924V）"
      ]
    },
    {
      label: "电池容量与类型",
      category: "power",
      diff: true,
      values: [
        "95kWh 神盾金砖（磷酸铁锂）",
        "103kWh 宁德时代麒麟（三元锂）",
        "103kWh 宁德时代麒麟（三元锂）",
        "103kWh 宁德时代麒麟（三元锂）",
        "103kWh 宁德时代麒麟（三元锂）"
      ]
    },
    {
      label: "峰值补能（10%-80%）",
      category: "power",
      diff: true,
      values: [
        "12C 超充（2026款约7分钟 / 2027款兆瓦最快5.5分钟）",
        "6C 超充（约10分钟 / 2027款兆瓦升级）",
        "6C 超充（约10分钟 / 2027款兆瓦升级）",
        "6C 超充（约10分钟 / 2027款兆瓦升级）",
        "6C 超充（最快约 10 分钟）"
      ]
    },
    {
      label: "CLTC 综合续航",
      category: "power",
      diff: true,
      values: [
        "710 km",
        "810 km（全系最长）",
        "762 km",
        "730 km",
        "680 km（22寸锻造性能胎）"
      ],
      highlightIdx: [1]
    },
    {
      label: "驱动与综合功率",
      category: "power",
      diff: true,
      values: [
        "双电机四驱 · 680kW（925马力）",
        "后置单电机 · 370kW（503马力）",
        "双电机四驱 · 680kW（925马力）",
        "双电机四驱 · 680kW（925马力）",
        "高性能双碳化硅四驱 · 680kW（925马力）"
      ]
    },
    {
      label: "0-100km/h 加速",
      category: "power",
      diff: true,
      values: [
        "约 3.08 秒",
        "4.98 秒",
        "2.83 秒",
        "2.83 秒",
        "2.91 秒（极速 280km/h）"
      ],
      highlightIdx: [2, 3]
    },

    { group: "底盘操控与辅助驾驶", category: "chassis" },
    {
      label: "悬架与减振系统",
      category: "chassis",
      diff: true,
      values: [
        "螺旋弹簧 + CCD 电磁减振",
        "螺旋弹簧 + CCD 电磁减振",
        "闭式双腔空气悬架 + CCD + 魔毯",
        "闭式双腔空气悬架 + CCD + 魔毯",
        "原厂 001 FR 同款 KW 可调绞牙避震（16段回弹/12段压缩/35mm高度）"
      ],
      highlightIdx: [2, 3],
      goldIdx: [4]
    },
    {
      label: "轮毂与制动卡钳",
      category: "chassis",
      diff: true,
      values: [
        "标配 19/21 寸（可选 22 寸 + 卡钳）",
        "标配 19/21 寸（可选 22 寸 + 卡钳）",
        "标配 21 寸大轮毂（可选 22 寸）",
        "标配 21 寸运动轮毂（可选 22 寸）",
        "标配 22 寸暗影黑锻造轮毂 + P ZERO + Brembo 六活塞红卡钳"
      ],
      goldIdx: [4]
    },
    {
      label: "智能驾驶硬件",
      category: "chassis",
      diff: false,
      values: [
        "192线激光雷达 + 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7",
        "192线激光雷达 + 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7",
        "192线激光雷达 + 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7",
        "192线激光雷达 + 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7",
        "192线激光雷达 + 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7"
      ]
    },
    {
      label: "专属驾驶软件",
      category: "chassis",
      diff: true,
      values: [
        "标准多场景驾驶模式",
        "标准多场景驾驶模式",
        "标准 + 空悬越野/雪地模式",
        "标准 + 空悬越野/雪地模式",
        "001 FR 同源「极氪赛道」软件（竞速/自由漂移/AI教练）"
      ],
      goldIdx: [4]
    },

    { group: "豪华座舱与专属外观", category: "luxury" },
    {
      label: "智能感应自动门",
      category: "luxury",
      diff: true,
      values: [
        "选装（+¥16,000）",
        "选装（+¥16,000）",
        "选装（+¥16,000）",
        "原厂标配（4门无框+脚踢尾门）",
        "原厂标配（4门无框+脚踢尾门）"
      ],
      highlightIdx: [3, 4]
    },
    {
      label: "浩瀚星空顶 / 调光天幕",
      category: "luxury",
      diff: true,
      values: [
        "选装（+¥20,000）",
        "选装（+¥20,000）",
        "选装（+¥20,000）",
        "原厂标配（LV 分区调光星空顶）",
        "专属运动全景天幕（性能减重取向）"
      ],
      highlightIdx: [3]
    },
    {
      label: "座舱音响与按摩",
      category: "luxury",
      diff: true,
      values: [
        "4680W 海豚音剧院级音响 + 39.3寸 AR-HUD + NAPPA 真皮 3D 深层按摩 + 四门电吸门",
        "4680W 海豚音剧院级音响 + 39.3寸 AR-HUD + NAPPA 真皮 3D 深层按摩 + 四门电吸门",
        "4680W 海豚音剧院级音响 + 39.3寸 AR-HUD + NAPPA 真皮 3D 深层按摩 + 四门电吸门",
        "4680W 音响 + 向日葵中控屏 + 后排 8寸 2K 屏 + 电子防眩目外后视镜 + 3D 按摩",
        "4680W 星空音乐厅 + 后排 2K 屏 + 主驾主动侧翼 + 黑曜红麂皮座椅 3D 按摩"
      ],
      highlightIdx: [3, 4]
    },
    {
      label: "外观与内饰专属",
      category: "luxury",
      diff: true,
      values: [
        "标准猎装外观（2027款新增冰川灰内饰可选）",
        "标准猎装外观（2027款新增冰川灰内饰可选）",
        "标准猎装外观 + 可选黑化运动套件",
        "高定外观选配空间更大 + 豪华舒适氛围",
        "冰川银黑撞顶 + 红底车标 + 碳纤维风刀/尾翼 + 黑曜红麂皮内饰"
      ],
      goldIdx: [4]
    },
    {
      label: "核心推荐人群",
      category: "luxury",
      diff: true,
      values: [
        "预算卡27万内、看重四驱暴躁动力与极速补能",
        "高频高速长途通勤、追求全系最长 810km 续航",
        "既要双腔空悬质感又要四驱大电池的均衡首选",
        "一步到位家庭旗舰、喜欢自动门与星空顶仪式感",
        "硬核驾驶玩家、赛道发烧友与限量收藏党"
      ]
    }
  ];

  // 官方选装清单（参考极氪官网配置器）
  const OPTIONS = [
    {
      id: "paint",
      name: "个性化高定车漆",
      desc: "猎装绿/哑光岩灰/晨雾米等（限时活动常免费）",
      price: 6000,
      taxable: true
    },
    {
      id: "wheel22",
      name: "22英寸锻造运动轮毂",
      desc: "含高性能宽胎，操控与视觉张力显著提升",
      price: 14000,
      taxable: true
    },
    {
      id: "caliper",
      name: "Brembo 高性能制动卡钳",
      desc: "四活塞/六活塞性能卡钳与制动盘升级",
      price: 5000,
      taxable: true
    },
    {
      id: "autoDoor",
      name: "智能感应自动门套装",
      desc: "4门无框感应电动开合 + 脚踢感应尾门",
      price: 16000,
      taxable: true
    },
    {
      id: "skyRoof",
      name: "浩瀚星空顶套装",
      desc: "新一代 LV 分区智能调光天幕 + 星空氛围",
      price: 20000,
      taxable: true
    },
    {
      id: "towHook",
      name: "智能电动拖车钩套装",
      desc: "原厂隐藏式电动拖钩，合法 2 吨牵引资质",
      price: 7000,
      taxable: true
    },
    {
      id: "fridge",
      name: "智能冷暖恒温车载冰箱",
      desc: "6.8L 容量 / -6℃~50℃ / 支持 App 离车控温",
      price: 2999,
      taxable: true
    },
    {
      id: "charger7kw",
      name: "7kW 极氪智能家充桩",
      desc: "含基础安装服务（单独开票，不计入整车购置税）",
      price: 2999,
      taxable: false
    }
  ];

  // 极氪官网主流金融政策方案
  const FINANCE_PLANS = [
    {
      id: "zero3",
      name: "官方 3年0息",
      tag: "最热门",
      desc: "首付 15% 起 · 36 期 0 利息，无手续费",
      minDownPct: 15,
      defaultDownPct: 20,
      years: 3,
      flatRate: 0,
      isCash: false,
      note: "极氪官网常见限时贴息方案：3年（36期）年费率 0%，折合真实年化 0%（部分期次与现金立减互斥）"
    },
    {
      id: "zero5",
      name: "官方 5年0息",
      tag: "限时贴息",
      desc: "首付 20% 起 · 60 期 0 利息，月供压力最小",
      minDownPct: 20,
      defaultDownPct: 20,
      years: 5,
      flatRate: 0,
      isCash: false,
      note: "极氪大促期常推 5年0息方案（首付通常 20% 起），往往与 1 万元尾款立减二选一"
    },
    {
      id: "low3",
      name: "3年超低息",
      tag: "费率 0.99%",
      desc: "首付 15% 起 · 年费率 0.99%（年化约 1.91%）",
      minDownPct: 15,
      defaultDownPct: 15,
      years: 3,
      flatRate: 0.99,
      isCash: false,
      note: "极氪官方低息方案：年费率 0.99%，折合真实年化利率约 1.91%，常可叠加现金补贴"
    },
    {
      id: "low5",
      name: "5年超低息",
      tag: "费率 1.99%",
      desc: "首付 15% 起 · 年费率 1.99%（年化约 3.80%）",
      minDownPct: 15,
      defaultDownPct: 15,
      years: 5,
      flatRate: 1.99,
      isCash: false,
      note: "极氪官网 5年超低息方案：年费率 1.99%，折合真实年化利率约 3.80%，满1-2年通常可提前结清"
    },
    {
      id: "low7",
      name: "7年超长低息",
      tag: "84期参考",
      desc: "首付 20% 起 · 参考前5年免息/后2年低息（折合均费率约 0.71%）",
      minDownPct: 20,
      defaultDownPct: 20,
      years: 7,
      flatRate: 0.71,
      isCash: false,
      note: "参考极氪阶段性 7 年超长分期（前5年0息+后2年2.5%费率，全周期等效年费率约0.71%，具体以当月合规开放政策为准）"
    },
    {
      id: "std",
      name: "标准分期贷",
      tag: "费率 2.99%",
      desc: "吉致金融/合作银行 · 1-5年任选，年费率 2.99%",
      minDownPct: 15,
      defaultDownPct: 20,
      years: 5,
      flatRate: 2.99,
      isCash: false,
      note: "极氪合作金融机构常规标准车贷：年费率 2.99%（折合年化约 5.47%~5.64%），支持自由调整期数与费率"
    },
    {
      id: "cash",
      name: "全款购车",
      tag: "0 利息",
      desc: "一次性结清车款，无分期利息与抵押手续",
      minDownPct: 100,
      defaultDownPct: 100,
      years: 0,
      flatRate: 0,
      isCash: true,
      note: "全款购车无贷款利息，落地价即全车款 + 减半购置税 + 首年保险 + 可选延保/家充桩"
    }
  ];

  // 全国 36 城极氪 001 首年参考保险价（含 950 元交强险 + 200万/300万三者 + 车损险）
  // 未查到时严格按 杭州 8500 计算并备注！
  const CITY_INSURANCE = [
    { key: "hangzhou", name: "杭州", province: "浙江", price: 8500, aliases: ["hangzhou", "杭州", "杭州市"] },
    { key: "beijing", name: "北京", province: "北京", price: 8800, aliases: ["beijing", "北京", "北京市"] },
    { key: "shanghai", name: "上海", province: "上海", price: 8500, aliases: ["shanghai", "上海", "上海市"] },
    { key: "shenzhen", name: "深圳", province: "广东", price: 8600, aliases: ["shenzhen", "深圳", "深圳市"] },
    { key: "guangzhou", name: "广州", province: "广东", price: 8200, aliases: ["guangzhou", "广州", "广州市"] },
    { key: "ningbo", name: "宁波", province: "浙江", price: 7800, aliases: ["ningbo", "宁波", "宁波市"] },
    { key: "wenzhou", name: "温州", province: "浙江", price: 7900, aliases: ["wenzhou", "温州", "温州市"] },
    { key: "jiaxing", name: "嘉兴", province: "浙江", price: 7700, aliases: ["jiaxing", "嘉兴", "嘉兴市"] },
    { key: "nanjing", name: "南京", province: "江苏", price: 7400, aliases: ["nanjing", "南京", "南京市"] },
    { key: "suzhou", name: "苏州", province: "江苏", price: 7500, aliases: ["suzhou", "苏州", "苏州市"] },
    { key: "wuxi", name: "无锡", province: "江苏", price: 7300, aliases: ["wuxi", "无锡", "无锡市"] },
    { key: "changzhou", name: "常州", province: "江苏", price: 7200, aliases: ["changzhou", "常州", "常州市"] },
    { key: "chengdu", name: "成都", province: "四川", price: 7200, aliases: ["chengdu", "成都", "成都市"] },
    { key: "chongqing", name: "重庆", province: "重庆", price: 7100, aliases: ["chongqing", "重庆", "重庆市"] },
    { key: "wuhan", name: "武汉", province: "湖北", price: 7200, aliases: ["wuhan", "武汉", "武汉市"] },
    { key: "changsha", name: "长沙", province: "湖南", price: 7000, aliases: ["changsha", "长沙", "长沙市"] },
    { key: "xian", name: "西安", province: "陕西", price: 7000, aliases: ["xian", "xi'an", "西安", "西安市"] },
    { key: "zhengzhou", name: "郑州", province: "河南", price: 6900, aliases: ["zhengzhou", "郑州", "郑州市"] },
    { key: "tianjin", name: "天津", province: "天津", price: 7600, aliases: ["tianjin", "天津", "天津市"] },
    { key: "qingdao", name: "青岛", province: "山东", price: 7100, aliases: ["qingdao", "青岛", "青岛市"] },
    { key: "jinan", name: "济南", province: "山东", price: 7000, aliases: ["jinan", "济南", "济南市"] },
    { key: "hefei", name: "合肥", province: "安徽", price: 6900, aliases: ["hefei", "合肥", "合肥市"] },
    { key: "xiamen", name: "厦门", province: "福建", price: 7300, aliases: ["xiamen", "厦门", "厦门市"] },
    { key: "fuzhou", name: "福州", province: "福建", price: 7200, aliases: ["fuzhou", "福州", "福州市"] },
    { key: "foshan", name: "佛山", province: "广东", price: 7600, aliases: ["foshan", "佛山", "佛山市"] },
    { key: "dongguan", name: "东莞", province: "广东", price: 7600, aliases: ["dongguan", "东莞", "东莞市"] },
    { key: "zhuhai", name: "珠海", province: "广东", price: 7500, aliases: ["zhuhai", "珠海", "珠海市"] },
    { key: "kunming", name: "昆明", province: "云南", price: 6800, aliases: ["kunming", "昆明", "昆明市"] },
    { key: "shenyang", name: "沈阳", province: "辽宁", price: 6900, aliases: ["shenyang", "沈阳", "沈阳市"] },
    { key: "dalian", name: "大连", province: "辽宁", price: 7100, aliases: ["dalian", "大连", "大连市"] },
    { key: "harbin", name: "哈尔滨", province: "黑龙江", price: 6800, aliases: ["harbin", "哈尔滨", "哈尔滨市"] },
    { key: "changchun", name: "长春", province: "吉林", price: 6800, aliases: ["changchun", "长春", "长春市"] },
    { key: "nanchang", name: "南昌", province: "江西", price: 6900, aliases: ["nanchang", "南昌", "南昌市"] },
    { key: "nanning", name: "南宁", province: "广西", price: 6800, aliases: ["nanning", "南宁", "南宁市"] },
    { key: "taiyuan", name: "太原", province: "山西", price: 6900, aliases: ["taiyuan", "太原", "太原市"] },
    { key: "shijiazhuang", name: "石家庄", province: "河北", price: 6900, aliases: ["shijiazhuang", "石家庄", "石家庄市"] }
  ];

  // 小红书高赞推荐配件清单（图片本身为超链接，直达小红书对应实拍原帖搜索）
  const ACCESSORIES = [
    {
      id: "mat",
      category: "protect",
      catLabel: "实用防护",
      title: "3W TPE 全包围专车脚垫 + 后备箱垫",
      stars: "★★★★★",
      price: "¥600 – ¥900",
      image: "assets/acc-mat.jpg",
      xhsKeyword: "极氪001 3W脚垫 实拍推荐",
      desc: "小红书呼声第一的闭眼入单品。专车开模不卡电门踏板，TPE 环保无异味，水枪一冲即净，也可加配可拆毯面兼顾脚感。",
      pitfall: "避坑：下单一定核对年款（24/25/26/27款滑轨有差异），别买劣质全包皮革丝圈。"
    },
    {
      id: "sunshade",
      category: "sun",
      catLabel: "防晒隔热",
      title: "冰晶 / 石墨烯物理天幕遮阳帘",
      stars: "★★★★★",
      price: "¥150 – ¥350",
      image: "assets/acc-sunshade.jpg",
      xhsKeyword: "极氪001 遮阳帘 实测推荐",
      desc: "极氪 001 大天幕夏日暴晒刚需！带银胶/石墨烯反射层的分段卡扣或推拉遮阳帘，物理隔热立降车顶烘烤感。",
      pitfall: "避坑：别买吸盘式软垫易晒掉，选购防塌腰记忆钢圈骨架款更服帖。"
    },
    {
      id: "storage",
      category: "storage",
      catLabel: "收纳舒适",
      title: "扶手箱植绒分层收纳盒 + 门把手暗格",
      stars: "★★★★★",
      price: "¥50 – ¥120",
      image: "assets/acc-storage.jpg",
      xhsKeyword: "极氪001 扶手箱储物盒 门把手收纳",
      desc: "治愈极氪 001 扶手箱太深像“无底洞”和原车镂空门把手漏东西的痛点，小物件分类放置、顺手拿取。",
      pitfall: "避坑：必选植绒内衬或硅胶材质，硬塑料盒过减速带容易产生共振异响。"
    },
    {
      id: "screen",
      category: "protect",
      catLabel: "实用防护",
      title: "AR 防反光中控大屏 + 仪表盘钢化膜",
      stars: "★★★★☆",
      price: "¥40 – ¥90",
      image: "assets/acc-screen.jpg",
      xhsKeyword: "极氪001 中控钢化膜 AR防反光",
      desc: "向日葵中控屏极易沾指纹，贴一片 AR 抗反光疏油层钢化膜，大晴天不反光刺眼，滑动顺滑度比裸屏更爽。",
      pitfall: "避坑：别贴过厚磨砂膜影响 2.5K 屏幕清晰度，选带定位框的 AR 高清膜一次贴成。"
    },
    {
      id: "tint",
      category: "sun",
      catLabel: "防晒隔热",
      title: "高隔热陶瓷前挡/侧窗太阳膜 + 天幕冰甲",
      stars: "★★★★★",
      price: "¥1,500 – ¥3,500",
      image: "assets/acc-tint.jpg",
      xhsKeyword: "极氪001 太阳膜 隔热膜 推荐避坑",
      desc: "无框车门+大面积玻璃必贴隔热膜。前挡选高透陶瓷膜（不挡 ETC/GPS 信号），侧后挡兼顾隔热与隐私防窥。",
      pitfall: "避坑：慎选廉价高金属膜干扰 5G/车机定位；无框车门贴完务必 3 天不升降窗。"
    },
    {
      id: "sill",
      category: "protect",
      catLabel: "实用防护",
      title: "碳纤纹/钛黑门槛防踢条 + 座椅背防踢垫",
      stars: "★★★★☆",
      price: "¥120 – ¥260",
      image: "assets/acc-sill.jpg",
      xhsKeyword: "极氪001 门槛条 防踢垫 推荐",
      desc: "猎装车坐姿偏低，上下车鞋底极易刮花门槛漆面与下门板，家里有娃或宠物更建议同步配后排座椅背防踢垫。",
      pitfall: "避坑：贴前用酒精脱脂擦净；尽量选不破线的无损款，避免影响整车质保。"
    },
    {
      id: "vtol",
      category: "outdoor",
      catLabel: "露营拓展",
      title: "3.3kW 户外露营外放电枪（带数显漏保）",
      stars: "★★★★☆",
      price: "¥180 – ¥350",
      image: "assets/acc-vtol.jpg",
      xhsKeyword: "极氪001 放电枪 露营 推荐",
      desc: "释放极氪 001 大电池的露营灵魂！接电磁炉、烧烤盘、咖啡机、投影仪一插即用，周末直接变身移动营地电站。",
      pitfall: "避坑：买大牌带独立开关+过载漏电保护+实时功率数显的 3.3kW 以上规格，安全第一。"
    },
    {
      id: "pillow",
      category: "storage",
      catLabel: "收纳舒适",
      title: "原车同色麂皮记忆棉头枕 + 后备箱侧边收纳",
      stars: "★★★★☆",
      price: "¥120 – ¥280",
      image: "assets/acc-pillow.jpg",
      xhsKeyword: "极氪001 头枕 后备箱收纳盒 推荐",
      desc: "运动一体式座椅长途颈部容易悬空，配原车同色翻毛皮/Nappa 皮薄款记忆棉头枕超解乏；后备箱侧凹储物盒完美藏杂物。",
      pitfall: "避坑：头枕千万别买太厚太硬的款，会向前顶头反而更累，选贴合颈窝的慢回弹款。"
    }
  ];

  // ------------------------------------------------------------------
  // 2. 应用状态
  // ------------------------------------------------------------------
  const state = {
    trimId: "95awd",
    basePrice: 269800,
    cashDiscount: 0,
    selectedOptions: new Set(),
    planId: "zero3",
    downPaymentPct: 20,
    loanYears: 3,
    flatRate: 0,
    cityKey: "hangzhou",
    cityDetected: false,
    cityFallback: true,
    detectedCityRaw: "",
    insurance: 8500,
    insuranceManual: false,
    includeWarranty: false,
    specCategory: "all",
    diffOnly: false,
    guideFilter: "all",
    accCategory: "all"
  };

  const WARRANTY_PRICE = 6988;

  // ------------------------------------------------------------------
  // 3. 工具函数
  // ------------------------------------------------------------------
  const fmtCurrency = (n) => "¥" + Math.round(n).toLocaleString("zh-CN");
  const fmtWan = (n) => (n / 10000).toFixed(2);

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg || "已复制到剪贴板");
    } catch {
      showToast("复制失败，请手动选中复制");
    }
  }

  /**
   * 2026-2027 新能源汽车购置税减半征收法定精算公式：
   * 全额税 = 开票价 / 1.13 * 10%
   * 减税额 = min(全额税 * 50%, 15000)
   * 应纳税额 = 全额税 - 减税额
   */
  function calcPurchaseTax(invoicePrice) {
    const safePrice = Math.max(0, invoicePrice);
    const fullTax = (safePrice / 1.13) * 0.1;
    const exempt = Math.min(fullTax * 0.5, 15000);
    const payable = Math.max(0, Math.round(fullTax - exempt));
    const overCap = safePrice > 339000;
    return {
      payable,
      exempt: Math.round(exempt),
      overCap
    };
  }

  /**
   * 牛顿迭代求解等额本息真实年化利率 (IRR)
   * 给定贷款本金 P、月供 M、期数 N，反推年化利率 APR = 12 * r
   */
  function solveExactIRR(principal, monthlyPay, months) {
    if (principal <= 0 || months <= 0) return 0;
    if (monthlyPay * months <= principal + 0.01) return 0;
    let r = ((monthlyPay * months - principal) / principal / (months / 12)) * 1.8 / 12;
    if (r <= 0.00001) r = 0.001;
    for (let i = 0; i < 40; i++) {
      const pow = Math.pow(1 + r, months);
      const f = principal * (r * pow) / (pow - 1) - monthlyPay;
      const denom = pow - 1;
      const df = principal * ((pow + months * r * Math.pow(1 + r, months - 1)) * denom - r * pow * months * Math.pow(1 + r, months - 1)) / (denom * denom);
      if (Math.abs(df) < 1e-12) break;
      const nextR = r - f / df;
      if (Math.abs(nextR - r) < 1e-9) {
        r = nextR;
        break;
      }
      r = Math.max(1e-7, nextR);
    }
    return r * 12 * 100; // 百分比
  }

  // ------------------------------------------------------------------
  // 4. 顶部双倒计时引擎（预售：2026-12-24 10:00｜正式上市：2027-01-08 19:30）
  // ------------------------------------------------------------------
  const PRESALE_TARGET = new Date("2026-12-24T10:00:00+08:00").getTime();
  const LAUNCH_TARGET = new Date("2027-01-08T19:30:00+08:00").getTime();

  function updateSingleCountdown(containerId, statusId, targetMs, doneText) {
    const box = document.getElementById(containerId);
    if (!box) return;
    const now = Date.now();
    const diff = targetMs - now;
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    if (diff <= 0) {
      box.querySelector('[data-unit="days"]').textContent = "00";
      box.querySelector('[data-unit="hours"]').textContent = "00";
      box.querySelector('[data-unit="minutes"]').textContent = "00";
      box.querySelector('[data-unit="seconds"]').textContent = "00";
      const st = document.getElementById(statusId);
      if (st) st.textContent = doneText;
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    box.querySelector('[data-unit="days"]').textContent = pad(days);
    box.querySelector('[data-unit="hours"]').textContent = pad(hours);
    box.querySelector('[data-unit="minutes"]').textContent = pad(minutes);
    box.querySelector('[data-unit="seconds"]').textContent = pad(seconds);
  }

  function startCountdowns() {
    const tick = () => {
      updateSingleCountdown(
        "presaleTimer",
        "presaleStatusText",
        PRESALE_TARGET,
        "🎉 2027款极氪 001 预售已正式开启！全国展车同步到店，欢迎核对最新预售价填入下方计算器"
      );
      updateSingleCountdown(
        "launchTimer",
        "launchStatusText",
        LAUNCH_TARGET,
        "🎉 2027款极氪 001 已正式上市并开启交付！请以官方公布指导价微调下方预算"
      );
    };
    tick();
    setInterval(tick, 1000);
  }

  // ------------------------------------------------------------------
  // 5. 渲染车价卡片 & 配置矩阵
  // ------------------------------------------------------------------
  function renderTrimCards() {
    const grid = document.getElementById("trimCardsGrid");
    if (!grid) return;
    grid.innerHTML = TRIMS.map((t) => {
      const tax = calcPurchaseTax(t.estPrice);
      const cls = [
        "trim-card",
        t.featured ? "is-featured" : "",
        t.special ? "is-special" : ""
      ].filter(Boolean).join(" ");
      return `
        <article class="${cls}">
          <div>
            <span class="trim-card-badge">${t.badge}</span>
            <h3>${t.shortName}</h3>
            <p class="trim-card-sub">${t.summary}</p>
            <div class="price-block">
              <div class="price-row-old">
                <span>${t.special ? "2026.04 官方指导价" : "2026款往年指导价"}</span>
                <span>¥${fmtWan(t.oldPrice)}万</span>
              </div>
              <div class="price-row-est">
                <span class="price-est-label">${t.special ? "典藏参考价" : "2027款预估价"}</span>
                <span class="price-est-val">${fmtWan(t.estPrice)}<small>万</small></span>
              </div>
              <div class="price-range-tip">预计区间：${t.estRange} · 减半购置税约 ${fmtCurrency(tax.payable)}</div>
            </div>
            <ul class="trim-specs-mini">
              ${t.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </div>
          <button type="button" class="trim-pick-btn" data-pick-trim="${t.id}">选这款测算落地价 →</button>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-pick-trim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectTrim(btn.dataset.pickTrim);
        document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
        showToast(`已切换计算器车型：${getCurrentTrim().fullName}`);
      });
    });
  }

  function renderSpecTable() {
    const tbody = document.getElementById("specTableBody");
    if (!tbody) return;
    const rowsHtml = [];

    for (const row of SPEC_ROWS) {
      if (state.specCategory !== "all" && row.category !== state.specCategory) continue;
      if (row.group) {
        rowsHtml.push(`<tr class="row-group"><td colspan="6">${row.group}</td></tr>`);
        continue;
      }
      if (state.diffOnly && !row.diff) continue;

      const tds = row.values.map((val, idx) => {
        let cellCls = "";
        if (row.goldIdx && row.goldIdx.includes(idx)) cellCls = "cell-gold";
        else if (row.highlightIdx && row.highlightIdx.includes(idx)) cellCls = "cell-highlight";
        return `<td class="${cellCls}">${val}</td>`;
      }).join("");

      rowsHtml.push(`
        <tr class="${row.diff ? "is-diff" : ""}">
          <td class="sticky-col">${row.diff ? '<span class="diff-dot" title="各版本存在差异"></span>' : ""}${row.label}</td>
          ${tds}
        </tr>
      `);
    }

    tbody.innerHTML = rowsHtml.join("");
  }

  // ------------------------------------------------------------------
  // 6. 渲染与更新计算器
  // ------------------------------------------------------------------
  function getCurrentTrim() {
    return TRIMS.find((t) => t.id === state.trimId) || TRIMS[0];
  }

  function getCurrentPlan() {
    return FINANCE_PLANS.find((p) => p.id === state.planId) || FINANCE_PLANS[0];
  }

  function selectTrim(trimId) {
    const trim = TRIMS.find((t) => t.id === trimId);
    if (!trim) return;
    state.trimId = trim.id;
    state.basePrice = trim.estPrice;

    // 清除已变更为原厂标配的选装
    trim.standardOptions.forEach((optId) => state.selectedOptions.delete(optId));

    const baseInput = document.getElementById("customBasePrice");
    if (baseInput) baseInput.value = String(state.basePrice);

    const refHint = document.getElementById("basePriceRefHint");
    if (refHint) {
      refHint.textContent = trim.special
        ? `2026年4月官方限量指导价：${fmtCurrency(trim.oldPrice)}（支持手动微调）`
        : `2026款往年指导价：${fmtCurrency(trim.oldPrice)}｜预估区间 ${trim.estRange}`;
    }

    renderCalcTrimSelector();
    renderOptionsGrid();
    recalculate();
  }

  function renderCalcTrimSelector() {
    const container = document.getElementById("calcTrimSelector");
    if (!container) return;
    container.innerHTML = TRIMS.map((t) => `
      <button type="button" class="trim-radio-btn ${t.id === state.trimId ? "active" : ""}" data-calc-trim="${t.id}">
        <strong>${t.shortName}</strong>
        <span>${fmtWan(t.estPrice)}万</span>
      </button>
    `).join("");

    container.querySelectorAll("[data-calc-trim]").forEach((btn) => {
      btn.addEventListener("click", () => selectTrim(btn.dataset.calcTrim));
    });
  }

  function renderOptionsGrid() {
    const container = document.getElementById("optionsGrid");
    if (!container) return;
    const trim = getCurrentTrim();

    container.innerHTML = OPTIONS.map((opt) => {
      const isStd = trim.standardOptions.includes(opt.id);
      const isChecked = isStd || state.selectedOptions.has(opt.id);
      const cls = [
        "option-item",
        isStd ? "is-standard" : "",
        !isStd && isChecked ? "is-selected" : ""
      ].filter(Boolean).join(" ");

      return `
        <label class="${cls}">
          <div class="opt-left">
            <input type="checkbox" data-opt-id="${opt.id}" ${isChecked ? "checked" : ""} ${isStd ? "disabled" : ""} />
            <div>
              <span class="opt-name">${opt.name}</span>
              <span class="opt-desc">${opt.desc}</span>
            </div>
          </div>
          <span class="opt-price">${isStd ? "已标配 ¥0" : "+" + fmtCurrency(opt.price)}</span>
        </label>
      `;
    }).join("");

    container.querySelectorAll("input[data-opt-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.optId;
        if (cb.checked) state.selectedOptions.add(id);
        else state.selectedOptions.delete(id);
        renderOptionsGrid();
        recalculate();
      });
    });
  }

  function renderFinancePlans() {
    const container = document.getElementById("financePlanGrid");
    if (!container) return;
    container.innerHTML = FINANCE_PLANS.map((p) => `
      <button type="button" class="plan-card ${p.id === state.planId ? "active" : ""}" data-plan-id="${p.id}">
        <div class="plan-card-top">
          <strong>${p.name}</strong>
          <span class="plan-tag">${p.tag}</span>
        </div>
        <p>${p.desc}</p>
      </button>
    `).join("");

    container.querySelectorAll("[data-plan-id]").forEach((btn) => {
      btn.addEventListener("click", () => applyFinancePlan(btn.dataset.planId));
    });
  }

  function applyFinancePlan(planId) {
    const plan = FINANCE_PLANS.find((p) => p.id === planId);
    if (!plan) return;
    state.planId = plan.id;
    state.flatRate = plan.flatRate;
    if (!plan.isCash) {
      state.loanYears = plan.years;
      if (state.downPaymentPct < plan.minDownPct || state.downPaymentPct === 100) {
        state.downPaymentPct = plan.defaultDownPct;
      }
    }

    const detailBox = document.getElementById("financeDetailControls");
    if (detailBox) detailBox.classList.toggle("is-hidden", plan.isCash);

    const range = document.getElementById("downPaymentRange");
    if (range && !plan.isCash) {
      range.min = String(plan.minDownPct);
      range.value = String(state.downPaymentPct);
    }

    const rateInput = document.getElementById("annualRateInput");
    if (rateInput) rateInput.value = String(state.flatRate);

    const policyNote = document.getElementById("financePolicyNote");
    if (policyNote) policyNote.textContent = plan.note;

    syncYearPills();
    syncQuickPctBtns();
    renderFinancePlans();
    recalculate();
  }

  function syncYearPills() {
    document.querySelectorAll("#loanYearsSelector .year-pill").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.years) === state.loanYears);
    });
  }

  function syncQuickPctBtns() {
    const plan = getCurrentPlan();
    document.querySelectorAll("#downPaymentQuickBtns .mini-btn").forEach((btn) => {
      const pct = Number(btn.dataset.pct);
      btn.disabled = pct < plan.minDownPct;
      btn.style.opacity = pct < plan.minDownPct ? "0.4" : "1";
      btn.classList.toggle("active", pct === state.downPaymentPct);
    });
  }

  // ------------------------------------------------------------------
  // 7. 城市车险下拉菜单 & 自动地理定位（兜底严格按杭州 8500 并备注）
  // ------------------------------------------------------------------
  function populateCitySelect() {
    const sel = document.getElementById("citySelect");
    if (!sel) return;
    const optionsHtml = [
      `<option value="fallback_hz">其他/未查到城市（按杭州 ¥8,500）</option>`,
      ...CITY_INSURANCE.map(
        (c) => `<option value="${c.key}">${c.name}（${c.province} · 参考 ¥${c.price.toLocaleString("zh-CN")}）</option>`
      )
    ];
    sel.innerHTML = optionsHtml.join("");
    sel.value = "fallback_hz";
  }

  function matchCityByString(rawText) {
    if (!rawText) return null;
    const norm = String(rawText).trim().toLowerCase();
    for (const city of CITY_INSURANCE) {
      for (const alias of city.aliases) {
        if (norm.includes(alias.toLowerCase()) || alias.toLowerCase().includes(norm)) {
          return city;
        }
      }
    }
    return null;
  }

  function applyCityInsurance({ cityObj, rawDetectedName, isFallback, fromManualSelect }) {
    const banner = document.getElementById("cityDetectBanner");
    const detectText = document.getElementById("cityDetectText");
    const remark = document.getElementById("insuranceRemark");
    const sel = document.getElementById("citySelect");
    const insInput = document.getElementById("insuranceInput");

    if (cityObj && !isFallback) {
      state.cityKey = cityObj.key;
      state.cityFallback = false;
      state.cityDetected = true;
      state.insurance = cityObj.price;
      state.insuranceManual = false;
      if (sel) sel.value = cityObj.key;
      if (insInput) insInput.value = String(cityObj.price);

      if (banner && detectText) {
        banner.querySelector(".status-dot").className = "status-dot success";
        detectText.textContent = fromManualSelect
          ? `已手动切换城市：${cityObj.name}（参考首年全险 ${fmtCurrency(cityObj.price)}）`
          : `已自动识别您所在城市：${cityObj.name}，已匹配当地参考保费`;
      }
      if (remark) {
        remark.classList.remove("is-fallback");
        remark.innerHTML = `当前按 <strong>${cityObj.name}首年参考保险价 ${fmtCurrency(cityObj.price)}</strong> 计算（含 950 元交强险 + 200万/300万三者 + 车损险，支持上方直接修改）。`;
      }
    } else {
      state.cityKey = "hangzhou";
      state.cityFallback = true;
      state.cityDetected = false;
      state.insurance = 8500;
      state.insuranceManual = false;
      if (sel) sel.value = "fallback_hz";
      if (insInput) insInput.value = "8500";

      const reason = rawDetectedName
        ? `识别到地区“${rawDetectedName}”暂无专属报价，已默认按杭州 ¥8,500 测算`
        : "未能自动获取所在城市（或处于代理/隐私网络），已默认按杭州 ¥8,500 测算";

      if (banner && detectText) {
        banner.querySelector(".status-dot").className = "status-dot fallback";
        detectText.textContent = reason;
      }
      if (remark) {
        remark.classList.add("is-fallback");
        remark.innerHTML = `<strong>备注：</strong>未查到您所在城市报价，当前按 <strong>杭州参考保险价 ¥8,500</strong> 计算（支持在上方输入框自行修改实际保费）。`;
      }
    }

    recalculate();
  }

  async function fetchJsonWithTimeout(url, timeoutMs = 3200) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(url, { signal: controller.signal });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      return await resp.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function detectVisitorCity() {
    const banner = document.getElementById("cityDetectBanner");
    const detectText = document.getElementById("cityDetectText");
    if (banner && detectText) {
      banner.querySelector(".status-dot").className = "status-dot locating";
      detectText.textContent = "正在自动检测您所在城市以匹配当地车险报价...";
    }

    // 多个免 Key HTTPS 地理定位接口依次尝试，任意成功即可
    const endpoints = [
      {
        url: "https://ipwho.is/?lang=zh-CN",
        extract: (d) => (d && d.success !== false ? [d.city, d.region] : [])
      },
      {
        url: "https://get.geojs.io/v1/ip/geo.json",
        extract: (d) => (d ? [d.city, d.region] : [])
      },
      {
        url: "https://ipapi.co/json/",
        extract: (d) => (d && !d.error ? [d.city, d.region] : [])
      }
    ];

    let rawCityFound = "";
    for (const ep of endpoints) {
      try {
        const data = await fetchJsonWithTimeout(ep.url, 3200);
        const candidates = ep.extract(data).filter(Boolean);
        for (const cand of candidates) {
          if (!rawCityFound) rawCityFound = cand;
          const matched = matchCityByString(cand);
          if (matched) {
            applyCityInsurance({
              cityObj: matched,
              rawDetectedName: cand,
              isFallback: false,
              fromManualSelect: false
            });
            return;
          }
        }
        if (rawCityFound) break;
      } catch {
        // 忽略单个接口超时，尝试下一个
      }
    }

    // 全部未命中或离线 -> 严格按杭州 8500 兜底并备注
    applyCityInsurance({
      cityObj: null,
      rawDetectedName: rawCityFound,
      isFallback: true,
      fromManualSelect: false
    });
  }

  // ------------------------------------------------------------------
  // 8. 核心实时计算与 UI 同步
  // ------------------------------------------------------------------
  function recalculate() {
    const trim = getCurrentTrim();
    const plan = getCurrentPlan();

    let taxableOptionsSum = 0;
    let nonTaxableOptionsSum = 0; // 如 7kW 家充桩
    const pickedOptionNames = [];

    OPTIONS.forEach((opt) => {
      if (trim.standardOptions.includes(opt.id)) return;
      if (state.selectedOptions.has(opt.id)) {
        pickedOptionNames.push(`${opt.name}(${fmtCurrency(opt.price)})`);
        if (opt.taxable) taxableOptionsSum += opt.price;
        else nonTaxableOptionsSum += opt.price;
      }
    });

    const vehicleGross = Math.max(0, state.basePrice + taxableOptionsSum);
    const vehicleNet = Math.max(0, vehicleGross - state.cashDiscount);

    // 2026-2027 减半购置税
    const taxResult = calcPurchaseTax(vehicleNet);
    const purchaseTax = taxResult.payable;

    // 保险与延保
    const insurance = Math.max(0, Number(state.insurance) || 0);
    const warranty = state.includeWarranty ? WARRANTY_PRICE : 0;

    // 首付与贷款计算
    let downPayment = vehicleNet;
    let loanAmount = 0;
    let months = 0;
    let totalInterest = 0;
    let monthlyPay = 0;
    let exactIRR = 0;

    if (!plan.isCash) {
      const pct = Math.min(80, Math.max(plan.minDownPct, state.downPaymentPct));
      downPayment = Math.round(vehicleNet * (pct / 100));
      loanAmount = Math.max(0, vehicleNet - downPayment);
      months = Math.max(12, state.loanYears * 12);
      const ratePct = Math.max(0, Number(state.flatRate) || 0);
      totalInterest = Math.round(loanAmount * (ratePct / 100) * state.loanYears);
      monthlyPay = months > 0 ? Math.round((loanAmount + totalInterest) / months) : 0;
      exactIRR = solveExactIRR(loanAmount, monthlyPay, months);
    }

    // 提车落地价（按用户明确公式：首付 + 减半购置税 + 保险 + [可选]终身延保6988 + [可选]家充桩）
    const landingPrice = downPayment + purchaseTax + insurance + warranty + nonTaxableOptionsSum;
    // 全周期总支出（含贷款本息）
    const grandTotal = vehicleNet + purchaseTax + insurance + warranty + nonTaxableOptionsSum + totalInterest;

    // --- 更新表单内联显示 ---
    const pctDisplay = document.getElementById("downPaymentPctDisplay");
    const amtInline = document.getElementById("downPaymentAmtInline");
    if (pctDisplay) pctDisplay.textContent = `${state.downPaymentPct}%`;
    if (amtInline) amtInline.textContent = fmtCurrency(downPayment);

    const irrBadge = document.getElementById("irrBadge");
    if (irrBadge) irrBadge.textContent = `折合年化 ${exactIRR.toFixed(2)}%`;

    // 购置税信息卡片
    const taxCard = document.getElementById("taxInfoCard");
    const taxFormulaText = document.getElementById("taxFormulaText");
    const taxAmountInline = document.getElementById("taxAmountInline");
    if (taxAmountInline) taxAmountInline.textContent = fmtCurrency(purchaseTax);
    if (taxCard) taxCard.classList.toggle("over-cap", taxResult.overCap);
    if (taxFormulaText) {
      if (taxResult.overCap) {
        taxFormulaText.innerHTML = `当前开票价 ${fmtCurrency(vehicleNet)} 已超过 <strong>33.9万</strong> 封顶线：享受最高减税 <strong>¥15,000</strong>，超出部分按 10% 征收（<code>开票价÷1.13×10% - 15,000</code>）`;
      } else {
        taxFormulaText.innerHTML = `开票价 ${fmtCurrency(vehicleNet)} ≤ 33.9万：直接减半按 5% 征收（<code>开票价÷1.13×5%</code>），已享国家减免 <strong>${fmtCurrency(taxResult.exempt)}</strong>`;
      }
    }

    // 延保卡片高亮
    const wtCard = document.querySelector(".warranty-toggle-card");
    if (wtCard) wtCard.classList.toggle("is-checked", state.includeWarranty);

    // --- 更新右侧仪表盘 ---
    const cityInfo = CITY_INSURANCE.find((c) => c.key === state.cityKey);
    const insSourceTag = state.insuranceManual
      ? "手动输入"
      : state.cityFallback
        ? "杭州参考"
        : `${cityInfo ? cityInfo.name : "杭州"}参考`;

    document.getElementById("sumTrimName").textContent = trim.fullName;
    document.getElementById("sumPlanBadge").textContent = plan.isCash ? "全款购车" : `${state.loanYears}年分期 · ${plan.name}`;

    const landingTitle = document.getElementById("sumLandingTitle");
    const landingFormula = document.getElementById("sumLandingFormula");
    const landingNote = document.getElementById("sumLandingNote");

    if (plan.isCash) {
      landingTitle.textContent = "预估全款落地价";
      landingFormula.textContent = `全车款 + 减半购置税 + 保险${state.includeWarranty ? " + 终身延保" : ""}`;
      landingNote.textContent = `全款一次性落地总支出（已含${insSourceTag}保费 ${fmtCurrency(insurance)}${state.includeWarranty ? " + 6988终身延保" : ""}）`;
    } else {
      landingTitle.textContent = "预估提车落地价（首期支出）";
      landingFormula.textContent = `首付 + 减半购置税 + 保险${state.includeWarranty ? " + 终身延保" : ""}`;
      landingNote.textContent = `提车需准备的首期落地资金（不含后续月供；已按${insSourceTag}保费 ${fmtCurrency(insurance)}${state.cityFallback && !state.insuranceManual ? " · 备注：杭州参考价" : ""}测算）`;
    }

    document.getElementById("sumLandingPrice").textContent = fmtCurrency(landingPrice);
    document.getElementById("msbPrice").textContent = fmtCurrency(landingPrice);
    document.getElementById("msbLabel").textContent = plan.isCash
      ? `${trim.shortName} · 全款落地`
      : `${trim.shortName} · 首期落地（月供 ${fmtCurrency(monthlyPay)}）`;

    document.getElementById("sumMonthlyLabel").textContent = plan.isCash
      ? "分期月供（全款无需分期）"
      : `分期月供（${state.loanYears}年 / ${months}期）`;
    document.getElementById("sumMonthlyPay").textContent = plan.isCash ? "¥0 / 月" : `${fmtCurrency(monthlyPay)} / 月`;
    document.getElementById("sumLoanSub").textContent = plan.isCash
      ? "贷款本金 ¥0"
      : `贷款本金 ${fmtCurrency(loanAmount)}（${100 - state.downPaymentPct}%）`;

    document.getElementById("sumTotalInterest").textContent = fmtCurrency(totalInterest);
    document.getElementById("sumIrrSub").textContent = plan.isCash
      ? "全款购车 · 0 金融成本"
      : `年费率 ${Number(state.flatRate).toFixed(2)}% · 真实年化 ${exactIRR.toFixed(2)}%`;

    // 逐项明细
    document.getElementById("bdVehiclePrice").textContent = fmtCurrency(vehicleGross);
    const discRow = document.getElementById("bdDiscountRow");
    discRow.hidden = state.cashDiscount <= 0;
    document.getElementById("bdDiscount").textContent = `-${fmtCurrency(state.cashDiscount)}`;

    document.getElementById("bdDownPayLabel").textContent = plan.isCash
      ? "全款车价（100%）"
      : `车辆首付（${state.downPaymentPct}%）`;
    document.getElementById("bdDownPay").textContent = fmtCurrency(downPayment);
    document.getElementById("bdTax").textContent = fmtCurrency(purchaseTax);
    document.getElementById("bdInsLabel").textContent = `首年保险（${insSourceTag}）`;
    document.getElementById("bdInsurance").textContent = fmtCurrency(insurance);
    document.getElementById("bdWarranty").textContent = state.includeWarranty ? fmtCurrency(WARRANTY_PRICE) : "未计入 (¥0)";

    const chRow = document.getElementById("bdChargerRow");
    chRow.hidden = nonTaxableOptionsSum <= 0;
    document.getElementById("bdCharger").textContent = fmtCurrency(nonTaxableOptionsSum);

    document.getElementById("sumGrandTotal").textContent = fmtCurrency(grandTotal);

    // 构成条
    const denom = Math.max(1, grandTotal);
    const downW = (downPayment / denom) * 100;
    const loanW = ((loanAmount + totalInterest) / denom) * 100;
    const taxInsW = ((purchaseTax + insurance) / denom) * 100;
    const extraW = ((warranty + nonTaxableOptionsSum) / denom) * 100;
    document.getElementById("cbDown").style.width = `${downW.toFixed(2)}%`;
    document.getElementById("cbLoan").style.width = `${loanW.toFixed(2)}%`;
    document.getElementById("cbTaxIns").style.width = `${taxInsW.toFixed(2)}%`;
    document.getElementById("cbExtra").style.width = `${extraW.toFixed(2)}%`;

    // 保存最新快照用于一键复制预算单
    state.lastSnapshot = {
      trimName: trim.fullName,
      planName: plan.name,
      isCash: plan.isCash,
      vehicleNet,
      pickedOptionNames,
      downPayment,
      downPaymentPct: state.downPaymentPct,
      loanAmount,
      loanYears: state.loanYears,
      months,
      flatRate: state.flatRate,
      exactIRR,
      monthlyPay,
      totalInterest,
      purchaseTax,
      taxExempt: taxResult.exempt,
      insurance,
      insSourceTag,
      warranty,
      nonTaxableOptionsSum,
      landingPrice,
      grandTotal
    };
  }

  function buildBudgetShareText() {
    const s = state.lastSnapshot;
    if (!s) return "";
    const opts = s.pickedOptionNames.length ? s.pickedOptionNames.join("、") : "无额外选装";
    const lines = [
      `【极氪 001 购车预算单】`,
      `车型：${s.trimName}`,
      `选装：${opts}`,
      `开票车价：${fmtCurrency(s.vehicleNet)}`,
      `金融方案：${s.isCash ? "全款购车" : `${s.planName}（首付 ${s.downPaymentPct}% / ${s.loanYears}年 ${s.months}期 / 年费率 ${Number(s.flatRate).toFixed(2)}% / 折合年化 ${s.exactIRR.toFixed(2)}%）`}`,
      `--------------------------------`,
      `・${s.isCash ? "全车款" : "车辆首付"}：${fmtCurrency(s.downPayment)}`,
      `・购置税（2026-2027减半）：${fmtCurrency(s.purchaseTax)}（已享减免 ${fmtCurrency(s.taxExempt)}）`,
      `・首年车险（${s.insSourceTag}）：${fmtCurrency(s.insurance)}`,
      `・官方终身延保：${s.warranty > 0 ? fmtCurrency(s.warranty) : "未计入"}`,
      s.nonTaxableOptionsSum > 0 ? `・7kW家充桩：${fmtCurrency(s.nonTaxableOptionsSum)}` : null,
      `--------------------------------`,
      `▶ 预估提车落地价：${fmtCurrency(s.landingPrice)}`,
      s.isCash ? null : `▶ 分期月供：${fmtCurrency(s.monthlyPay)} / 月 × ${s.months}期（总利息 ${fmtCurrency(s.totalInterest)}）`,
      `▶ 全周期总支出：${fmtCurrency(s.grandTotal)}`
    ].filter(Boolean);
    return lines.join("\n");
  }

  // ------------------------------------------------------------------
  // 9. 渲染小红书高赞配件卡片（图片直链小红书）
  // ------------------------------------------------------------------
  function renderAccessories() {
    const grid = document.getElementById("accessoriesGrid");
    if (!grid) return;

    grid.innerHTML = ACCESSORIES.map((item) => {
      const xhsUrl = `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(item.xhsKeyword)}&source=web_search_result_notes`;
      const hidden = state.accCategory !== "all" && item.category !== state.accCategory;
      return `
        <article class="xhs-card ${hidden ? "is-hidden" : ""}" data-acc-cat="${item.category}">
          <a href="${xhsUrl}" target="_blank" rel="noopener noreferrer" class="xhs-img-link" title="点击跳转小红书查看「${item.title}」车主实拍原帖">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <span class="xhs-badge">小红书热推</span>
            <span class="xhs-hover-cta">点击看小红书实拍原帖 ↗</span>
          </a>
          <div class="xhs-body">
            <div class="xhs-meta-row">
              <span class="xhs-cat">${item.catLabel}</span>
              <span class="xhs-stars" aria-label="推荐指数">${item.stars}</span>
            </div>
            <a href="${xhsUrl}" target="_blank" rel="noopener noreferrer" class="xhs-title-link">${item.title}</a>
            <p class="xhs-desc">${item.desc}</p>
            <div class="xhs-pitfall">${item.pitfall}</div>
            <div class="xhs-footer">
              <span class="xhs-price">${item.price}</span>
              <a href="${xhsUrl}" target="_blank" rel="noopener noreferrer" class="xhs-go-link">去小红书搜笔记 ↗</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ------------------------------------------------------------------
  // 10. 绑定事件与初始化
  // ------------------------------------------------------------------
  function bindEvents() {
    // 分享本页
    document.getElementById("sharePageBtn")?.addEventListener("click", () => {
      copyText(window.location.href, "已复制本攻略网页链接，可直接发给车友浏览！");
    });

    // 配置表分类筛选与“只看差异项”
    document.querySelectorAll("#specCategoryPills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#specCategoryPills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.specCategory = btn.dataset.cat;
        renderSpecTable();
      });
    });

    document.getElementById("diffOnlyToggle")?.addEventListener("change", (e) => {
      state.diffOnly = e.target.checked;
      renderSpecTable();
    });

    // 裸车价与立减输入
    document.getElementById("customBasePrice")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.basePrice = val;
        recalculate();
      }
    });

    document.getElementById("cashDiscountInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.cashDiscount = val;
        recalculate();
      }
    });

    document.querySelectorAll("[data-discount]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = Number(btn.dataset.discount);
        state.cashDiscount = d;
        const inp = document.getElementById("cashDiscountInput");
        if (inp) inp.value = String(d);
        recalculate();
      });
    });

    // 首付比例滑块 & 快捷按钮
    document.getElementById("downPaymentRange")?.addEventListener("input", (e) => {
      state.downPaymentPct = Number(e.target.value);
      syncQuickPctBtns();
      recalculate();
    });

    document.querySelectorAll("#downPaymentQuickBtns .mini-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pct = Number(btn.dataset.pct);
        const plan = getCurrentPlan();
        if (pct < plan.minDownPct) return;
        state.downPaymentPct = pct;
        const range = document.getElementById("downPaymentRange");
        if (range) range.value = String(pct);
        syncQuickPctBtns();
        recalculate();
      });
    });

    // 分期年份
    document.querySelectorAll("#loanYearsSelector .year-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.loanYears = Number(btn.dataset.years);
        syncYearPills();
        recalculate();
      });
    });

    // 自定义年费率
    document.getElementById("annualRateInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.flatRate = val;
        recalculate();
      }
    });

    // 城市车险切换与手动修改
    document.getElementById("citySelect")?.addEventListener("change", (e) => {
      const key = e.target.value;
      if (key === "fallback_hz") {
        applyCityInsurance({ cityObj: null, rawDetectedName: "", isFallback: true, fromManualSelect: true });
      } else {
        const found = CITY_INSURANCE.find((c) => c.key === key);
        if (found) {
          applyCityInsurance({ cityObj: found, rawDetectedName: found.name, isFallback: false, fromManualSelect: true });
        }
      }
    });

    document.getElementById("redetectCityBtn")?.addEventListener("click", () => {
      detectVisitorCity();
    });

    document.getElementById("insuranceInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.insurance = val;
        state.insuranceManual = true;
        const remark = document.getElementById("insuranceRemark");
        if (remark) {
          remark.classList.remove("is-fallback");
          remark.innerHTML = `已切换为您手动输入的首年保险费 <strong>${fmtCurrency(val)}</strong>（如需恢复城市参考价，可重新选择上方城市）。`;
        }
        recalculate();
      }
    });

    // 6988 终身延保开关
    document.getElementById("warrantyCheckbox")?.addEventListener("change", (e) => {
      state.includeWarranty = e.target.checked;
      recalculate();
    });

    // 一键复制预算单
    document.getElementById("copyBudgetBtn")?.addEventListener("click", () => {
      copyText(buildBudgetShareText(), "已复制完整配置预算单，可直接发给销售或车友群！");
    });

    // 攻略 Tab 筛选
    document.querySelectorAll(".guide-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".guide-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.dataset.guide;
        document.querySelectorAll(".guide-module").forEach((panel) => {
          const match = target === "all" || panel.dataset.guidePanel === target;
          panel.classList.toggle("is-hidden", !match);
        });
      });
    });

    // 复制销售沟通话术
    document.querySelectorAll(".copy-script-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy, "话术已复制，可以直接发给销售啦！");
      });
    });

    // 配件分类筛选
    document.querySelectorAll("#accCategoryPills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#accCategoryPills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.accCategory = btn.dataset.accCat;
        renderAccessories();
      });
    });

    // 滚动高亮当前导航项
    const sections = ["countdown", "prices", "specs", "calculator", "guides", "accessories"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navAnchors.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
  }

  function initHeroGallery() {
    let current = 0;
    const mainImg = document.getElementById("heroMainImg");
    const capText = document.getElementById("heroCaptionText");
    const capBadge = document.getElementById("heroCaptionBadge");
    const thumbsWrap = document.getElementById("heroThumbs");
    if (!mainImg || !thumbsWrap) return;

    thumbsWrap.innerHTML = HERO_GALLERY.map((item, i) => `
      <button type="button" class="hero-thumb ${i === 0 ? "active" : ""}" data-slide="${i}" title="${item.caption}">
        <img src="${item.src}" alt="${item.short}" loading="lazy" />
        <span>${item.short}</span>
      </button>
    `).join("");

    const showSlide = (idx) => {
      current = (idx + HERO_GALLERY.length) % HERO_GALLERY.length;
      const item = HERO_GALLERY[current];
      mainImg.src = item.src;
      mainImg.alt = item.caption;
      if (capText) capText.textContent = item.caption;
      if (capBadge) capBadge.textContent = `${current + 1} / ${HERO_GALLERY.length} · ${item.badge}`;
      thumbsWrap.querySelectorAll(".hero-thumb").forEach((btn, i) => {
        btn.classList.toggle("active", i === current);
      });
    };

    thumbsWrap.querySelectorAll(".hero-thumb").forEach((btn) => {
      btn.addEventListener("click", () => showSlide(Number(btn.dataset.slide)));
    });
    document.getElementById("galleryPrev")?.addEventListener("click", () => showSlide(current - 1));
    document.getElementById("galleryNext")?.addEventListener("click", () => showSlide(current + 1));
  }

  function init() {
    initHeroGallery();
    startCountdowns();
    renderTrimCards();
    renderSpecTable();
    populateCitySelect();
    renderFinancePlans();
    selectTrim("95awd");
    applyFinancePlan("zero3");
    renderAccessories();
    bindEvents();
    detectVisitorCity();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
