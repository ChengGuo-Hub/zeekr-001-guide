/* =====================================================================
   极氪 001 购车全攻略 — 交互逻辑、倒计时、购置税/金融精算、城市车险定位
   ===================================================================== */

(() => {
  "use strict";

  // 2027款极氪 001 蝙蝠侠限量套装（Batman Edition）官方高清棚拍原图图集（全部 1600×1067 无水印原图）
  const HERO_GALLERY = [
    {
      src: "assets/zeekr27-batman-hero.jpg",
      short: "蝙蝠战车",
      caption: "2027款 极氪 001 蝙蝠侠限量套装 · DC 联名暗夜战车官方全景原图",
      badge: "蝙蝠侠官图"
    },
    {
      src: "assets/zeekr27-batman-side.jpg",
      short: "暗夜侧颜",
      caption: "2027款 极氪 001 蝙蝠侠限量套装 · 暗夜空力包围与哥谭侧身拉花官图",
      badge: "全系可选"
    },
    {
      src: "assets/zeekr27-batman-wheel.jpg",
      short: "22寸六活塞",
      caption: "2027款 蝙蝠侠限量套装 Plus · 22英寸暗影黑锻造轮毂 + Brembo 六活塞黄卡钳打孔盘",
      badge: "Plus 专属"
    },
    {
      src: "assets/zeekr27-batman-wing.jpg",
      short: "锻碳尾翼",
      caption: "2027款 蝙蝠侠限量套装 Plus · 大理石纹锻造碳纤维「风刃滑翔」运动尾翼（最高178kg下压力）",
      badge: "锻造碳纤"
    },
    {
      src: "assets/zeekr27-batman-cabin.jpg",
      short: "哥谭座舱",
      caption: "2027款 蝙蝠侠限量套装 · Dinamica 麂皮暗夜黄座舱 & 19:39 哥谭主题四屏联动",
      badge: "70+彩蛋"
    },
    {
      src: "assets/zeekr27-batman-eva.jpg",
      short: "披风 EVA",
      caption: "2027款 蝙蝠侠限量套装 · 戴蝙蝠头套与黑色披风的专属 EVA 语音助手特写",
      badge: "限定周边"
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
      standardOptions: [],
      wheelStandardTop: false,
      includedBadges: [],
      insFactor: 1.0,
      insNote: "26.98万双电机四驱 · 基准保费"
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
      standardOptions: [],
      wheelStandardTop: false,
      includedBadges: [],
      insFactor: 0.95,
      insNote: "26.98万单电机后驱 · 车损赔付系数略低于四驱"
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
      standardOptions: [],
      wheelStandardTop: false,
      includedBadges: [
        "闭式双腔空气悬架 + CCD 电磁减振 + 智能魔毯",
        "21英寸运动轮毂（仍可选升级四活塞 / 22寸六活塞）"
      ],
      insFactor: 1.07,
      insNote: "29.98万 + 闭式双腔空悬 · 车损基数上浮"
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
      summary: "标配 22寸+六活塞 + 自动门 + 浩瀚星空顶",
      highlights: [
        "103kWh 麒麟三元锂 + 双腔空悬魔毯 + 2.83s 四驱",
        "原厂标配 22英寸星辉锻造轮毂 + Brembo 六活塞卡钳",
        "原厂标配智能感应自动门（4门无框 + 脚踢尾门）",
        "原厂标配浩瀚星空顶（LV 分区调光天幕）+ 后排 2K 屏"
      ],
      standardOptions: ["autoDoor", "skyRoof"],
      wheelStandardTop: true,
      includedBadges: [
        "22英寸星辉锻造轮毂 + Brembo六活塞卡钳",
        "智能感应自动门套装（4门无框+脚踢尾门）",
        "浩瀚星空顶 + LV分区调光天幕",
        "闭式双腔空气悬架 + 智能魔毯"
      ],
      insFactor: 1.15,
      insNote: "32.98万 + 自动门/星空顶/22寸六活塞 · 高配置车损"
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
      summary: "原厂 KW 绞牙 + 碳纤维套件 + 六活塞 + 星空顶/自动门全标配",
      highlights: [
        "原厂标配 001 FR 同款 KW 高性能可调绞牙避震",
        "标配 22英寸暗影黑锻造轮毂 + P ZERO + Brembo 六活塞红卡钳",
        "标配专属冰川银黑撞顶 + 碳纤维风刀/尾翼 + 黑曜红麂皮内饰",
        "标配浩瀚星空顶 + 自动感应门 + 4680W 音响 + 极氪赛道软件"
      ],
      standardOptions: ["paint", "contrastRoof", "carbonWing", "carbonMirror", "autoDoor", "skyRoof"],
      wheelStandardTop: true,
      includedBadges: [
        "专属冰川银高定车漆 + 黑色撞色车顶",
        "22英寸暗影黑锻造轮毂 + P ZERO + Brembo六活塞红卡钳",
        "智能感应自动门套装（4门无框+脚踢尾门）",
        "浩瀚星空顶 + 水墨色LV分区调光天幕",
        "原厂 KW 绞牙避震 + 碳纤维风刀/尾翼/后视镜"
      ],
      insFactor: 1.25,
      insNote: "36.50万 + KW绞牙/碳纤维套件 · 最高车损与零整比"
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
        "标配 21 寸轮毂（打包选装：+四活塞卡钳 ¥5,000 / 22寸+六活塞 ¥14,000）",
        "标配 21 寸轮毂（打包选装：+四活塞卡钳 ¥5,000 / 22寸+六活塞 ¥14,000）",
        "标配 21 寸轮毂（打包选装：+四活塞卡钳 ¥5,000 / 22寸+六活塞 ¥14,000）",
        "原厂标配 22 寸星辉锻造轮毂 + Brembo 六活塞卡钳",
        "原厂标配 22 寸暗影黑锻造轮毂 + P ZERO + Brembo 六活塞红卡钳"
      ],
      highlightIdx: [3],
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
        "选装（+¥7,500）",
        "选装（+¥7,500）",
        "选装（+¥7,500）",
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
        "选装（+¥15,000）",
        "选装（+¥15,000）",
        "选装（+¥15,000）",
        "原厂标配（浩瀚星空顶 + LV 分区调光天幕）",
        "原厂标配（浩瀚星空顶 + 水墨色 LV 分区调光天幕）"
      ],
      highlightIdx: [3, 4]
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

  // 轮毂 + 制动卡钳（极氪官方打包单选，标配 21 寸轮毂）
  const WHEEL_BUNDLES = [
    {
      id: "std",
      name: "原厂标配：21英寸轮毂",
      desc: "标配 21 寸运动轮毂与原厂制动系统（免费标配）",
      price: 0
    },
    {
      id: "w21_brembo4",
      name: "21英寸轮毂 + 四活塞卡钳",
      desc: "在标配 21 寸轮毂基础上加装 Brembo 四活塞制动卡钳",
      price: 5000
    },
    {
      id: "w22_brembo6",
      name: "22英寸轮毂 + 六活塞卡钳",
      desc: "22 寸锻造运动轮毂 + Brembo 六活塞高性能制动官方打包套装",
      price: 14000
    }
  ];

  // 外观车漆清单（部分免费 / 部分付费，展开单选；极夜黑本身为纯黑车顶，官方不支持选装黑色撞色车顶）
  const PAINT_COLORS = [
    {
      id: "white",
      name: "极昼白",
      price: 0,
      allowContrastRoof: true,
      swatch: "linear-gradient(135deg, #ffffff 0%, #e7ecf2 100%)",
      border: "#cbd5e1",
      desc: "官方免费标配车漆（可搭黑顶熊猫配色）"
    },
    {
      id: "black",
      name: "极夜黑",
      price: 0,
      allowContrastRoof: false,
      swatch: "linear-gradient(135deg, #2d3138 0%, #0d0f12 100%)",
      border: "#1f2937",
      desc: "官方免费标配车漆（自带同色黑顶，不可选撞色车顶）"
    },
    {
      id: "beige",
      name: "晨雾米",
      price: 6000,
      allowContrastRoof: true,
      swatch: "linear-gradient(135deg, #eee6d8 0%, #cfc3ae 100%)",
      border: "#b8ab96",
      desc: "个性高定车漆（支持选装黑色撞色车顶）"
    },
    {
      id: "gray",
      name: "星穹灰",
      price: 6000,
      allowContrastRoof: true,
      swatch: "linear-gradient(135deg, #8b95a5 0%, #565f6d 100%)",
      border: "#4b5563",
      desc: "个性高定车漆（支持选装黑色撞色车顶）"
    },
    {
      id: "green",
      name: "猎装绿",
      price: 6000,
      allowContrastRoof: true,
      swatch: "linear-gradient(135deg, #3c6e57 0%, #1c3a2d 100%)",
      border: "#14532d",
      desc: "个性高定车漆（支持选装黑色撞色车顶）"
    },
    {
      id: "purple_dark",
      name: "暗夜紫",
      price: 6000,
      allowContrastRoof: true,
      swatch: "linear-gradient(135deg, #4b3869 0%, #241938 100%)",
      border: "#3b2c54",
      desc: "个性高定车漆（支持选装黑色撞色车顶）"
    },
    {
      id: "purple_star",
      name: "星际紫",
      price: 6000,
      allowContrastRoof: true,
      swatch: "linear-gradient(135deg, #7c5fa8 0%, #48326b 100%)",
      border: "#5b4282",
      desc: "个性高定车漆（支持选装黑色撞色车顶）"
    }
  ];

  // 官方独立选装清单（已逐项核对 26 款焕新极氪 001 官方选配价；外观车漆见上方 PAINT_COLORS，内饰全系免费 ¥0）
  const OPTIONS = [
    {
      id: "contrastRoof",
      name: "撞色车顶",
      desc: "运动悬浮黑色撞色车顶（个性化撞色外观）",
      price: 2000,
      taxable: true
    },
    {
      id: "carbonWing",
      name: "碳纤维风刃滑翔运动尾翼",
      desc: "001 FR 同款空气动力学碳纤维运动大尾翼",
      price: 14000,
      taxable: true
    },
    {
      id: "carbonMirror",
      name: "碳纤维轻量化外后视镜壳体",
      desc: "001 FR 同款轻量化真碳纤维外后视镜壳",
      price: 8000,
      taxable: true
    },
    {
      id: "autoDoor",
      name: "智能感应自动门套装",
      desc: "4门无框感应电动开合 + 脚踢感应尾门",
      price: 7500,
      taxable: true
    },
    {
      id: "skyRoof",
      name: "浩瀚星空顶套装",
      desc: "新一代 LV 分区智能调光天幕 + 星空氛围",
      price: 15000,
      taxable: true
    },
    {
      id: "eamesSeat",
      name: "「伊姆斯躺椅」后排舒展模式",
      desc: "4向电动超长腿托 + 2向电动脚踏 + 125°躺角（限时权益常免费赠送，享免时无需勾选）",
      price: 6000,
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
      name: "7kW 极氪交流家充桩套餐",
      desc: "含基础安装服务（单独开票不计购置税；与 20kW 桩互斥）",
      price: 2999,
      taxable: false,
      exclusiveGroup: "charger"
    },
    {
      id: "charger20kw",
      name: "20kW 极氪直流家充桩套餐",
      desc: "380V 三相电高速家充桩含基础安装（单独开票不计购置税；与 7kW 桩互斥）",
      price: 13800,
      taxable: false,
      exclusiveGroup: "charger"
    }
  ];

  // 极氪当前真实金融政策方案（已移除过往/其他车型的 3年0息、5年0息）
  const FINANCE_PLANS = [
    {
      id: "loan5_free2",
      name: "贷款 5 年 · 前 2 年免息",
      tag: "官网当前主推",
      desc: "60 期分期 · 前 24 期 0 息，后 36 期计息（支持模拟满 2 年提前结清）",
      minDownPct: 15,
      defaultDownPct: 20,
      years: 5,
      fixedYears: true,
      flatRate: 2.99, // 后3年参考年费率，支持按极氪App实时费率修改
      isCash: false,
      isFree2Of5: true,
      note: "极氪官网当前真实政策：贷款 5 年（60 期），前 2 年（24 期）年费率 0% 免息；后 3 年（36 期）按合作机构合同费率计息（默认参考 2.99%，可按极氪 App 实时值修改）。"
    },
    {
      id: "custom_loan",
      name: "标准分期贷（自定义）",
      tag: "1–5年任选",
      desc: "吉致金融 / 合作银行常规分期，自由调整年限与年费率",
      minDownPct: 15,
      defaultDownPct: 20,
      years: 5,
      fixedYears: false,
      flatRate: 2.99,
      isCash: false,
      isFree2Of5: false,
      note: "常规等额分期贷（吉致金融 / 合作银行）：支持 1–5 年自由选择与手填年费率，系统自动换算真实年化利率（IRR）。"
    },
    {
      id: "cash",
      name: "全款购车",
      tag: "0 利息",
      desc: "一次性结清车款，无分期利息与车辆抵押手续",
      minDownPct: 100,
      defaultDownPct: 100,
      years: 0,
      fixedYears: true,
      flatRate: 0,
      isCash: true,
      isFree2Of5: false,
      note: "全款购车无贷款利息，落地价即折后全车款 + 减半购置税 + 首年保险 + 可选延保/家充桩。"
    }
  ];

  // 全国 31 省/直辖市 → 145+ 具体地级市 极氪 001 首年参考保险价二级库
  // 含 950 元交强险 + 200万/300万三者险 + 车损险；查不到对应城市时严格按杭州 ¥8,500 计算并备注
  const INSURANCE_REGIONS = [
    {
      key: "zhejiang",
      name: "浙江省",
      aliases: ["zhejiang", "浙江"],
      cities: [
        { key: "hangzhou", name: "杭州市", price: 8500, aliases: ["hangzhou", "杭州"] },
        { key: "ningbo", name: "宁波市", price: 7800, aliases: ["ningbo", "宁波"] },
        { key: "wenzhou", name: "温州市", price: 7900, aliases: ["wenzhou", "温州"] },
        { key: "jiaxing", name: "嘉兴市", price: 7700, aliases: ["jiaxing", "嘉兴"] },
        { key: "shaoxing", name: "绍兴市", price: 7600, aliases: ["shaoxing", "绍兴"] },
        { key: "jinhua", name: "金华市", price: 7600, aliases: ["jinhua", "金华"] },
        { key: "taizhou_zj", name: "台州市", price: 7700, aliases: ["taizhou", "台州"] },
        { key: "huzhou", name: "湖州市", price: 7500, aliases: ["huzhou", "湖州"] },
        { key: "zhoushan", name: "舟山市", price: 7500, aliases: ["zhoushan", "舟山"] },
        { key: "quzhou", name: "衢州市", price: 7300, aliases: ["quzhou", "衢州"] },
        { key: "lishui", name: "丽水市", price: 7300, aliases: ["lishui", "丽水"] }
      ]
    },
    {
      key: "beijing",
      name: "北京市",
      aliases: ["beijing", "北京"],
      cities: [
        { key: "beijing_city", name: "北京市（全市）", price: 8800, aliases: ["beijing", "北京"] }
      ]
    },
    {
      key: "shanghai",
      name: "上海市",
      aliases: ["shanghai", "上海"],
      cities: [
        { key: "shanghai_city", name: "上海市（全市）", price: 8500, aliases: ["shanghai", "上海"] }
      ]
    },
    {
      key: "guangdong",
      name: "广东省",
      aliases: ["guangdong", "广东"],
      cities: [
        { key: "shenzhen", name: "深圳市", price: 8600, aliases: ["shenzhen", "深圳"] },
        { key: "guangzhou", name: "广州市", price: 8200, aliases: ["guangzhou", "广州"] },
        { key: "foshan", name: "佛山市", price: 7600, aliases: ["foshan", "佛山"] },
        { key: "dongguan", name: "东莞市", price: 7600, aliases: ["dongguan", "东莞"] },
        { key: "zhuhai", name: "珠海市", price: 7500, aliases: ["zhuhai", "珠海"] },
        { key: "zhongshan", name: "中山市", price: 7400, aliases: ["zhongshan", "中山"] },
        { key: "huizhou", name: "惠州市", price: 7300, aliases: ["huizhou", "惠州"] },
        { key: "jiangmen", name: "江门市", price: 7200, aliases: ["jiangmen", "江门"] },
        { key: "shantou", name: "汕头市", price: 7200, aliases: ["shantou", "汕头"] },
        { key: "zhanjiang", name: "湛江市", price: 7000, aliases: ["zhanjiang", "湛江"] }
      ]
    },
    {
      key: "jiangsu",
      name: "江苏省",
      aliases: ["jiangsu", "江苏"],
      cities: [
        { key: "nanjing", name: "南京市", price: 7400, aliases: ["nanjing", "南京"] },
        { key: "suzhou", name: "苏州市", price: 7500, aliases: ["suzhou", "苏州"] },
        { key: "wuxi", name: "无锡市", price: 7300, aliases: ["wuxi", "无锡"] },
        { key: "changzhou", name: "常州市", price: 7200, aliases: ["changzhou", "常州"] },
        { key: "nantong", name: "南通市", price: 7100, aliases: ["nantong", "南通"] },
        { key: "yangzhou", name: "扬州市", price: 7000, aliases: ["yangzhou", "扬州"] },
        { key: "xuzhou", name: "徐州市", price: 7000, aliases: ["xuzhou", "徐州"] },
        { key: "zhenjiang", name: "镇江市", price: 7000, aliases: ["zhenjiang", "镇江"] },
        { key: "yancheng", name: "盐城市", price: 6900, aliases: ["yancheng", "盐城"] },
        { key: "taizhou_js", name: "泰州市", price: 6900, aliases: ["泰州"] }
      ]
    },
    {
      key: "sichuan",
      name: "四川省",
      aliases: ["sichuan", "四川"],
      cities: [
        { key: "chengdu", name: "成都市", price: 7200, aliases: ["chengdu", "成都"] },
        { key: "mianyang", name: "绵阳市", price: 6800, aliases: ["mianyang", "绵阳"] },
        { key: "deyang", name: "德阳市", price: 6700, aliases: ["deyang", "德阳"] },
        { key: "yibin", name: "宜宾市", price: 6700, aliases: ["yibin", "宜宾"] },
        { key: "luzhou", name: "泸州市", price: 6600, aliases: ["luzhou", "泸州"] },
        { key: "nanchong", name: "南充市", price: 6600, aliases: ["nanchong", "南充"] },
        { key: "leshan", name: "乐山市", price: 6600, aliases: ["leshan", "乐山"] }
      ]
    },
    {
      key: "chongqing",
      name: "重庆市",
      aliases: ["chongqing", "重庆"],
      cities: [
        { key: "chongqing_city", name: "重庆市（全市）", price: 7100, aliases: ["chongqing", "重庆"] }
      ]
    },
    {
      key: "tianjin",
      name: "天津市",
      aliases: ["tianjin", "天津"],
      cities: [
        { key: "tianjin_city", name: "天津市（全市）", price: 7600, aliases: ["tianjin", "天津"] }
      ]
    },
    {
      key: "hubei",
      name: "湖北省",
      aliases: ["hubei", "湖北"],
      cities: [
        { key: "wuhan", name: "武汉市", price: 7200, aliases: ["wuhan", "武汉"] },
        { key: "yichang", name: "宜昌市", price: 6800, aliases: ["yichang", "宜昌"] },
        { key: "xiangyang", name: "襄阳市", price: 6800, aliases: ["xiangyang", "襄阳"] },
        { key: "jingzhou", name: "荆州市", price: 6700, aliases: ["jingzhou", "荆州"] },
        { key: "huangshi", name: "黄石市", price: 6700, aliases: ["huangshi", "黄石"] }
      ]
    },
    {
      key: "shaanxi",
      name: "陕西省",
      aliases: ["shaanxi", "陕西"],
      cities: [
        { key: "xian", name: "西安市", price: 7000, aliases: ["xian", "xi'an", "西安"] },
        { key: "xianyang", name: "咸阳市", price: 6800, aliases: ["xianyang", "咸阳"] },
        { key: "baoji", name: "宝鸡市", price: 6700, aliases: ["baoji", "宝鸡"] },
        { key: "yulin_sx", name: "榆林市", price: 6800, aliases: ["榆林"] },
        { key: "weinan", name: "渭南市", price: 6600, aliases: ["weinan", "渭南"] }
      ]
    },
    {
      key: "shandong",
      name: "山东省",
      aliases: ["shandong", "山东"],
      cities: [
        { key: "qingdao", name: "青岛市", price: 7100, aliases: ["qingdao", "青岛"] },
        { key: "jinan", name: "济南市", price: 7000, aliases: ["jinan", "济南"] },
        { key: "yantai", name: "烟台市", price: 6900, aliases: ["yantai", "烟台"] },
        { key: "weifang", name: "潍坊市", price: 6800, aliases: ["weifang", "潍坊"] },
        { key: "linyi", name: "临沂市", price: 6800, aliases: ["linyi", "临沂"] },
        { key: "zibo", name: "淄博市", price: 6800, aliases: ["zibo", "淄博"] },
        { key: "weihai", name: "威海市", price: 6800, aliases: ["weihai", "威海"] }
      ]
    },
    {
      key: "fujian",
      name: "福建省",
      aliases: ["fujian", "福建"],
      cities: [
        { key: "xiamen", name: "厦门市", price: 7300, aliases: ["xiamen", "厦门"] },
        { key: "fuzhou", name: "福州市", price: 7200, aliases: ["fuzhou", "福州"] },
        { key: "quanzhou", name: "泉州市", price: 7100, aliases: ["quanzhou", "泉州"] },
        { key: "zhangzhou", name: "漳州市", price: 6900, aliases: ["zhangzhou", "漳州"] },
        { key: "putian", name: "莆田市", price: 6900, aliases: ["putian", "莆田"] }
      ]
    },
    {
      key: "anhui",
      name: "安徽省",
      aliases: ["anhui", "安徽"],
      cities: [
        { key: "hefei", name: "合肥市", price: 6900, aliases: ["hefei", "合肥"] },
        { key: "wuhu", name: "芜湖市", price: 6800, aliases: ["wuhu", "芜湖"] },
        { key: "bengbu", name: "蚌埠市", price: 6600, aliases: ["bengbu", "蚌埠"] },
        { key: "maanshan", name: "马鞍山市", price: 6700, aliases: ["maanshan", "马鞍山"] },
        { key: "fuyang", name: "阜阳市", price: 6600, aliases: ["fuyang", "阜阳"] }
      ]
    },
    {
      key: "hunan",
      name: "湖南省",
      aliases: ["hunan", "湖南"],
      cities: [
        { key: "changsha", name: "长沙市", price: 7000, aliases: ["changsha", "长沙"] },
        { key: "zhuzhou", name: "株洲市", price: 6800, aliases: ["zhuzhou", "株洲"] },
        { key: "xiangtan", name: "湘潭市", price: 6700, aliases: ["xiangtan", "湘潭"] },
        { key: "hengyang", name: "衡阳市", price: 6700, aliases: ["hengyang", "衡阳"] },
        { key: "yueyang", name: "岳阳市", price: 6700, aliases: ["yueyang", "岳阳"] }
      ]
    },
    {
      key: "henan",
      name: "河南省",
      aliases: ["henan", "河南"],
      cities: [
        { key: "zhengzhou", name: "郑州市", price: 6900, aliases: ["zhengzhou", "郑州"] },
        { key: "luoyang", name: "洛阳市", price: 6700, aliases: ["luoyang", "洛阳"] },
        { key: "nanyang", name: "南阳市", price: 6600, aliases: ["nanyang", "南阳"] },
        { key: "xinxiang", name: "新乡市", price: 6600, aliases: ["xinxiang", "新乡"] },
        { key: "kaifeng", name: "开封市", price: 6600, aliases: ["kaifeng", "开封"] }
      ]
    },
    {
      key: "hebei",
      name: "河北省",
      aliases: ["hebei", "河北"],
      cities: [
        { key: "shijiazhuang", name: "石家庄市", price: 6900, aliases: ["shijiazhuang", "石家庄"] },
        { key: "tangshan", name: "唐山市", price: 6900, aliases: ["tangshan", "唐山"] },
        { key: "baoding", name: "保定市", price: 6800, aliases: ["baoding", "保定"] },
        { key: "langfang", name: "廊坊市", price: 7000, aliases: ["langfang", "廊坊"] },
        { key: "handan", name: "邯郸市", price: 6700, aliases: ["handan", "邯郸"] },
        { key: "qinhuangdao", name: "秦皇岛市", price: 6800, aliases: ["qinhuangdao", "秦皇岛"] }
      ]
    },
    {
      key: "liaoning",
      name: "辽宁省",
      aliases: ["liaoning", "辽宁"],
      cities: [
        { key: "shenyang", name: "沈阳市", price: 6900, aliases: ["shenyang", "沈阳"] },
        { key: "dalian", name: "大连市", price: 7100, aliases: ["dalian", "大连"] },
        { key: "anshan", name: "鞍山市", price: 6700, aliases: ["anshan", "鞍山"] },
        { key: "jinzhou", name: "锦州市", price: 6600, aliases: ["jinzhou", "锦州"] }
      ]
    },
    {
      key: "jilin",
      name: "吉林省",
      aliases: ["jilin", "吉林"],
      cities: [
        { key: "changchun", name: "长春市", price: 6800, aliases: ["changchun", "长春"] },
        { key: "jilin_city", name: "吉林市", price: 6600, aliases: ["吉林市"] }
      ]
    },
    {
      key: "heilongjiang",
      name: "黑龙江省",
      aliases: ["heilongjiang", "黑龙江"],
      cities: [
        { key: "harbin", name: "哈尔滨市", price: 6800, aliases: ["harbin", "哈尔滨"] },
        { key: "daqing", name: "大庆市", price: 6600, aliases: ["daqing", "大庆"] },
        { key: "qiqihar", name: "齐齐哈尔市", price: 6500, aliases: ["qiqihar", "齐齐哈尔"] }
      ]
    },
    {
      key: "jiangxi",
      name: "江西省",
      aliases: ["jiangxi", "江西"],
      cities: [
        { key: "nanchang", name: "南昌市", price: 6900, aliases: ["nanchang", "南昌"] },
        { key: "ganzhou", name: "赣州市", price: 6700, aliases: ["ganzhou", "赣州"] },
        { key: "jiujiang", name: "九江市", price: 6700, aliases: ["jiujiang", "九江"] },
        { key: "shangrao", name: "上饶市", price: 6600, aliases: ["shangrao", "上饶"] }
      ]
    },
    {
      key: "guangxi",
      name: "广西壮族自治区",
      aliases: ["guangxi", "广西"],
      cities: [
        { key: "nanning", name: "南宁市", price: 6800, aliases: ["nanning", "南宁"] },
        { key: "liuzhou", name: "柳州市", price: 6700, aliases: ["liuzhou", "柳州"] },
        { key: "guilin", name: "桂林市", price: 6700, aliases: ["guilin", "桂林"] }
      ]
    },
    {
      key: "yunnan",
      name: "云南省",
      aliases: ["yunnan", "云南"],
      cities: [
        { key: "kunming", name: "昆明市", price: 6800, aliases: ["kunming", "昆明"] },
        { key: "qujing", name: "曲靖市", price: 6600, aliases: ["qujing", "曲靖"] },
        { key: "dali", name: "大理州", price: 6600, aliases: ["dali", "大理"] }
      ]
    },
    {
      key: "guizhou",
      name: "贵州省",
      aliases: ["guizhou", "贵州"],
      cities: [
        { key: "guiyang", name: "贵阳市", price: 6800, aliases: ["guiyang", "贵阳"] },
        { key: "zunyi", name: "遵义市", price: 6600, aliases: ["zunyi", "遵义"] }
      ]
    },
    {
      key: "shanxi",
      name: "山西省",
      aliases: ["shanxi", "山西"],
      cities: [
        { key: "taiyuan", name: "太原市", price: 6900, aliases: ["taiyuan", "太原"] },
        { key: "datong", name: "大同市", price: 6600, aliases: ["datong", "大同"] },
        { key: "yuncheng", name: "运城市", price: 6600, aliases: ["yuncheng", "运城"] }
      ]
    },
    {
      key: "neimenggu",
      name: "内蒙古自治区",
      aliases: ["inner mongolia", "neimenggu", "内蒙古"],
      cities: [
        { key: "hohhot", name: "呼和浩特市", price: 6800, aliases: ["hohhot", "呼和浩特"] },
        { key: "baotou", name: "包头市", price: 6700, aliases: ["baotou", "包头"] },
        { key: "ordos", name: "鄂尔多斯市", price: 6800, aliases: ["ordos", "鄂尔多斯"] }
      ]
    },
    {
      key: "hainan",
      name: "海南省",
      aliases: ["hainan", "海南"],
      cities: [
        { key: "haikou", name: "海口市", price: 7200, aliases: ["haikou", "海口"] },
        { key: "sanya", name: "三亚市", price: 7300, aliases: ["sanya", "三亚"] }
      ]
    },
    {
      key: "xinjiang",
      name: "新疆维吾尔自治区",
      aliases: ["xinjiang", "新疆"],
      cities: [
        { key: "urumqi", name: "乌鲁木齐市", price: 6900, aliases: ["urumqi", "乌鲁木齐"] },
        { key: "karamay", name: "克拉玛依市", price: 6700, aliases: ["karamay", "克拉玛依"] }
      ]
    },
    {
      key: "gansu",
      name: "甘肃省",
      aliases: ["gansu", "甘肃"],
      cities: [
        { key: "lanzhou", name: "兰州市", price: 6800, aliases: ["lanzhou", "兰州"] },
        { key: "tianshui", name: "天水市", price: 6600, aliases: ["tianshui", "天水"] }
      ]
    },
    {
      key: "ningxia",
      name: "宁夏回族自治区",
      aliases: ["ningxia", "宁夏"],
      cities: [
        { key: "yinchuan", name: "银川市", price: 6700, aliases: ["yinchuan", "银川"] }
      ]
    },
    {
      key: "qinghai",
      name: "青海省",
      aliases: ["qinghai", "青海"],
      cities: [
        { key: "xining", name: "西宁市", price: 6700, aliases: ["xining", "西宁"] }
      ]
    },
    {
      key: "xizang",
      name: "西藏自治区",
      aliases: ["tibet", "xizang", "西藏"],
      cities: [
        { key: "lhasa", name: "拉萨市", price: 6900, aliases: ["lhasa", "拉萨"] }
      ]
    }
  ];

  // 已核实的 2026 年在途地方区补政策（已彻底剔除2025及以前过期政策，按折后开票价自动分档计算，均附真实可访问来源链接）
  const DISTRICT_SUBSIDIES = [
    {
      key: "none",
      shortName: "无区补",
      label: "暂不计入 / 当地无已核实的 2026 区补（¥0）",
      calc: () => ({ amount: 0, tier: "未选择区补" }),
      note: "当前未计入区补（¥0）。注：经核实，网传西安灞桥区 6,000 元为 2026 四季度燃油车专项补贴，纯电极氪 001 在西安请选下方「新购补贴 → 西安市（开票价 2%）」。",
      sourceDate: "",
      sourceTitle: "",
      sourceUrl: ""
    },
    {
      key: "hz_xihu_linping",
      shortName: "杭州西湖/临平区",
      label: "杭州西湖区 / 临平区（2026.11.23–12.31 · 20-30万补¥5,500 / 30万+补¥7,500）",
      calc: (p) => {
        if (p >= 300000) return { amount: 7500, tier: "30万+档：车补6000+险补1500" };
        if (p >= 200000) return { amount: 5500, tier: "20-30万档：车补4000+险补1500" };
        if (p >= 100000) return { amount: 3000, tier: "10-20万档：车补2000+险补1000" };
        if (p >= 50000) return { amount: 2000, tier: "5-10万档：车补1000+险补1000" };
        return { amount: 0, tier: "未达5万门槛" };
      },
      note: "2026年11月23日–12月31日购车（2027.1.31前上牌），通过云闪付平台申领。官方明确：此新车促消费补贴不可与国家报废/置换更新叠加（若走国补以旧换新则另可单独享保险补贴 ¥1,500）。",
      sourceDate: "2026.11.24 发布 · 有效期至 2026.12.31",
      sourceTitle: "杭州网·西湖区/临平区2026年末汽车消费补贴公告 ↗",
      sourceUrl: "https://hznews.hangzhou.com.cn/jingji/content/2026-11/24/content_9376171.htm"
    },
    {
      key: "hz_linping_ins_only",
      shortName: "杭州临平区(叠加国补险补)",
      label: "杭州临平区 · 以旧换新叠加保险补贴（2026.11–12月 · 20万+补¥1,500，可叠国补）",
      calc: (p) => {
        if (p >= 200000) return { amount: 1500, tier: "20万+档：可叠加国补险补" };
        if (p >= 50000) return { amount: 1000, tier: "5-20万档：可叠加国补险补" };
        return { amount: 0, tier: "未达5万门槛" };
      },
      note: "适用于同时申领国家/省级以旧换新（置换或报废）的杭州临平区购车用户，官方明确可叠加发放新车保险补贴（20万以上 ¥1,500，需保费大于补贴额）。",
      sourceDate: "2026.11.24 发布 · 有效期至 2026.12.31",
      sourceTitle: "杭州网·临平区2026以旧换新叠加保险补贴细则 ↗",
      sourceUrl: "https://hznews.hangzhou.com.cn/jingji/content/2026-11/24/content_9376171.htm"
    },
    {
      key: "cd_gaoxin_r4",
      shortName: "成都高新区",
      label: "成都高新区第四轮（2026.10.17–12.31 扩容至8000万 · 20-30万¥6,000 / 30-40万¥8,000）",
      calc: (p) => {
        if (p >= 400000) return { amount: 10000, tier: "40万+档" };
        if (p >= 300000) return { amount: 8000, tier: "30-40万档" };
        if (p >= 200000) return { amount: 6000, tier: "20-30万档" };
        if (p >= 100000) return { amount: 4000, tier: "10-20万档" };
        if (p >= 50000) return { amount: 2000, tier: "5-10万档" };
        return { amount: 0, tier: "未达5万门槛" };
      },
      note: "成都高新区 2026 年第四轮汽车消费补贴已于 11月22日 扩容至 8,000 万元（12月21日 10:00 扩容额度上线），云闪付 App 申领，不可与成都市“驾享蓉城”活动叠加。",
      sourceDate: "2026.11.22 扩容 · 有效期至 2026.12.31",
      sourceTitle: "成都高新区2026第四轮汽车补贴扩容公告（云闪付申领） ↗",
      sourceUrl: "https://feng.ifeng.com/c/8yGl2I3BOfe"
    },
    {
      key: "cd_shuangliu_q4",
      shortName: "成都双流区",
      label: "成都双流区四季度消费券（2026.11.18–12.25 · 20-30万¥6,000 / 30-40万¥8,000）",
      calc: (p) => {
        if (p >= 400000) return { amount: 10000, tier: "40万+档" };
        if (p >= 300000) return { amount: 8000, tier: "30-40万档" };
        if (p >= 200000) return { amount: 6000, tier: "20-30万档" };
        if (p >= 100000) return { amount: 4000, tier: "10-20万档" };
        if (p >= 50000) return { amount: 2000, tier: "5-10万档" };
        return { amount: 0, tier: "未达5万门槛" };
      },
      note: "双流区 2026 第四季度 1,300 万汽车消费券，购车开票期 2026.11.18–12.25（2027.1.5 前上牌，不限上牌地），云闪付 App 提交材料，不可与市级“驾享蓉城”叠加。",
      sourceDate: "2026.11.18 发布 · 购车截止 2026.12.25",
      sourceTitle: "成都双流区2026第四季度汽车消费券规则与入口 ↗",
      sourceUrl: "https://m.cd.bendibao.com/youhui/216029.shtm?src=amap"
    },
    {
      key: "sz_baoan_all",
      shortName: "深圳宝安区",
      label: "深圳宝安区欢购爱车消费券+保费补贴（2026.7.31–12.31 · 20-30万¥3,700 / 30万+¥4,800）",
      calc: (p) => {
        if (p >= 300000) return { amount: 4800, tier: "30万+档：消费券4000+险补800" };
        if (p >= 200000) return { amount: 3700, tier: "20-30万档：消费券3000+险补700" };
        if (p >= 70000) return { amount: 2600, tier: "7-20万档：消费券2000+险补600" };
        return { amount: 0, tier: "未达7万门槛" };
      },
      note: "宝安区 2026 下半年“欢购爱车”汽车消费券大礼包（微信小程序申报）叠加宝安区新车保费补贴；其中保费补贴官宣可与市级购新或国补以旧换新叠加。",
      sourceDate: "2026.11.20 核实 · 有效期至 2026.12.31",
      sourceTitle: "深圳2026各区购车补贴标准汇总（宝安/南山商务局） ↗",
      sourceUrl: "https://m.bendibao.com/show891776.html"
    },
    {
      key: "sz_baoan_ins_only",
      shortName: "深圳宝安区(叠加国补险补)",
      label: "深圳宝安区 · 仅保费补贴（2026.7.31–12.31 · 20-30万¥700 / 30万+¥800，可叠国补）",
      calc: (p) => {
        if (p >= 300000) return { amount: 800, tier: "30万+档：可叠加国补" };
        if (p >= 200000) return { amount: 700, tier: "20-30万档：可叠加国补" };
        if (p >= 70000) return { amount: 600, tier: "7-20万档：可叠加国补" };
        return { amount: 0, tier: "未达7万门槛" };
      },
      note: "宝安区商务局明确规则：无论下方选择市级购新补贴还是国家报废/置换更新补贴，均可额外叠加宝安区新车商业保费补贴。",
      sourceDate: "2026.11.20 核实 · 有效期至 2026.12.31",
      sourceTitle: "深圳宝安区2026购车保费补贴官方规则汇总 ↗",
      sourceUrl: "https://m.bendibao.com/show891776.html"
    }
  ];

  // 已核实的 2026 年各地区新购补贴（全部按折后开票价自动计算、不可手动改；无2026普惠新购补贴地区明确标注「该地区无新购补贴」）
  const NEW_BUY_REGIONS = [
    {
      key: "xian",
      name: "西安市",
      hasSubsidy: true,
      label: "西安市 — 2026 新能源市级新购补贴（开票价 2%，上限 ¥10,000）",
      calc: (p) => ({
        amount: Math.min(Math.round(p * 0.02), 10000),
        tag: "开票价 2%（上限1万）"
      }),
      note: "2026 年西安市新能源乘用车纯新购市补：按购车发票含税价 2% 补贴（最高 ¥10,000），通过「i西安」App 申报（不可与国家以旧换新叠加）。另：若所购车型符合 2026 新上市新款目录，发票 15 万以上还可额外追加 ¥3,000 及有奖发票抽奖。",
      sourceDate: "2026.12.15 核实有效 · 申领入口：i西安 App",
      sourceTitle: "西安2026国补/市补/区补规则详单 ↗",
      sourceUrl: "https://feng.ifeng.com/c/8ysVcBtmzDe"
    },
    {
      key: "guangzhou",
      name: "广州市",
      hasSubsidy: true,
      label: "广州市 — 2026「广东优品购」汽车购新补贴（15万+补 ¥5,000）",
      calc: (p) => {
        if (p >= 150000) return { amount: 5000, tag: "15万+档（政府官宣）" };
        if (p >= 80000) return { amount: 4000, tag: "8-15万档" };
        if (p >= 60000) return { amount: 2000, tag: "6-8万档" };
        return { amount: 0, tag: "未达6万门槛" };
      },
      note: "广州市商务局《2026年“广东优品购”广州市促进汽车消费活动操作指引》：2026年5月1日–12月31日购车，发票含税价 15 万元（含）以上统一补贴 ¥5,000/辆（云闪付/懂车帝专区申领，先到先得）。",
      sourceDate: "2026.05.01–2026.12.31 · 广州市商务局官网",
      sourceTitle: "广州市商务局《2026年“广东优品购”汽车消费活动操作指引》原文 ↗",
      sourceUrl: "https://sw.gz.gov.cn/gkmlpt/content/10/10797/post_10797928.html"
    },
    {
      key: "hangzhou",
      name: "杭州市（西湖/临平）",
      hasSubsidy: true,
      label: "杭州市（西湖/临平区）— 2026年末新车促消费+险补（20-30万¥5,500 / 30万+¥7,500）",
      calc: (p) => {
        if (p >= 300000) return { amount: 7500, tag: "30万+档（含1500险补）" };
        if (p >= 200000) return { amount: 5500, tag: "20-30万档（含1500险补）" };
        if (p >= 100000) return { amount: 3000, tag: "10-20万档（含1000险补）" };
        return { amount: 0, tag: "未达门槛" };
      },
      note: "2026.11.23–12.31 杭州西湖区/临平区新车促消费叠加保险补贴（云闪付申领，不可与上方同一区补重复计入，也不可与国补以旧换新叠加）。",
      sourceDate: "2026.11.24 发布 · 有效期至 2026.12.31",
      sourceTitle: "杭州网·西湖区/临平区2026年末汽车消费补贴公告 ↗",
      sourceUrl: "https://hznews.hangzhou.com.cn/jingji/content/2026-11/24/content_9376171.htm"
    },
    {
      key: "chengdu",
      name: "成都市（高新/双流）",
      hasSubsidy: true,
      label: "成都市（高新/双流区）— 2026四季度新车补贴（20-30万¥6,000 / 30-40万¥8,000）",
      calc: (p) => {
        if (p >= 400000) return { amount: 10000, tag: "40万+档" };
        if (p >= 300000) return { amount: 8000, tag: "30-40万档" };
        if (p >= 200000) return { amount: 6000, tag: "20-30万档" };
        if (p >= 100000) return { amount: 4000, tag: "10-20万档" };
        return { amount: 0, tag: "未达门槛" };
      },
      note: "成都高新区第四轮（扩容至8000万，截至2026.12.31）/ 双流区四季度新车消费补贴，云闪付 App 申报（若已在上方勾选同一成都区补请勿重复叠加）。",
      sourceDate: "2026.11.22 扩容 · 有效期至 2026.12.31",
      sourceTitle: "成都高新区2026第四轮汽车消费补贴扩容公告 ↗",
      sourceUrl: "https://feng.ifeng.com/c/8yGl2I3BOfe"
    },
    {
      key: "beijing",
      name: "北京市",
      hasSubsidy: false,
      label: "北京市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实北京市商务局 2026 年政策：北京当前执行国家汽车以旧换新（报废/置换更新），该地区无市级普惠现金新购补贴。",
      sourceDate: "2026.02.05 发布 · 北京市商务局官网",
      sourceTitle: "北京市商务局《北京市2026年汽车以旧换新补贴实施方案》 ↗",
      sourceUrl: "https://sw.beijing.gov.cn/zwxx/2024zcwj/2024gfxwj/202602/t20260205_4493850.html"
    },
    {
      key: "shanghai",
      name: "上海市",
      hasSubsidy: false,
      label: "上海市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实上海市 2026 年政策：上海当前以新能源免费绿牌及摇号制汽车以旧换新（置换/报废）为主，该地区无统一市级现金新购补贴。",
      sourceDate: "2026 政策发布 · 上海市人民政府网",
      sourceTitle: "上海市人民政府统一政策发布平台（2026以旧换新） ↗",
      sourceUrl: "https://www.shanghai.gov.cn/zhengce/detail?businessId=e4d6aa6faf4a4b84a48dcf12c37b5914&siteId=0023"
    },
    {
      key: "suzhou",
      name: "苏州市",
      hasSubsidy: false,
      label: "苏州市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实苏州市人民政府 2026 年细则：苏州当前重点落实国家汽车报废更新与置换更新补贴，该地区无统一市级普惠新购补贴。",
      sourceDate: "2026.02.14 发布 · 苏州市人民政府网",
      sourceTitle: "苏州市人民政府《2026年苏州汽车以旧换新补贴活动细则》 ↗",
      sourceUrl: "https://www.suzhou.gov.cn/szsrmzf/bmdt/202602/0d0f032f9d8e4a18af2d0eea9364dbfe.shtml"
    },
    {
      key: "shenzhen",
      name: "深圳市（纯市补无普惠/区补见上方）",
      hasSubsidy: false,
      label: "深圳市 — 该地区无统一市级固定新购补贴（区补消费券见上方宝安区 · ¥0）",
      calc: () => ({ amount: 0, tag: "区补见上方A区" }),
      note: "深圳当前在途的 2026 补贴主要为国家报废/置换更新，以及宝安区“欢购爱车”消费券与保费补贴（可在上方「A. 地方区补」中选择宝安区并查看官方来源）。",
      sourceDate: "2026.11.20 核实 · 深圳各区商务局汇总",
      sourceTitle: "2026年深圳各区购车补贴标准汇总 ↗",
      sourceUrl: "https://m.bendibao.com/show891776.html"
    },
    {
      key: "wuhan",
      name: "武汉市",
      hasSubsidy: false,
      label: "武汉市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实：武汉市 2026 年当前以湖北省汽车报废更新/置换更新国补为主，暂无经核实的统一普惠新能源纯新购现金补贴。",
      sourceDate: "2026全年 · 国家两新政策总文",
      sourceTitle: "国家发改委《2026年消费品以旧换新政策通知》 ↗",
      sourceUrl: "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202512/t20251230_1402851.html"
    },
    {
      key: "nanjing",
      name: "南京市",
      hasSubsidy: false,
      label: "南京市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实：南京市 2026 年当前以江苏省汽车置换/报废国补为主，暂无经核实的统一普惠纯新购现金补贴。",
      sourceDate: "2026全年 · 国家两新政策总文",
      sourceTitle: "国家发改委《2026年消费品以旧换新政策通知》 ↗",
      sourceUrl: "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202512/t20251230_1402851.html"
    },
    {
      key: "hefei",
      name: "合肥市",
      hasSubsidy: false,
      label: "合肥市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实：合肥市 2026 年当前以安徽省汽车报废/置换国补为主，暂无经核实的统一普惠纯新购现金补贴。",
      sourceDate: "2026全年 · 国家两新政策总文",
      sourceTitle: "国家发改委《2026年消费品以旧换新政策通知》 ↗",
      sourceUrl: "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202512/t20251230_1402851.html"
    },
    {
      key: "chongqing",
      name: "重庆市",
      hasSubsidy: false,
      label: "重庆市 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "经核实：重庆市 2026 年当前以国家报废/置换更新补贴为主，暂无经核实的统一普惠纯新购补贴。",
      sourceDate: "2026全年 · 国家两新政策总文",
      sourceTitle: "国家发改委《2026年消费品以旧换新政策通知》 ↗",
      sourceUrl: "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202512/t20251230_1402851.html"
    },
    {
      key: "other_none",
      name: "其他地区",
      hasSubsidy: false,
      label: "其他地区 — 该地区无新购补贴（¥0）",
      calc: () => ({ amount: 0, tag: "无新购补贴" }),
      note: "暂未检索到该地区 2026 年仍在有效期内的官方新能源纯新购现金补贴（有旧车可切换「置换补贴」或「报废补贴」享全国统一国补）。",
      sourceDate: "2026全年 · 全国统一以旧换新平台",
      sourceTitle: "全国汽车流通信息管理系统（商务部官方平台） ↗",
      sourceUrl: "https://qclt.mofcom.gov.cn/"
    }
  ];

  // 小红书高赞推荐配件帖（20篇，支持按物品类型筛选、按最新/最热/收藏多排序、往下刷无限加载；图片直链小红书）
  const ACCESSORIES = [
    {
      id: "mat_3w",
      category: "mat",
      catLabel: "脚垫/后备箱垫",
      title: "3W TPE 全包围专车脚垫 + 后备箱垫实测",
      stars: "★★★★★",
      price: "¥600 – ¥900",
      image: "assets/acc-mat.jpg",
      xhsKeyword: "极氪001 3W脚垫 实拍推荐",
      views: 186000,
      likes: 12400,
      collects: 16800,
      date: "2026-12-16",
      desc: "小红书呼声第一的闭眼入单品。专车开模不卡电门踏板，TPE 环保无异味，水枪一冲即净，也可加配可拆毯面兼顾脚感。",
      pitfall: "避坑：下单一定核对年款（24/25/26/27款滑轨有差异），别买劣质全包皮革丝圈。"
    },
    {
      id: "sun_ice",
      category: "sun",
      catLabel: "遮阳帘/太阳膜",
      title: "冰晶 / 石墨烯物理天幕遮阳帘降温实测",
      stars: "★★★★★",
      price: "¥150 – ¥350",
      image: "assets/acc-sunshade.jpg",
      xhsKeyword: "极氪001 遮阳帘 实测推荐",
      views: 142000,
      likes: 9850,
      collects: 14900,
      date: "2026-12-12",
      desc: "极氪 001 大天幕夏日暴晒刚需！带银胶/石墨烯反射层的分段卡扣或推拉遮阳帘，物理隔热立降车顶烘烤感。",
      pitfall: "避坑：别买吸盘式软垫易晒掉，选购防塌腰记忆钢圈骨架款更服帖。"
    },
    {
      id: "storage_armrest",
      category: "storage",
      catLabel: "储物/收纳盒",
      title: "扶手箱植绒分层收纳盒 + 门把手暗格套装",
      stars: "★★★★★",
      price: "¥50 – ¥120",
      image: "assets/acc-storage.jpg",
      xhsKeyword: "极氪001 扶手箱储物盒 门把手收纳",
      views: 118000,
      likes: 8120,
      collects: 13200,
      date: "2026-12-19",
      desc: "治愈极氪 001 扶手箱太深像“无底洞”和原车镂空门把手漏东西的痛点，墨镜、卡片、数据线分类放置、顺手拿取。",
      pitfall: "避坑：必选植绒内衬或硅胶材质，硬塑料盒过减速带容易产生共振异响。"
    },
    {
      id: "tint_ceramic",
      category: "sun",
      catLabel: "遮阳帘/太阳膜",
      title: "高隔热陶瓷前挡/侧窗太阳膜 + 天幕冰甲攻略",
      stars: "★★★★★",
      price: "¥1,500 – ¥3,500",
      image: "assets/acc-tint.jpg",
      xhsKeyword: "极氪001 太阳膜 隔热膜 推荐避坑",
      views: 215000,
      likes: 15200,
      collects: 21400,
      date: "2026-12-14",
      desc: "无框车门+大面积玻璃必贴隔热膜。前挡选高透陶瓷膜（不挡 ETC/GPS 信号），侧后挡兼顾隔热与隐私防窥。",
      pitfall: "避坑：慎选廉价高金属膜干扰 5G/车机定位；无框车门贴完务必 3 天不升降窗。"
    },
    {
      id: "screen_ar",
      category: "protect",
      catLabel: "中控膜/防踢护板",
      title: "AR 防反光中控 3.5K 大屏 + 仪表盘钢化膜",
      stars: "★★★★☆",
      price: "¥40 – ¥90",
      image: "assets/acc-screen.jpg",
      xhsKeyword: "极氪001 中控钢化膜 AR防反光",
      views: 92000,
      likes: 5640,
      collects: 7900,
      date: "2026-12-18",
      desc: "26款 16寸 3.5K 向日葵中控屏极易沾指纹，贴一片 AR 抗反光疏油层钢化膜，大晴天不反光刺眼，滑动顺滑度比裸屏更爽。",
      pitfall: "避坑：别贴过厚磨砂膜影响屏幕清晰度，选带定位框的 AR 高清膜一次贴成。"
    },
    {
      id: "sill_carbon",
      category: "protect",
      catLabel: "中控膜/防踢护板",
      title: "碳纤纹/钛黑门槛防踢条 + 座椅背防踢垫",
      stars: "★★★★☆",
      price: "¥120 – ¥260",
      image: "assets/acc-sill.jpg",
      xhsKeyword: "极氪001 门槛条 防踢垫 推荐",
      views: 78500,
      likes: 4320,
      collects: 6150,
      date: "2026-12-09",
      desc: "猎装车坐姿偏低，上下车鞋底极易刮花门槛漆面与下门板，家里有娃或宠物更建议同步配后排座椅背防踢垫。",
      pitfall: "避坑：贴前用酒精脱脂擦净；尽量选不破线的无损款，避免影响整车质保。"
    },
    {
      id: "vtol_camping",
      category: "outdoor",
      catLabel: "放电枪/露营装备",
      title: "3.3kW 户外露营外放电枪（带数显漏电保护）",
      stars: "★★★★☆",
      price: "¥180 – ¥350",
      image: "assets/acc-vtol.jpg",
      xhsKeyword: "极氪001 放电枪 露营 推荐",
      views: 134000,
      likes: 8960,
      collects: 11200,
      date: "2026-12-15",
      desc: "释放极氪 001 大电池的露营灵魂！接电磁炉、烧烤盘、咖啡机、投影仪一插即用，周末直接变身移动营地电站。",
      pitfall: "避坑：买大牌带独立开关+过载漏电保护+实时功率数显的 3.3kW 以上规格，安全第一。"
    },
    {
      id: "pillow_suede",
      category: "comfort",
      catLabel: "头枕/舒适内饰",
      title: "原车同色麂皮记忆棉头枕 + 护腰靠垫实测",
      stars: "★★★★★",
      price: "¥120 – ¥280",
      image: "assets/acc-pillow.jpg",
      xhsKeyword: "极氪001 头枕 腰靠 麂皮 推荐",
      views: 109000,
      likes: 7450,
      collects: 10300,
      date: "2026-12-20",
      desc: "运动一体式座椅长途颈部容易悬空，配原车同色翻毛皮/Nappa 皮薄款记忆棉头枕超解乏，跑高速 3 小时不酸颈。",
      pitfall: "避坑：头枕千万别买太厚太硬的款，会向前顶头反而更累，选贴合颈窝的慢回弹款。"
    },
    {
      id: "mat_double",
      category: "mat",
      catLabel: "脚垫/后备箱垫",
      title: "TPE底座 + 可拆雪尼尔双层脚垫｜颜值党必看",
      stars: "★★★★☆",
      price: "¥750 – ¥1,100",
      image: "assets/acc-mat.jpg",
      xhsKeyword: "极氪001 双层脚垫 TPE 毯面",
      views: 84000,
      likes: 5180,
      collects: 7420,
      date: "2026-12-17",
      desc: "兼顾 TPE 防水好打理与豪华绒面脚感！下雨天拆掉上层毯面直接当全天候 TPE 垫用，晴天铺上瞬间拉满座舱高级感。",
      pitfall: "避坑：确认上层毯面带原厂级防滑暗扣，切忌买魔术贴易移位款式。"
    },
    {
      id: "mat_trunk_back",
      category: "mat",
      catLabel: "脚垫/后备箱垫",
      title: "极氪 001 后备箱全包 TPE 垫 + 座椅靠背防脏垫",
      stars: "★★★★★",
      price: "¥220 – ¥380",
      image: "assets/zeekr26-ext-side.jpg",
      xhsKeyword: "极氪001 后备箱垫 座椅靠背垫",
      views: 68500,
      likes: 4190,
      collects: 6840,
      date: "2026-12-06",
      desc: "猎装车后排座椅放倒能秒变 2 米大床/大货仓！装一套分段式靠背防脏垫，拉露营车、自行车、婴儿车完全不怕刮花绒面。",
      pitfall: "避坑：选预留安全座椅 ISOFIX 接口和拉绳开口的专车开模版。"
    },
    {
      id: "storage_trunk_side",
      category: "storage",
      catLabel: "储物/收纳盒",
      title: "后备箱两侧隐藏凹槽收纳盒 + 盖板偷空间神器",
      stars: "★★★★★",
      price: "¥90 – ¥180",
      image: "assets/acc-storage.jpg",
      xhsKeyword: "极氪001 后备箱侧边收纳盒 隐藏储物",
      views: 127000,
      likes: 9120,
      collects: 15600,
      date: "2026-12-21",
      desc: "强迫症狂喜！把极氪 001 后备箱左右深凹槽填平做成带盖暗格，洗车巾、玻璃水、折叠伞全藏进去，后备箱永远整洁如新。",
      pitfall: "避坑：认准盖板带拉环且植绒色与原车后备箱一致的 TPE 软框版，不异响。"
    },
    {
      id: "storage_under_screen",
      category: "storage",
      catLabel: "储物/收纳盒",
      title: "中控屏下方磁吸抽纸盒 + 水杯硅胶限位垫",
      stars: "★★★★☆",
      price: "¥35 – ¥85",
      image: "assets/zeekr26-interior.jpg",
      xhsKeyword: "极氪001 中控屏后收纳 硅胶杯垫",
      views: 61000,
      likes: 3480,
      collects: 5210,
      date: "2026-12-03",
      desc: "解决前排抽纸没处放、瑞幸/星巴克细杯在原车杯架里晃荡异响的问题，几十块钱提升每天通勤的顺手度。",
      pitfall: "避坑：26款新款中控台与老款有细微弧度差异，买前问客服确认支持 26款。"
    },
    {
      id: "sun_retractable",
      category: "sun",
      catLabel: "遮阳帘/太阳膜",
      title: "极氪 001 免拆电动/手动卷轴天幕遮阳帘对比",
      stars: "★★★★☆",
      price: "¥380 – ¥1,600",
      image: "assets/acc-sunshade.jpg",
      xhsKeyword: "极氪001 伸缩遮阳帘 卷帘 实测",
      views: 97000,
      likes: 6230,
      collects: 9850,
      date: "2026-12-11",
      desc: "嫌分段式遮阳帘夏天装、冬天拆太麻烦的车主最爱！免打孔卡装在顶棚边框，阴天一拉打开看星空，大太阳一秒闭合隔热。",
      pitfall: "避坑：优先选卡扣无损安装款，注意核实是否影响原车光感天幕/星空顶视线。"
    },
    {
      id: "protect_chassis",
      category: "protect",
      catLabel: "中控膜/防踢护板",
      title: "电池底盘铝镁合金护板到底要不要装？车主真实复盘",
      stars: "★★★☆☆",
      price: "¥450 – ¥850",
      image: "assets/zeekr26-ext-front.jpg",
      xhsKeyword: "极氪001 电池护板 锰钢 铝镁合金 避坑",
      views: 158000,
      likes: 8740,
      collects: 12900,
      date: "2026-12-08",
      desc: "常跑川藏/乡间碎石路的车友建议装轻量化铝镁合金护板防托底；纯城市柏油路通勤其实原厂电池装甲已够用，按路况按需上。",
      pitfall: "避坑：千万别买过重劣质铁板，必须选预留原厂散热孔位与原孔无损安装的型号。"
    },
    {
      id: "comfort_bed",
      category: "comfort",
      catLabel: "头枕/舒适内饰",
      title: "极氪 001 露营/午休专车充气床垫 + 遮光隐私帘",
      stars: "★★★★★",
      price: "¥280 – ¥650",
      image: "assets/acc-vtol.jpg",
      xhsKeyword: "极氪001 车载床垫 露营大床模式",
      views: 149000,
      likes: 11300,
      collects: 18400,
      date: "2026-12-20",
      desc: "把极氪 001 打造成移动五星午休房！放倒后排铺上专车自动充气记忆棉床垫，再开驻车舒享空调 + 遮光帘，午休露营爽翻。",
      pitfall: "避坑：选带头枕延伸支撑板的高密度海绵垫，填平后排与前排之间空隙不悬空。"
    },
    {
      id: "comfort_scent",
      category: "comfort",
      catLabel: "头枕/舒适内饰",
      title: "极氪 001 原车香氛平替补充装 + 麂皮安全带护肩",
      stars: "★★★★☆",
      price: "¥60 – ¥160",
      image: "assets/zeekr26-5th-interior.jpg",
      xhsKeyword: "极氪001 香氛平替 内饰好物",
      views: 53000,
      likes: 3120,
      collects: 4980,
      date: "2026-12-05",
      desc: "原厂香氛盒用完直接买平替芯片/补充芯省一半钱，木质调/雪松调高级不晕车；搭配极简麂皮护肩告别安全带勒脖子。",
      pitfall: "避坑：避开劣质液体香水挥发腐蚀中控皮质，优先选干式固体香片或原位芯片。"
    },
    {
      id: "outdoor_fridge",
      category: "outdoor",
      catLabel: "放电枪/露营装备",
      title: "压缩机车载冷暖冰箱（后备箱下沉格专车适配）",
      stars: "★★★★☆",
      price: "¥899 – ¥1,699",
      image: "assets/acc-vtol.jpg",
      xhsKeyword: "极氪001 车载冰箱 后备箱下沉 适配",
      views: 88000,
      likes: 5490,
      collects: 8320,
      date: "2026-12-13",
      desc: "没有选装原厂冰箱也能轻松拥有！极氪 001 后备箱自带 12V 电源口和超大下沉空间，塞一台 15L–20L 压缩机冰箱，夏天随时喝冰可乐。",
      pitfall: "避坑：买前务必量清下沉格高度与散热风道间隙，优先选能制冷结冰的压缩机款。"
    },
    {
      id: "outdoor_roofbox",
      category: "outdoor",
      catLabel: "放电枪/露营装备",
      title: "猎装车灵魂：低风阻车顶行李箱 + 横杆实拍分享",
      stars: "★★★★☆",
      price: "¥2,200 – ¥4,800",
      image: "assets/zeekr26-5th-rear.jpg",
      xhsKeyword: "极氪001 车顶行李箱 横杆 改装实拍",
      views: 172000,
      likes: 13800,
      collects: 14100,
      date: "2026-12-10",
      desc: "极氪 001 装上超薄亮黑车顶箱直接封神瓦罐姿态！滑雪板、天幕帐篷全扔车顶，车内空间丝毫不挤，回头率拉满。",
      pitfall: "避坑：装完车高增加约 35–40cm，进老小区地库务必注意限高杆，高速电耗约增 8–12%。"
    },
    {
      id: "tech_usb_dashcam",
      category: "tech",
      catLabel: "车载数码/拓展",
      title: "行车记录仪车规级耐高温 256G U盘 + 读卡器套装",
      stars: "★★★★★",
      price: "¥95 – ¥180",
      image: "assets/acc-screen.jpg",
      xhsKeyword: "极氪001 行车记录仪 U盘 哨兵模式 推荐",
      views: 112000,
      likes: 6890,
      collects: 11700,
      date: "2026-12-21",
      desc: "开启哨兵模式与行车记录必备！普通塑料 U 盘夏天暴晒极易掉盘报错，换成耐高温固态车规级 U 盘/白卡稳如老狗。",
      pitfall: "避坑：认准耐 85℃ 高温 + 高擦写寿命（MLC/TLC 耐久卡），容量 128G/256G 最稳。"
    },
    {
      id: "tech_phone_mount",
      category: "tech",
      catLabel: "车载数码/拓展",
      title: "极氪 001 无损磁吸手机支架（左侧出风口 / 屏幕侧边）",
      stars: "★★★★☆",
      price: "¥55 – ¥135",
      image: "assets/zeekr26-interior.jpg",
      xhsKeyword: "极氪001 手机支架 磁吸 无损 推荐",
      views: 74000,
      likes: 4210,
      collects: 6090,
      date: "2026-12-07",
      desc: "虽然 001 车机导航已很好用，但等红灯回消息或副驾刷剧配一个隐藏式 MagSafe 磁吸支架还是极香，不挡出风口也不挡视线。",
      pitfall: "避坑：不要用粘在中控台皮面上的 3M 强力底座，夏天暴晒容易留胶鼓包。"
    }
  ];

  // ------------------------------------------------------------------
  // 1B. 2027款最新改款 & 每日实时同步数据（默认内嵌快照，启动时自动从 data/live-data.json 热更新）
  // ------------------------------------------------------------------
  const DEFAULT_LIVE_DATA = {
    meta: {
      lastUpdated: "2026-12-25",
      lastUpdatedTime: "2026-12-25 17:30 CST",
      refreshCadence: "每日自动联网核验（09:30）",
      priceStatus: "presale_tbd",
      priceStatusLabel: "小订进行中 · 正式价待 2027.01.08 揭晓"
    },
    schedule: {
      presaleStarted: true,
      presaleStartDate: "2026-12-24 19:00",
      presaleTitle: "2027款极氪 001 已开启小订",
      presaleBenefitHighlight: "2,000元意向金 抵 7,000元尾款",
      presaleSubText: "12月24日 19:00 已开启预售直播与小订 · 下方可提前预设 2027款选配并对比 2026款现款",
      launchOrderTargetISO: "2027-01-08T10:00:00+08:00",
      launchDateLabel: "2027.01.08 10:00",
      launchSubLabel: "暂定早 10:00 开启大定 · 上市即交付",
      launchLiveTimeText: "1月8日 晚上 19:00 将举行官方上市发布会直播 · 揭晓全系首发价与蝙蝠侠套装售价"
    },
    model2027: {
      pricingPublished: false,
      officialLaunchAnnouncement: "截至 2026年12月25日，2027款极氪 001 已开启小订但尚未公布最终售价；下方配置均可提前预设试算，1月8日官方公布首发价后本页每日刷新自动同步真实指导价。",
      presaleBenefit: {
        enabledByDefault: true,
        deposit: 2000,
        credit: 7000,
        netSave: 5000,
        badge: "小订权益 2000抵7000（净省 ¥5,000）",
        desc: "2026年12月24日–2027年1月8日上市前支付 ¥2,000 意向金，锁单时可抵扣 ¥7,000 购车尾款（实际净省 ¥5,000）；正式上市追加现金/保险权益后本页将自动同步。"
      },
      newsFeed: [
        {
          id: "news-20261224-presale",
          date: "2026-12-24",
          tag: "官方重磅",
          tagType: "hot",
          title: "2027款极氪 001 正式开启小订：2,000元意向金抵7,000元尾款",
          summary: "官方于 12月24日 晚间开启 2027款极氪 001 小订并同步推进展车到店。正式上市定档 2027年1月8日 并实现“上市即交付”，暂定早 10:00 开启大定、当晚 19:00 举行官方上市直播揭晓最终售价。"
        },
        {
          id: "news-20261224-batman",
          date: "2026-12-24",
          tag: "DC联名",
          tagType: "gold",
          title: "全系可选「蝙蝠侠限量套装」：标准版与 Plus 碳纤版双方案，含70+哥谭彩蛋",
          summary: "极氪 × 华纳兄弟 DC 深度联名，Max/Ultra/Ultra+ 全系均可加装且原厂资质免备案。001 FR 同款暗夜空力包围 + 锻造碳纤维尾翼最高带来 178kg 下压力；座舱埋藏小丑紫冷暖冰箱内衬/后排杯架、前备箱限定黄玻璃水盖、19:39 哥谭仪表及披风 EVA 机器人等 70+ 彩蛋。"
        },
        {
          id: "news-20261224-trims",
          date: "2026-12-24",
          tag: "版型精简",
          tagType: "info",
          title: "版型收拢为 Max / Ultra / Ultra+ 三档，全系标配 95度 12C 金砖电池",
          summary: "Max（370kW单电机后驱+CCD）、Ultra（680kW双电机四驱+标配双腔空悬）、Ultra+（四驱满配：星空顶/分区调光天幕/自动门/16寸3.5K旋转屏）。全系标配 900V 兆瓦智充与 95kWh 12C 金砖（5.5分钟快充），均可选装 103kWh 麒麟电池（最高 810km，百公里电耗低至 13.6kWh）。"
        },
        {
          id: "news-20261224-luxury",
          date: "2026-12-24",
          tag: "标配升级",
          tagType: "green",
          title: "21寸+四活塞/4680W音响全系下放 · 零重力/伊姆斯躺椅互斥选配 & 9车漆5内饰",
          summary: "常规版标配 21英寸轮毂+四活塞卡钳（支持免费降级 19寸，或升级 22寸锻造+Brembo六活塞）、全车 3D 按摩、29扬 4680W 音响与 Thor-U 700TOPS 智驾；提供「副驾零重力座椅」与后排「伊姆斯躺椅」互斥选配（二选一），四驱版可选原厂 KW 绞牙避震（选后取消标配双腔空悬），并支持 001 FR 同款碳纤维尾翼/后视镜选装。"
        },
        {
          id: "news-20261225-price-guess",
          date: "2026-12-25",
          tag: "硬件对账预测",
          tagType: "warn",
          title: "定价逻辑重算：95度后驱 Max 门槛大概率低于 26.98万，Ultra 锚定 26.98–27.98万",
          summary: "按硬件对账：27款 Max 相比老款 26.98万 95四驱少了前电机、相比老款 103后驱少了三元锂电池差价，合理起步价大概率下探至 24.98–25.98万；Ultra 相当于老款 95四驱 Max 标配送双腔空悬（或老款 29.98万 Ultra 减电池差价），落在 26.98–27.98万；Ultra+ 同理看齐 29.98–30.98万——三档加选 103度麒麟电池(+2万)后正好精准对齐老款 26.98 / 29.98 / 32.98万！"
        }
      ],
      pricePredictions: [
        {
          target: "2027款 Max 版（95度单电机后驱 · CCD）",
          range: "24.98 – 25.98 万",
          presetPrice: 249800,
          basis: "对比老款 26.98万 95四驱少了前电机、对比老款 26.98万 103后驱电池改为 95度磷酸铁锂金砖，起步门槛必然低于 26.98万；预设 24.98万（选装 103度麒麟电池 +2万正好 26.98万对齐老款 103后驱 Max）。"
        },
        {
          target: "2027款 Ultra 版（95度双电机四驱 · 标配双腔空悬）",
          range: "26.98 – 27.98 万",
          presetPrice: 279800,
          basis: "等于老款 95四驱 Max（26.98万）升级标配送闭式双腔空悬，同时等于老款 103四驱 Ultra（29.98万）将 103度三元锂换为 95度金砖省出约 2万差价；叠加竞品蔚来新 ET5T 27.88万压力，预计锁定 26.98–27.98万（选 103度电池后回到 29.98万）。"
        },
        {
          target: "2027款 Ultra+ 版（95度四驱满配旗舰）",
          range: "29.98 – 30.98 万",
          presetPrice: 309800,
          basis: "拉满星空顶、分区调光天幕、智能感应自动门与 16寸旋转屏，相比老款 32.98万 103四驱 Ultra+ 标配改为 95度金砖（约省 2万电池差价），合理区间 29.98–30.98万（选 103度电池后正好回到 32.98万）。"
        },
        {
          target: "103度宁德时代麒麟电池包（全系可选装）",
          range: "+1.50 – 2.00 万",
          presetPrice: 20000,
          basis: "95度磷酸铁锂金砖升级至 103度宁德时代三元锂麒麟电池的常规成本价差，三档选装后与 2026款 103度对应版型形成严丝合缝的价格锚点。"
        },
        {
          target: "🦇 蝙蝠侠限量套装（标准版 / Plus 碳纤版）",
          range: "标准版约 1.5–2.2 万 / Plus 约 2.8–3.8 万",
          presetPrice: 18000,
          basis: "标准版含暗黑专属车漆+FR同款暗夜空力包围+21寸熏黑四活塞黄卡钳+70+哥谭麂皮座舱与车机皮肤；Plus 版再升级锻造碳纤维尾翼/后视镜壳+22寸暗影黑锻造轮毂+Brembo六活塞黄卡钳打孔盘。"
        }
      ],
      trims: [
        {
          id: "27_max",
          shortName: "27款 Max 后驱",
          fullName: "2027款 极氪 001 Max 版（单电机后驱）",
          badge: "拉低门槛 · 最高 810km",
          featured: false,
          special: false,
          officialPrice: null,
          estPrice: 249800,
          estRange: "预测 24.98 – 25.98万（待1.8官宣）",
          driveType: "后置单电机 370kW（503马力）",
          accel: "4.98 秒",
          cltc95: 760,
          cltc103: 810,
          summary: "标配 95度12C金砖(760km) · 后驱CCD · 选103度麒麟达810km(电耗13.6度)",
          highlights: [
            "对比26款减配为单电机后驱+95度金砖，起步价预计显著低于 26.98 万",
            "标配 95kWh 12C 金砖（1.32MW 5.5min快充 · 760km），可选 103kWh 麒麟（810km）",
            "标配 21寸轮毂+四活塞卡钳（可免费降19寸）、全车3D按摩 + 29扬 4680W 音响",
            "支持选配「副驾零重力」或「伊姆斯躺椅」（互斥二选一）及全系可选蝙蝠侠限量套装"
          ],
          standardOptions: [],
          wheelStandardTop: false,
          supportsKW: false,
          includedBadges: [
            "全栈 900V 兆瓦智充（峰值 1.32MW · 95度 12C 最快 5.5 分钟）+ 220V/6kW 外放电",
            "标配 21英寸轮毂 + 四活塞卡钳（支持免费降级 19寸长续航轮毂）",
            "全车座椅 3D 深层按摩 + 前后通风加热 + 29扬 4680W 音响 + 39.3寸 AR-HUD",
            "激光雷达 + 英伟达 Thor-U 700TOPS 智驾 + CCD 电磁减振 + 智能魔毯"
          ],
          insFactor: 0.94,
          insNote: "27款后驱 Max · 单电机+25万级车损基准系数"
        },
        {
          id: "27_ultra",
          shortName: "27款 Ultra 四驱",
          fullName: "2027款 极氪 001 Ultra 版（双电机四驱）",
          badge: "四驱空悬 · 性价比甜点",
          featured: true,
          special: false,
          officialPrice: null,
          estPrice: 279800,
          estRange: "预测 26.98 – 27.98万（待1.8官宣）",
          driveType: "双电机四驱 680kW（925马力）",
          accel: "2.83 秒",
          cltc95: 710,
          cltc103: 762,
          summary: "≈老款95四驱Max标配送双腔空悬 · 925马力(2.83s) · 可选103度/KW绞牙",
          highlights: [
            "硬件≈26款95四驱Max升级标配双腔空悬（或老款29.98万Ultra换95度金砖）",
            "680kW / 925马力双电机四驱 · 零百加速 2.83 秒 · 极速 280km/h",
            "标配闭式双腔空气悬架（85mm行程 / 121-206mm离地间隙）+ CCD + 魔毯",
            "标配 95kWh 12C 金砖（710km），可选 103kWh 麒麟（762km）及原厂 KW 绞牙避震"
          ],
          standardOptions: [],
          wheelStandardTop: false,
          supportsKW: true,
          includedBadges: [
            "680kW 双电机四驱（2.83s 破百）+ 闭式双腔空气悬架（85mm行程，选KW绞牙将取消）",
            "标配 21英寸轮毂 + 四活塞卡钳（可免费降 19寸 或 升级 22寸六活塞）",
            "全栈 900V 兆瓦智充 + 全车 3D 按摩 + 29扬 4680W 音响 + 39.3寸 AR-HUD",
            "激光雷达 + Thor-U 700TOPS + 支持选配零重力/伊姆斯躺椅(二选一)及 KW 绞牙"
          ],
          insFactor: 1.05,
          insNote: "27款四驱 Ultra · 925马力四驱+双腔空悬系数"
        },
        {
          id: "27_ultraplus",
          shortName: "27款 Ultra+ 旗舰",
          fullName: "2027款 极氪 001 Ultra+ 版（四驱豪华旗舰）",
          badge: "满配旗舰 · 星空顶/自动门",
          featured: false,
          special: true,
          officialPrice: null,
          estPrice: 309800,
          estRange: "预测 29.98 – 30.98万（待1.8官宣）",
          driveType: "双电机四驱 680kW（925马力）",
          accel: "2.83 秒",
          cltc95: 690,
          cltc103: 730,
          summary: "四驱双腔空悬 + 标配星空顶/分区调光天幕/智能自动门/16寸3.5K旋转屏",
          highlights: [
            "硬件≈老款32.98万Ultra+标配切为95度金砖，起步价有望下探至 29.98–30.98万",
            "原厂标配浩瀚星空顶 + 新一代 LV 分区调光天幕",
            "原厂标配智能感应自动门（4门无框+脚踢尾门）+ 16英寸 3.5K 旋转中控屏",
            "标配 95kWh 12C 金砖（690km），可选 103kWh 麒麟（730km）、KW 绞牙及蝙蝠侠套装"
          ],
          standardOptions: ["autoDoor", "skyRoof"],
          wheelStandardTop: false,
          supportsKW: true,
          includedBadges: [
            "原厂标配：浩瀚星空顶（500颗星光）+ 水墨色 LV 分区调光天幕（10区10挡）",
            "原厂标配：智能感应自动门（4门无框 + 脚踢尾门）",
            "原厂标配：16英寸 3.5K 向日葵旋转中控屏 + 8英寸 2K 后排娱乐控制屏",
            "680kW 四驱 2.83s + 闭式双腔空气悬架（选KW绞牙将取消）+ 21寸四活塞 + 4680W 音响"
          ],
          insFactor: 1.13,
          insNote: "27款四驱 Ultra+ · 自动门/星空顶/双腔空悬高配系数"
        }
      ],
      batteryOptions: [
        {
          id: "bat_95",
          name: "95kWh 神盾金砖电池（全系标配）",
          short: "95度 12C 金砖",
          chemistry: "磷酸铁锂 · 12C 兆瓦超充",
          chargeTime: "10%–80% 最快 5.5 分钟",
          officialPrice: 0,
          estPrice: 0,
          desc: "全系标配无需加价，支持 900V 兆瓦桩 12C 极速补能，Max 760km / Ultra 710km / Ultra+ 690km"
        },
        {
          id: "bat_103",
          name: "103kWh 宁德时代麒麟电池（长续航选装）",
          short: "103度 6C 麒麟",
          chemistry: "三元锂 · 6C 超快充",
          chargeTime: "10%–80% 约 10 分钟",
          officialPrice: null,
          estPrice: 20000,
          desc: "长途刚需选装，CLTC 续航跃升至 Max 810km / Ultra 762km / Ultra+ 730km（选装价待 1.8 公布，预设参考 +¥20,000）"
        }
      ],
      batmanPackages: [
        {
          id: "none",
          name: "不选装蝙蝠侠套装（常规版）",
          shortName: "常规猎装外观",
          badge: "标准选配",
          officialPrice: 0,
          estPrice: 0,
          includesPaint: false,
          includesWheel: false,
          includesInterior: false,
          includesCarbon: false,
          summary: "自由搭配 9 款常规车漆、5 款内饰与各尺寸轮毂",
          items: []
        },
        {
          id: "batman_std",
          name: "🦇 蝙蝠侠限量套装（标准版）",
          shortName: "蝙蝠侠标准版",
          badge: "DC联名 · 原厂免备案",
          officialPrice: null,
          estPrice: 18000,
          includesPaint: true,
          includesWheel: true,
          includesInterior: true,
          includesCarbon: false,
          allowedPaints: ["black", "matte_rock_gray"],
          summary: "专属暗黑车漆 + 暗夜黑黄空力包围 + 21寸熏黑四活塞黄卡钳 + 70+处哥谭麂皮座舱与车机主题",
          items: [
            "专属暗黑车漆二选一：极夜黑 / 哑光岩灰（已含在套装内，不重复收车漆费）",
            "暗夜空气动力学包围：熏黑破风前唇 + 侧裙空气分离器 + 尾部扩散器（暗夜黄饰条）",
            "21英寸星环运动熏黑轮毂 + Brembo 四活塞黄色制动卡钳",
            "C柱专属蝙蝠徽标包围 + 外后视镜蝙蝠标志照地迎宾灯",
            "哥谭暗夜座舱：大面积 Dinamica 麂皮绒 + 暗夜黄缝线/安全带/方向盘12点回正标 + 70+处IP彩蛋",
            "四屏数字联动（专属开机动画/哥谭壁纸/解闭锁音效/披风 EVA 助手）+ 限定交车礼盒"
          ]
        },
        {
          id: "batman_plus",
          name: "🦇 蝙蝠侠限量套装 Plus（进阶碳纤赛道版）",
          shortName: "蝙蝠侠 Plus 版",
          badge: "满血蝙蝠战车 · 锻碳+六活塞",
          officialPrice: null,
          estPrice: 32000,
          includesPaint: true,
          includesWheel: true,
          includesInterior: true,
          includesCarbon: true,
          allowedPaints: ["black", "matte_rock_gray"],
          summary: "标准版全套 + 锻造碳纤维尾翼 & 后视镜壳 + 22寸暗影黑锻造轮毂 + Brembo 六活塞黄卡钳打孔盘",
          items: [
            "包含「蝙蝠侠限量套装（标准版）」全部外观、哥谭麂皮座舱、四屏数字联动与限定礼盒",
            "核心升级：原厂大理石纹理「锻造碳纤维风刃滑翔运动尾翼」（提供额外下压力）",
            "核心升级：原厂「锻造碳纤维轻量化外后视镜壳体」",
            "核心升级：22英寸暗影黑锻造轮毂 + Brembo 六活塞黄色卡钳 + 大尺寸打孔制动盘",
            "全系 Max / Ultra / Ultra+ 均可加装，原厂公告合法上路免备案"
          ]
        }
      ],
      paints: [
        {
          id: "matte_rock_gray",
          name: "哑光岩灰",
          isNew: true,
          tag: "27款新增主打",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #68707a 0%, #3d434b 55%, #555d66 100%)",
          border: "#475569",
          desc: "2027款全新主打哑光磨砂车漆（灵感源自地理风貌，蝙蝠侠套装专属可选色之一）"
        },
        {
          id: "white",
          name: "极昼白",
          isNew: false,
          tag: "经典免费",
          price: 0,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #ffffff 0%, #e7ecf2 100%)",
          border: "#cbd5e1",
          desc: "官方免费标配车漆（经典耐看，可搭撞色黑顶）"
        },
        {
          id: "black",
          name: "极夜黑",
          isNew: false,
          tag: "经典免费",
          price: 0,
          allowContrastRoof: false,
          swatch: "linear-gradient(135deg, #2d3138 0%, #0d0f12 100%)",
          border: "#1f2937",
          desc: "官方免费标配车漆（蝙蝠侠套装专属可选色之一，原厂同色黑顶）"
        },
        {
          id: "glacier_silver",
          name: "冰川银",
          isNew: false,
          tag: "高质感金属",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #dce4ee 0%, #9aa7b8 100%)",
          border: "#94a3b8",
          desc: "液态金属质感银灰车漆，猎装线条光影感拉满"
        },
        {
          id: "star_gray",
          name: "星穹灰",
          isNew: false,
          tag: "高定车漆",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #8b95a5 0%, #565f6d 100%)",
          border: "#4b5563",
          desc: "低饱和科技金属灰，耐脏高级"
        },
        {
          id: "green",
          name: "猎装绿",
          isNew: false,
          tag: "招牌车色",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #3c6e57 0%, #1c3a2d 100%)",
          border: "#14532d",
          desc: "极氪 001 招牌复古猎装绿，阳光下呈墨绿金属光泽"
        },
        {
          id: "beige",
          name: "晨雾米",
          isNew: false,
          tag: "温润轻奢",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #eee6d8 0%, #cfc3ae 100%)",
          border: "#b8ab96",
          desc: "温和雅致莫兰迪暖米色"
        },
        {
          id: "purple_star",
          name: "星际紫",
          isNew: false,
          tag: "个性亮紫",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #7c5fa8 0%, #48326b 100%)",
          border: "#5b4282",
          desc: "年轻潮流星际紫，极具回头率"
        },
        {
          id: "purple_dark",
          name: "暗夜紫",
          isNew: false,
          tag: "神秘深紫",
          price: 6000,
          allowContrastRoof: true,
          swatch: "linear-gradient(135deg, #4b3869 0%, #241938 100%)",
          border: "#3b2c54",
          desc: "深邃暗夜神秘紫，暗光近黑、强光泛紫"
        }
      ],
      interiors: [
        {
          id: "glacier_gray",
          name: "冰川灰",
          isNew: true,
          price: 0,
          swatch: "linear-gradient(135deg, #e5eaef 0%, #b7c2ce 100%)",
          border: "#94a3b8",
          desc: "2027款全新清爽通透浅灰内饰（全系免费选配）"
        },
        {
          id: "polar_white",
          name: "极地白",
          isNew: false,
          price: 0,
          swatch: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
          border: "#cbd5e1",
          desc: "高洁轻奢纯白座舱，视觉空间显大"
        },
        {
          id: "moon_blue",
          name: "月影蓝",
          isNew: false,
          price: 0,
          swatch: "linear-gradient(135deg, #4f647d 0%, #253345 100%)",
          border: "#334155",
          desc: "沉稳冷调蓝灰撞色，兼顾质感与耐脏"
        },
        {
          id: "wild_green",
          name: "旷野绿",
          isNew: false,
          price: 0,
          swatch: "linear-gradient(135deg, #4a6b5c 0%, #243930 100%)",
          border: "#1e3a2f",
          desc: "自然高级墨绿座舱，低调沉稳有质感"
        },
        {
          id: "star_purple",
          name: "星空紫",
          isNew: false,
          price: 0,
          swatch: "linear-gradient(135deg, #64537a 0%, #312540 100%)",
          border: "#4c3d61",
          desc: "深紫轻奢氛围座舱，夜色氛围灯效果出众"
        }
      ],
      wheelBundles: [
        {
          id: "w21_brembo4_std",
          name: "原厂标配：21英寸轮毂 + 四活塞卡钳",
          desc: "2027款默认标配 21英寸运动轮毂并附带四活塞制动卡钳（颜值与制动兼顾，免费标配）",
          price: 0,
          priceLabel: "标配 ¥0"
        },
        {
          id: "w19_downgrade",
          name: "19英寸舒适长续航轮毂（免费降级）",
          desc: "免费降级为 19英寸轮毂（255/55 R19 厚胎壁，续航更长、滤震更软、换胎成本更低；不含四活塞大卡钳）",
          price: 0,
          priceLabel: "免费降级 ¥0"
        },
        {
          id: "w22_brembo6_27",
          name: "22英寸锻造轮毂 + Brembo 六活塞卡钳",
          desc: "升级 22英寸锻造大轮毂 + Brembo 六活塞高性能制动卡钳与大尺寸刹车盘（参考选装价，待 1.8 公布实价）",
          price: 14000,
          priceLabel: "升级 +¥14,000"
        }
      ],
      options: [
        {
          id: "zeroGravity",
          name: "副驾零重力座椅（与伊姆斯躺椅互斥）",
          desc: "前排副驾 146° 靠背最大躺角 + 120° 腰部零压角，一键深睡零压姿态（⚠️ 与后排「伊姆斯躺椅」不能同时选配；参考价待 1.8 公布）",
          price: 6000,
          taxable: true,
          priceTbd: true,
          exclusiveGroup: "comfortSeat",
          mutexAlert: true
        },
        {
          id: "eamesSeat",
          name: "「伊姆斯躺椅」模式（与副驾零重力互斥）",
          desc: "后排 125° 最大座椅躺角 + 4向电动超长腿托 + 2向电动脚踏 + 1002mm 腿部空间（⚠️ 与「副驾零重力座椅」不能同时选配；参考价待 1.8 公布）",
          price: 6000,
          taxable: true,
          priceTbd: true,
          exclusiveGroup: "comfortSeat",
          mutexAlert: true
        },
        {
          id: "kwCoilover",
          name: "原厂 KW 高性能绞牙避震（Ultra / Ultra+ 四驱专属 · 取消空悬）",
          desc: "001 FR 同源原厂定制 KW 绞牙避震（16段回弹/12段压缩/35mm高度可调；⚠️ 选装后将取消原厂标配的闭式双腔空气悬架，参考价待 1.8 公布）",
          price: 20000,
          taxable: true,
          priceTbd: true,
          requiresKW: true,
          cancelsAirSusp: true
        },
        {
          id: "contrastRoof",
          name: "运动悬浮黑色撞色车顶",
          desc: "个性双色车身外观（极夜黑/蝙蝠侠套装自带暗黑风格无需重复选装）",
          price: 2000,
          taxable: true
        },
        {
          id: "carbonWing",
          name: "001 FR 同款碳纤维风刃滑翔运动尾翼",
          desc: "官方碳纤维运动尾翼，高速可为车身增加至多 134kg 下压力（选蝙蝠侠 Plus 版时已包含，不重复计费）",
          price: 14000,
          taxable: true,
          includedInBatmanPlus: true
        },
        {
          id: "carbonMirror",
          name: "001 FR 同款碳纤维轻量化外后视镜壳体",
          desc: "官方轻量化真碳纤维后视镜壳体（选蝙蝠侠 Plus 版时已包含，不重复计费）",
          price: 8000,
          taxable: true,
          includedInBatmanPlus: true
        },
        {
          id: "autoDoor",
          name: "智能感应自动门套装",
          desc: "4门感应式无框自动门 + 脚踢式感应电动尾门（Ultra+ 原厂标配；常规选装参考，待 1.8 公布最终价）",
          price: 16000,
          taxable: true,
          priceTbd: true
        },
        {
          id: "skyRoof",
          name: "浩瀚星空顶 + 水墨色 LV 分区调光天幕",
          desc: "500颗独立星光 + 10区10挡调光天幕（Ultra+ 原厂标配；常规选装参考，待 1.8 公布最终价）",
          price: 20000,
          taxable: true,
          priceTbd: true
        },
        {
          id: "towHook",
          name: "智能电动拖车钩套装",
          desc: "原厂隐藏式电动拖钩，合法 2 吨牵引资质与拖挂模式",
          price: 7000,
          taxable: true
        },
        {
          id: "fridge",
          name: "智能冷暖恒温车载冰箱（选装参考）",
          desc: "6.8L 容量 / -6℃~50℃ / App 离车控温（具体标配或选装口径以 1.8 正式上市配置表为准）",
          price: 2999,
          taxable: true,
          priceTbd: true
        },
        {
          id: "charger7kw",
          name: "7kW 极氪交流家充桩套餐",
          desc: "含基础安装服务（单独开票不计购置税；与 20kW 桩互斥）",
          price: 2999,
          taxable: false,
          exclusiveGroup: "charger"
        },
        {
          id: "charger20kw",
          name: "20kW 极氪直流家充桩套餐",
          desc: "380V 三相电高速家充桩含基础安装（单独开票不计购置税；与 7kW 桩互斥）",
          price: 13800,
          taxable: false,
          exclusiveGroup: "charger"
        }
      ]
    },
    policies: {
      policyLastChecked: "2026-12-25",
      purchaseTaxNote: "2026年1月1日–2027年12月31日新能源乘用车购置税统一减半征收（税率5%，单车减税封顶 ¥15,000）；纯电乘用车 2027年继续免征车船税。",
      nationalSubsidyNote: "2026年以旧换新国补（置换 8% 封顶 ¥15,000 / 报废 12% 封顶 ¥20,000）执行至 2026.12.31；中央已明确 2027年延续并优化以旧换新，待新细则发布后每日自动同步！",
      nationalRates: {
        tradeInRate: 0.08,
        tradeInCap: 15000,
        scrapRate: 0.12,
        scrapCap: 20000,
        effectiveLabel: "2026现行标准（2027细则出台后自动同步）"
      },
      insuranceLastChecked: "2026-12-25",
      insuranceNote: "2026年12月核验：交强险全国法定统一 ¥950；各地首年全险基准按杭州 ¥8,500 梯度建模。"
    }
  };

  let LIVE_DATA = JSON.parse(JSON.stringify(DEFAULT_LIVE_DATA));

  // 2027款三版型配置对比矩阵（Max / Ultra / Ultra+）
  const SPEC_ROWS_2027 = [
    { group: "三电架构与补能效率（全系 900V 兆瓦智充）", category: "power" },
    {
      label: "高压平台与快充",
      category: "power",
      diff: false,
      values: [
        "全栈 900V 兆瓦智充（标配95度支持 12C 超充）",
        "全栈 900V 兆瓦智充（标配95度支持 12C 超充）",
        "全栈 900V 兆瓦智充（标配95度支持 12C 超充）"
      ]
    },
    {
      label: "电池方案（标配 / 选装）",
      category: "power",
      diff: false,
      values: [
        "标配 95kWh 金砖(12C·5.5min) / 可选 103kWh 麒麟(6C·10min)",
        "标配 95kWh 金砖(12C·5.5min) / 可选 103kWh 麒麟(6C·10min)",
        "标配 95kWh 金砖(12C·5.5min) / 可选 103kWh 麒麟(6C·10min)"
      ]
    },
    {
      label: "CLTC 综合续航（95度 / 103度）",
      category: "power",
      diff: true,
      values: [
        "760 km（95度） / 810 km（103度 · 全系最长）",
        "710 km（95度） / 762 km（103度）",
        "690 km（95度） / 730 km（103度）"
      ],
      highlightIdx: [0]
    },
    {
      label: "驱动电机与综合功率",
      category: "power",
      diff: true,
      values: [
        "后置单电机 · 370kW（503马力）",
        "双电机四驱 · 680kW（925马力）",
        "双电机四驱 · 680kW（925马力）"
      ],
      highlightIdx: [1, 2]
    },
    {
      label: "0–100km/h 加速",
      category: "power",
      diff: true,
      values: ["4.98 秒", "2.83 秒", "2.83 秒"],
      highlightIdx: [1, 2]
    },

    { group: "底盘操控与辅助驾驶", category: "chassis" },
    {
      label: "悬架与减振系统",
      category: "chassis",
      diff: true,
      values: [
        "前双叉臂后多连杆 + CCD 电磁减振 + 智能魔毯",
        "闭式双腔空气悬架（85mm行程）+ CCD + 智能魔毯",
        "闭式双腔空气悬架（85mm行程）+ CCD + 智能魔毯"
      ],
      highlightIdx: [1, 2]
    },
    {
      label: "轮毂与制动卡钳（常规版）",
      category: "chassis",
      diff: false,
      values: [
        "标配 21寸轮毂 + 四活塞卡钳（可免费降级 19寸 / 升级 22寸六活塞）",
        "标配 21寸轮毂 + 四活塞卡钳（可免费降级 19寸 / 升级 22寸六活塞）",
        "标配 21寸轮毂 + 四活塞卡钳（可免费降级 19寸 / 升级 22寸六活塞）"
      ]
    },
    {
      label: "原厂 KW 绞牙避震",
      category: "chassis",
      diff: true,
      values: [
        "不支持",
        "支持原厂选装（⚠️ 选装后取消标配闭式双腔空气悬架）",
        "支持原厂选装（⚠️ 选装后取消标配闭式双腔空气悬架）"
      ],
      goldIdx: [1, 2]
    },
    {
      label: "智能驾驶硬件与算力",
      category: "chassis",
      diff: false,
      values: [
        "激光雷达（31颗感知硬件）+ 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7",
        "激光雷达（31颗感知硬件）+ 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7",
        "激光雷达（31颗感知硬件）+ 英伟达 Thor-U（700TOPS）+ 千里浩瀚 H7"
      ]
    },

    { group: "座舱豪华与个性化选装", category: "luxury" },
    {
      label: "座椅舒适选配（零重力 / 伊姆斯互斥）",
      category: "luxury",
      diff: false,
      values: [
        "标配全车 3D 深层按摩+通风加热；可选「副驾零重力(146°)」或后排「伊姆斯躺椅(125°+腿托脚踏)」（互斥二选一）",
        "标配全车 3D 深层按摩+通风加热；可选「副驾零重力(146°)」或后排「伊姆斯躺椅(125°+腿托脚踏)」（互斥二选一）",
        "标配全车 3D 深层按摩+通风加热；可选「副驾零重力(146°)」或后排「伊姆斯躺椅(125°+腿托脚踏)」（互斥二选一）"
      ]
    },
    {
      label: "音响与四屏全景交互",
      category: "luxury",
      diff: false,
      values: [
        "全系标配：29扬 4680W 海豚音剧院级音响 + 39.3寸 20,000尼特 AR-HUD + 8寸 2K 后排屏",
        "全系标配：29扬 4680W 海豚音剧院级音响 + 39.3寸 20,000尼特 AR-HUD + 8寸 2K 后排屏",
        "全系标配：29扬 4680W 海豚音剧院级音响 + 39.3寸 20,000尼特 AR-HUD + 16寸 3.5K 旋转屏 + 8寸后排屏"
      ]
    },
    {
      label: "星空顶 / 分区调光天幕",
      category: "luxury",
      diff: true,
      values: ["可选装", "可选装", "原厂标配（浩瀚星空顶 + LV 分区调光天幕）"],
      goldIdx: [2]
    },
    {
      label: "智能感应自动门 & 16寸旋转屏",
      category: "luxury",
      diff: true,
      values: [
        "感应自动门可选装 · 8295 芯片 + 39.3寸 AR-HUD",
        "感应自动门可选装 · 8295 芯片 + 39.3寸 AR-HUD",
        "原厂标配智能感应自动门 + 16寸 3.5K 向日葵旋转屏 + 8寸后排屏"
      ],
      goldIdx: [2]
    },
    {
      label: "车漆与内饰自由搭配",
      category: "luxury",
      diff: false,
      values: [
        "9种外观车漆（新增哑光岩灰）+ 5种免费内饰（新增冰川灰）",
        "9种外观车漆（新增哑光岩灰）+ 5种免费内饰（新增冰川灰）",
        "9种外观车漆（新增哑光岩灰）+ 5种免费内饰（新增冰川灰）"
      ]
    },
    {
      label: "🦇 蝙蝠侠限量套装（双方案）",
      category: "luxury",
      diff: false,
      values: [
        "全系可选：标准版 / Plus进阶碳纤版（原厂免备案）",
        "全系可选：标准版 / Plus进阶碳纤版（原厂免备案）",
        "全系可选：标准版 / Plus进阶碳纤版（原厂免备案）"
      ],
      goldIdx: [0, 1, 2]
    },
    {
      label: "核心推荐人群",
      category: "luxury",
      diff: true,
      values: [
        "预算敏感、看重 12C 5.5分钟快充或 810km 超长续航的家用务实买家",
        "既要 2.83s 四驱双腔空悬、又可按需加蝙蝠侠或 KW 绞牙的销量甜点",
        "一步到位家庭科技旗舰，星空顶+自动门+大屏全标配不留遗憾"
      ]
    }
  ];

  const DECISION_CARDS_2027 = [
    {
      num: "01",
      title: "95度 12C 金砖 vs 选装 103度 麒麟怎么选？",
      html: "<strong>标配 95度金砖</strong> 拥有 12C 兆瓦超充（5.5分钟 10%-80%），周边有超充桩或城市代步为主直接省下选装费；常跑冬季高速/跨省长途的，强烈建议加选 <strong>103度麒麟三元锂（最高 810km）</strong>。"
    },
    {
      num: "02",
      title: "Max / Ultra / Ultra+ 三版型怎么挑？",
      html: "追求门槛最低与 810km 续航选 <strong>Max（后驱+CCD）</strong>；追求 2.83s 四驱暴躁性能 + 双腔空气悬架直接闭眼冲 <strong>Ultra</strong>；想要星空顶、智能感应自动门和 16寸旋转屏一步到位选 <strong>Ultra+</strong>。"
    },
    {
      num: "03",
      title: "🦇 蝙蝠侠标准版 vs Plus 版差在哪？",
      html: "全系都能选且免备案！<strong>标准版</strong>已含暗夜车漆、黑黄空力包围、21寸四活塞黄卡钳和全套 70+ 处哥谭麂皮座舱与车机皮肤；预算充足且迷恋<strong>锻造碳纤维尾翼/后视镜壳 + 22寸锻造轮毂六活塞</strong>，直接上 <strong>Plus 版</strong>。"
    }
  ];

  const DECISION_CARDS_2026 = [
    {
      num: "01",
      title: "95四驱 vs 103后驱（同价怎么选？）",
      html: "<strong>95四驱 Max</strong> 赢在 925马力暴躁四驱 + 12C 7分钟极速补能，适合城市代步/家里或周边超充方便、看重操控的人；<strong>103后驱 Max</strong> 赢在 810km 全系最长续航与低电耗，适合高频跑高速长途的务实买家。"
    },
    {
      num: "02",
      title: "Max vs Ultra（多花 3 万值不值？）",
      html: "<strong>103四驱 Ultra</strong> 一步到位补齐「103度麒麟大电池 + 925马力四驱 + 闭式双腔空气悬架 + 魔毯悬架 + 21寸大轮毂」，是极氪 001 最经典、二手保值率也最均衡的“甜点版本”。"
    },
    {
      num: "03",
      title: "Ultra+ vs 5周年纪念版（顶配怎么挑？）",
      html: "想要<strong>家用科技拉满</strong>（自动门+浩瀚星空顶+后排2K娱乐屏）选 <strong>Ultra+</strong>；追求<strong>极致操控与收藏辨识度</strong>（原厂 001 FR 同款 KW 绞牙避震 + 碳纤维套件 + Brembo 六活塞 + 冰川银撞顶）直接上 <strong>5周年纪念版</strong>。"
    }
  ];

  // ------------------------------------------------------------------
  // 2. 应用状态
  // ------------------------------------------------------------------
  const DEFAULT_NO_THRESHOLD = 20200;

  const state = {
    modelYear: "2027", // "2027"（最新改款） | "2026"（在售现款）
    themeMode: "batman", // "batman" | "normal"
    themeManuallyOverridden: false, // 本次打开网页是否通过右下角浮窗手动改过风格
    trimId: "27_max",
    lastTrim2027: "27_max",
    lastTrim2026: "95awd",
    basePrice: 249800,
    battery27Id: "bat_95",
    battery27UpgradePrice: 20000,
    batman27Id: "none",
    batman27Prices: { none: 0, batman_std: 18000, batman_plus: 32000 },
    interior27Id: "glacier_gray",
    noThresholdEnabled: true,
    noThresholdAmount: 5000,
    noThresholdManual: false,
    districtKey: "none",
    policyType: "none", // none | newbuy | tradein | scrap（三选一互斥）
    newBuyRegionKey: "xian",
    oldCarValue: 0,
    scrapSalvage: 0,
    wheelBundleId: "w21_brembo4_std",
    paintId: "white",
    paintDrawerOpen: false,
    selectedOptions: new Set(),
    planId: "loan5_free2",
    earlyPayoffAt2Y: false,
    downPaymentPct: 20,
    loanYears: 5,
    flatRate: 2.99,
    provinceKey: "fallback",
    cityKey: "fallback_hz",
    provinceName: "浙江省",
    cityName: "杭州市",
    cityDetected: false,
    cityFallback: true,
    detectedCityRaw: "",
    cityBasePrice: 8500,
    insurance: 8500,
    insuranceManual: false,
    includeWarranty: false,
    specCategory: "all",
    diffOnly: false,
    mobileSpecMode: "single", // single | compare
    mobileSpecTrimIdx: 0,
    mobileSpecCompareA: 0,
    mobileSpecCompareB: 2,
    guideFilter: "all",
    accCategory: "all",
    accSort: "hot",     // hot | latest | collects
    accVisibleCount: 8, // 初始展示 8 篇，往下刷每次增量加载 4 篇
    accLoading: false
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

  // 选配互斥 / 取消标配确认弹窗控制器
  let modalConfirmCallback = null;
  let modalCancelCallback = null;

  function closeConfigConfirmModal(triggerCancel = false) {
    const backdrop = document.getElementById("configConfirmModal");
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    const cancelCb = modalCancelCallback;
    modalConfirmCallback = null;
    modalCancelCallback = null;
    if (triggerCancel && typeof cancelCb === "function") cancelCb();
  }

  function openConfigConfirmModal({
    icon = "⚠️",
    tag = "选配规则提示",
    title = "请确认选配变更",
    bodyHtml = "",
    confirmText = "确认选装",
    cancelText = "取消",
    isWarn = false,
    onConfirm = null,
    onCancel = null
  }) {
    const backdrop = document.getElementById("configConfirmModal");
    const iconEl = document.getElementById("ccmIcon");
    const tagEl = document.getElementById("ccmTag");
    const titleEl = document.getElementById("ccmTitle");
    const bodyEl = document.getElementById("ccmBody");
    const confirmBtn = document.getElementById("ccmConfirmBtn");
    const cancelBtn = document.getElementById("ccmCancelBtn");
    if (!backdrop) {
      if (typeof onConfirm === "function") onConfirm();
      return;
    }

    if (iconEl) iconEl.textContent = icon;
    if (tagEl) {
      tagEl.textContent = tag;
      tagEl.classList.toggle("is-warn", isWarn);
    }
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.innerHTML = bodyHtml;
    if (confirmBtn) confirmBtn.textContent = confirmText;
    if (cancelBtn) cancelBtn.textContent = cancelText;

    modalConfirmCallback = onConfirm;
    modalCancelCallback = onCancel;
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    confirmBtn?.focus();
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
   * 二分法精确求解任意分期现金流的真实年化利率 (IRR = 月内部收益率 × 12)
   * 支持标准等额分期，也支持「前24期免息 + 后36期计息」分段月供现金流
   */
  function solveCashflowIRR(principal, payments) {
    if (principal <= 0 || !payments.length) return 0;
    const totalPaid = payments.reduce((a, b) => a + b, 0);
    if (totalPaid <= principal + 0.01) return 0;
    let lo = 0;
    let hi = 0.05; // 月利率上限 5%（年化 60%）
    for (let iter = 0; iter < 60; iter++) {
      const mid = (lo + hi) / 2;
      let pv = 0;
      let disc = 1;
      for (let i = 0; i < payments.length; i++) {
        disc *= 1 + mid;
        pv += payments[i] / disc;
      }
      if (pv > principal) lo = mid;
      else hi = mid;
    }
    return ((lo + hi) / 2) * 12 * 100;
  }

  // ------------------------------------------------------------------
  // 4. 顶部节点状态 + 正式上市大定倒计时引擎（预售已停改为“已开启小订”；正式上市倒计时暂定 2027-01-08 10:00 大定，并预告当晚 19:00 官方直播）
  // ------------------------------------------------------------------
  let countdownTimerId = null;

  function renderScheduleCards() {
    const sc = LIVE_DATA.schedule || DEFAULT_LIVE_DATA.schedule;
    const meta = LIVE_DATA.meta || DEFAULT_LIVE_DATA.meta;

    const heroPill = document.getElementById("heroLivePillText");
    if (heroPill) {
      heroPill.textContent = LIVE_DATA.model2027?.pricingPublished
        ? "2027款极氪 001 已正式上市公布首发价 · 全系 900V 12C 兆瓦智充"
        : "2027款极氪 001 已开启小订（2000抵7000）· 全系 900V 12C 兆瓦智充";
    }

    const refreshMeta = document.getElementById("globalRefreshMeta");
    if (refreshMeta) {
      refreshMeta.textContent = `${meta.refreshCadence || "每日自动核验刷新"} · 最近更新：${meta.lastUpdated}`;
    }
    const syncDate = document.getElementById("syncStatusDate");
    if (syncDate) syncDate.textContent = `数据已同步：${meta.lastUpdated}`;
    const syncSub = document.getElementById("syncStatusSub");
    if (syncSub) syncSub.textContent = meta.priceStatusLabel || "每日自动刷新首发价 · 国补 · 区补 · 车险";

    const pTitle = document.getElementById("presaleCardTitle");
    if (pTitle) pTitle.textContent = sc.presaleTitle || "2027款极氪 001 已开启小订";
    const pBenefit = document.getElementById("presaleBenefitPill");
    if (pBenefit) pBenefit.textContent = sc.presaleBenefitHighlight || "2,000元意向金 抵 7,000元尾款";
    const pStatus = document.getElementById("presaleStatusText");
    if (pStatus) pStatus.textContent = sc.presaleSubText || "";

    const lDate = document.getElementById("launchDateLabel");
    if (lDate) lDate.textContent = sc.launchDateLabel || "2027.01.08 10:00";
    const lSub = document.getElementById("launchSubLabel");
    if (lSub) lSub.textContent = sc.launchSubLabel || "暂定早 10:00 开启大定 · 上市即交付";
    const lLive = document.getElementById("launchLiveText");
    if (lLive) lLive.textContent = sc.launchLiveTimeText || "1月8日 晚上 19:00 将举行官方上市发布会直播 · 揭晓全系首发价与蝙蝠侠套装售价";

    const policyStrip = document.getElementById("policyLiveText");
    if (policyStrip && LIVE_DATA.policies) {
      policyStrip.textContent = `政策核验基准：${LIVE_DATA.policies.policyLastChecked} · ${LIVE_DATA.policies.nationalSubsidyNote}`;
    }
  }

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
    renderScheduleCards();
    const sc = LIVE_DATA.schedule || DEFAULT_LIVE_DATA.schedule;
    const launchTargetMs = new Date(sc.launchOrderTargetISO || "2027-01-08T10:00:00+08:00").getTime();

    const tick = () => {
      updateSingleCountdown(
        "launchTimer",
        "launchStatusText",
        launchTargetMs,
        "🎉 2027款极氪 001 已正式开启大定与交付！当晚 19:00 官方上市发布会直播揭晓全系最终权益"
      );
    };
    tick();
    if (countdownTimerId) clearInterval(countdownTimerId);
    countdownTimerId = setInterval(tick, 1000);
  }

  // ------------------------------------------------------------------
  // 4B. 新旧款数据访问辅助 & 2027款最新消息/蝙蝠侠套装/价格推测专区渲染
  // ------------------------------------------------------------------
  function is2027Mode() {
    return state.modelYear === "2027";
  }

  function is2027PricingPublished() {
    return Boolean(LIVE_DATA.model2027 && LIVE_DATA.model2027.pricingPublished);
  }

  function getActiveTrims() {
    return is2027Mode() ? (LIVE_DATA.model2027?.trims || DEFAULT_LIVE_DATA.model2027.trims) : TRIMS;
  }

  function getActiveSpecRows() {
    return is2027Mode() ? SPEC_ROWS_2027 : SPEC_ROWS;
  }

  function getActivePaints() {
    return is2027Mode() ? (LIVE_DATA.model2027?.paints || DEFAULT_LIVE_DATA.model2027.paints) : PAINT_COLORS;
  }

  function getActiveWheelBundles() {
    return is2027Mode() ? (LIVE_DATA.model2027?.wheelBundles || DEFAULT_LIVE_DATA.model2027.wheelBundles) : WHEEL_BUNDLES;
  }

  function getActiveOptions() {
    return is2027Mode() ? (LIVE_DATA.model2027?.options || DEFAULT_LIVE_DATA.model2027.options) : OPTIONS;
  }

  function get2027BatteryOptions() {
    return LIVE_DATA.model2027?.batteryOptions || DEFAULT_LIVE_DATA.model2027.batteryOptions;
  }

  function get2027BatmanPackages() {
    return LIVE_DATA.model2027?.batmanPackages || DEFAULT_LIVE_DATA.model2027.batmanPackages;
  }

  function get2027Interiors() {
    return LIVE_DATA.model2027?.interiors || DEFAULT_LIVE_DATA.model2027.interiors;
  }

  function getEffectiveTrimPrice(trim) {
    if (!trim) return 269800;
    if (is2027Mode() && trim.officialPrice != null) return trim.officialPrice;
    return trim.estPrice;
  }

  function getEffectiveBatteryPrice(bat) {
    if (!bat || bat.id === "bat_95") return 0;
    if (is2027PricingPublished() && bat.officialPrice != null) return bat.officialPrice;
    return state.battery27UpgradePrice;
  }

  function getEffectiveBatmanPrice(pkg) {
    if (!pkg || pkg.id === "none") return 0;
    if (is2027PricingPublished() && pkg.officialPrice != null) return pkg.officialPrice;
    return state.batman27Prices[pkg.id] ?? pkg.estPrice ?? 0;
  }

  function render2027IntelligenceHub() {
    const m27 = LIVE_DATA.model2027 || DEFAULT_LIVE_DATA.model2027;
    const published = is2027PricingPublished();

    const statusText = document.getElementById("news2027StatusText");
    if (statusText) {
      statusText.innerHTML = published
        ? `<strong>🎉 官方首发价已发布：</strong>本页已同步 2027款极氪 001 官方正式指导价与选装价，可直接选配测算落地价`
        : `<strong>待 1月8日 公布正式首发价：</strong>当前可提前预设全套 2027款配置，上市公布真价后本页每日刷新自动同步真实售价`;
    }

    // A. 最新动态快讯卡片
    const feedEl = document.getElementById("news2027Feed");
    if (feedEl) {
      feedEl.innerHTML = (m27.newsFeed || []).map((item) => `
        <article class="news-card">
          <div class="nc-top">
            <span class="nc-tag nc-tag-${item.tagType || "info"}">${item.tag}</span>
            <span class="nc-date">${item.date}</span>
          </div>
          <h4>${item.title}</h4>
          <p>${item.summary}</p>
        </article>
      `).join("");
    }

    // B. 蝙蝠侠限量套装双方案专题展示
    const bmPriceBadge = document.getElementById("batmanPriceStatusBadge");
    if (bmPriceBadge) {
      bmPriceBadge.textContent = published ? "官方正式选装价已同步" : "选装价待 1.8 揭晓 · 支持下方预设";
    }
    const bmShowcase = document.getElementById("batmanPlansShowcase");
    if (bmShowcase) {
      const plans = (m27.batmanPackages || []).filter((p) => p.id !== "none");
      bmShowcase.innerHTML = plans.map((p) => {
        const isPlus = p.id === "batman_plus";
        const priceLabel = published && p.officialPrice != null
          ? `官方选装价 +${fmtCurrency(p.officialPrice)}`
          : `待 1.8 公布（参考预估 +${fmtCurrency(p.estPrice)}）`;
        return `
          <div class="bs-plan-box ${isPlus ? "is-plus" : ""}">
            <div class="bsp-head">
              <div>
                <span class="bsp-badge">${p.badge}</span>
                <h4>${p.name}</h4>
              </div>
              <span class="bsp-price">${priceLabel}</span>
            </div>
            <p class="bsp-summary">${p.summary}</p>
            <ul class="bsp-list">
              ${(p.items || []).map((it) => `<li>${it}</li>`).join("")}
            </ul>
          </div>
        `;
      }).join("");
    }

    // C. 全网价格推测与上市自动更新对照
    const ppcTag = document.getElementById("ppcModeTag");
    if (ppcTag) {
      ppcTag.textContent = published
        ? "✅ 当前模式：官方首发真价已自动同步"
        : "当前模式：配置预设 + 推测参考价（上市后自动更新）";
    }
    const predGrid = document.getElementById("pricePredGrid");
    if (predGrid) {
      predGrid.innerHTML = (m27.pricePredictions || []).map((row) => `
        <div class="pp-row-card">
          <div class="pprc-top">
            <strong>${row.target}</strong>
            <span class="pprc-range">${row.range}</span>
          </div>
          <p>${row.basis}</p>
        </div>
      `).join("");
    }
  }

  function renderDecisionCards() {
    const el = document.getElementById("decisionGrid");
    if (!el) return;
    const cards = is2027Mode() ? DECISION_CARDS_2027 : DECISION_CARDS_2026;
    el.innerHTML = cards.map((c) => `
      <div class="decision-card">
        <span class="decision-num">${c.num}</span>
        <h3>${c.title}</h3>
        <p>${c.html}</p>
      </div>
    `).join("");
  }

  function setModelYear(year, silent = false) {
    const nextYear = year === "2026" ? "2026" : "2027";
    if (state.modelYear === "2027") state.lastTrim2027 = state.trimId;
    else state.lastTrim2026 = state.trimId;

    state.modelYear = nextYear;
    const is27 = is2027Mode();

    // 联动新旧款默认风格：2027新款默认蝙蝠侠壁纸、2026旧款默认普通风格；若本次访问已在浮窗手动改过风格则保持锁定不切
    let autoThemeHint = "";
    if (!state.themeManuallyOverridden) {
      const targetTheme = is27 ? "batman" : "normal";
      applyPageTheme(targetTheme, { manual: false, silent: true });
      autoThemeHint = is27 ? " · 已默认启用蝙蝠侠壁纸" : " · 已默认切回普通风格";
    }

    // 同步顶部与计算器内两处年代切换按钮状态
    document.querySelectorAll("[data-model-year]").forEach((btn) => {
      if (btn.classList.contains("myb-tab") || btn.classList.contains("cys-btn")) {
        const active = btn.dataset.modelYear === nextYear;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      }
    });

    // 控制 2027款专属置顶新闻区 与 2026旧款提示条显隐
    const newsSec = document.getElementById("news2027Section");
    if (newsSec) newsSec.hidden = !is27;
    const classicBanner = document.getElementById("classicSwitchBanner");
    if (classicBanner) classicBanner.hidden = is27;

    // 切换车价区与配置区标题文案
    const pricesEyebrow = document.getElementById("pricesEyebrow");
    const pricesTitle = document.getElementById("pricesSectionTitle");
    const priceNotice = document.getElementById("priceNoticeText");
    const pricesStrip = document.getElementById("pricesInfoStrip");
    const specsTitle = document.getElementById("specsSectionTitle");
    const specsSub = document.getElementById("specsSectionSub");

    if (is27) {
      const pub = is2027PricingPublished();
      if (pricesEyebrow) pricesEyebrow.textContent = pub ? "2027 OFFICIAL PRICING" : "2027 TRIMS & PRESET PRICING";
      if (pricesTitle) pricesTitle.textContent = "2027款三大主力版型：Max / Ultra / Ultra+";
      if (priceNotice) {
        priceNotice.innerHTML = pub
          ? "2027款极氪 001 官方指导价已发布并自动同步至下方卡片与计算器。"
          : "2027款正式指导价将于 <strong>2027.01.08</strong> 公布，以下展示配置预设与全网预测参考价（上市后自动同步官方首发价，计算器支持随时改价）";
      }
      if (pricesStrip) {
        pricesStrip.innerHTML = "<strong>2027款选型速览：</strong>常规版型精简收拢为 <strong>Max（后驱）/ Ultra（四驱空悬）/ Ultra+（四驱满配）</strong> 三档，全系标配 95kWh 12C 神盾金砖电池（最快 5.5 分钟快充），全系均可按需选装 <strong>103kWh 麒麟电池（最高 810km）</strong> 与 <strong>蝙蝠侠限量套装（标准版 / Plus 版）</strong>。";
      }
      if (specsTitle) specsTitle.textContent = "2027款三大版型配置详情对比";
      if (specsSub) specsSub.textContent = "覆盖 2027款 Max 后驱、Ultra 四驱、Ultra+ 四驱旗舰核心参数与选装边界（点击上方可一键切回 2026款现款 5 车对比）";
    } else {
      if (pricesEyebrow) pricesEyebrow.textContent = "2026 CLASSIC OFFICIAL PRICING";
      if (pricesTitle) pricesTitle.textContent = "2026款焕新极氪 001 全系五款官方指导价";
      if (priceNotice) {
        priceNotice.innerHTML = "以下为 <strong>2026款焕新极氪 001（在售现款）</strong> 官方指导价（含 5周年纪念版 36.50万），计算器自动联动现款无门槛直减最高 ¥22,200";
      }
      if (pricesStrip) {
        pricesStrip.innerHTML = "<strong>2026款现款说明：</strong>在售 2026款包含 95四驱 Max、103后驱 Max、103四驱 Ultra、103四驱 Ultra+ 与 5周年纪念版共 5 款车型；现款提车周期短且享当前官方直减政策，适合与 2027款横向对比性价比。";
      }
      if (specsTitle) specsTitle.textContent = "2026款现款五款车型配置详情对比";
      if (specsSub) specsSub.textContent = "覆盖 95四驱 Max、103后驱 Max、103四驱 Ultra、常规顶配 Ultra+ 及 5周年纪念版核心参数";
    }

    // 切换计算器标题与 2027 专属面板显隐
    const step1Title = document.getElementById("step1Title");
    const step1Desc = document.getElementById("step1Desc");
    const step3Title = document.getElementById("step3Title");
    const step3Desc = document.getElementById("step3Desc");
    if (is27) {
      if (step1Title) step1Title.textContent = "选择 2027款版型、电池包与参考价";
      if (step1Desc) step1Desc.textContent = is2027PricingPublished()
        ? "已自动同步 2027款官方正式指导价，支持自由搭配 95度/103度 电池包与官方权益"
        : "2027款当前按预测预设价试算（可手动改价），1月8日官宣首发价后每日同步自动切换真实官方售价";
      if (step3Title) step3Title.textContent = "2027款个性化选配（蝙蝠侠套装 / 9车漆 / 5内饰 / 轮毂与硬件）";
      if (step3Desc) step3Desc.textContent = "已按所选版型与蝙蝠侠方案自动联动：不重复收车漆/轮毂/标配项费用；上市公布实价后自动同步";
    } else {
      if (step1Title) step1Title.textContent = "选择 2026款现款车型版本与裸车价";
      if (step1Desc) step1Desc.textContent = "默认采用 2026款官方指导价，有门店额外优惠或尾款立减时可直接修改";
      if (step3Title) step3Title.textContent = "勾选 2026款个性化选装配置";
      if (step3Desc) step3Desc.textContent = "已按所选版本自动隐藏原厂标配项（内饰配色全系免费 ¥0 不加价），下方仅列仍需付费选装的项目";
    }

    const batSec = document.getElementById("batteryPickerSection");
    if (batSec) batSec.hidden = !is27;
    const bmSec = document.getElementById("batmanPickerSection");
    if (bmSec) bmSec.hidden = !is27;
    const intSec = document.getElementById("interiorPickerSection");
    if (intSec) intSec.hidden = !is27;
    const dashPresetStrip = document.getElementById("dashPresetStrip");
    if (dashPresetStrip) dashPresetStrip.hidden = !is27;

    // 重置并校验车漆/轮毂/选装兼容性
    state.selectedOptions.clear();
    const paints = getActivePaints();
    if (!paints.some((p) => p.id === state.paintId)) {
      state.paintId = "white";
    }
    const wheels = getActiveWheelBundles();
    if (!wheels.some((w) => w.id === state.wheelBundleId)) {
      state.wheelBundleId = wheels[0].id;
    }

    // 重置移动端配置对比索引防止越界
    const activeTrims = getActiveTrims();
    state.mobileSpecTrimIdx = 0;
    state.mobileSpecCompareA = 0;
    state.mobileSpecCompareB = Math.min(1, activeTrims.length - 1);

    // 切换补贴模式：不保留另一年代的手填直减
    state.noThresholdManual = false;
    state.noThresholdEnabled = true;
    const ntCb = document.getElementById("noThresholdToggle");
    const ntInp = document.getElementById("noThresholdInput");
    if (ntCb) ntCb.checked = true;
    if (ntInp) ntInp.disabled = false;

    renderTrimCards();
    initMobileSpecSelectors();
    renderSpecTable();
    renderDecisionCards();
    syncNoThresholdUIForPlan(true);

    const targetTrimId = is27 ? state.lastTrim2027 : state.lastTrim2026;
    const validTrim = activeTrims.some((t) => t.id === targetTrimId) ? targetTrimId : activeTrims[0].id;
    selectTrim(validTrim);

    if (!silent) {
      if (state.themeManuallyOverridden) {
        showToast(is27
          ? "已切换至 2027款最新改款（保持你手动选择的风格）"
          : "已切换至 2026款焕新现款（保持你手动选择的风格）");
      } else {
        showToast(is27
          ? `已切换至 2027款最新改款${autoThemeHint}`
          : `已切换至 2026款焕新现款${autoThemeHint}`);
      }
    }
  }

  async function loadLiveData() {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const resp = await fetch(`data/live-data.json?v=${todayKey}`, { cache: "no-store" });
      if (!resp.ok) return;
      const remote = await resp.json();
      if (!remote || !remote.model2027) return;
      LIVE_DATA = {
        ...DEFAULT_LIVE_DATA,
        ...remote,
        meta: { ...DEFAULT_LIVE_DATA.meta, ...(remote.meta || {}) },
        schedule: { ...DEFAULT_LIVE_DATA.schedule, ...(remote.schedule || {}) },
        model2027: { ...DEFAULT_LIVE_DATA.model2027, ...(remote.model2027 || {}) },
        policies: { ...DEFAULT_LIVE_DATA.policies, ...(remote.policies || {}) }
      };

      // 若官方已公布 2027 电池包 / 蝙蝠侠价格，自动同步到状态中
      const bats = get2027BatteryOptions();
      const b103 = bats.find((b) => b.id === "bat_103");
      if (b103) {
        state.battery27UpgradePrice = b103.officialPrice != null ? b103.officialPrice : b103.estPrice;
      }
      const bms = get2027BatmanPackages();
      bms.forEach((p) => {
        if (p.id !== "none") {
          state.batman27Prices[p.id] = p.officialPrice != null ? p.officialPrice : p.estPrice;
        }
      });

      startCountdowns();
      render2027IntelligenceHub();
      if (is2027Mode()) {
        renderTrimCards();
        initMobileSpecSelectors();
        renderSpecTable();
        syncNoThresholdUIForPlan(false);
        selectTrim(state.trimId);
      } else {
        recalculate();
      }
    } catch {
      // 本地 file:// 打开或离线环境静默使用内置快照，不影响体验
    }
  }

  // ------------------------------------------------------------------
  // 5. 渲染车价卡片 & 配置矩阵（支持 2027款 3车 / 2026款 5车自动切换）
  // ------------------------------------------------------------------
  function renderTrimCards() {
    const grid = document.getElementById("trimCardsGrid");
    if (!grid) return;
    const trims = getActiveTrims();
    const is27 = is2027Mode();
    const pub27 = is2027PricingPublished();

    grid.classList.toggle("is-grid-3", trims.length === 3);

    grid.innerHTML = trims.map((t) => {
      const priceVal = getEffectiveTrimPrice(t);
      const tax = calcPurchaseTax(priceVal);
      const cls = [
        "trim-card",
        t.featured ? "is-featured" : "",
        t.special ? "is-special" : ""
      ].filter(Boolean).join(" ");

      const priceBlockHtml = is27
        ? `
            <div class="price-block">
              <div class="price-row-old">
                <span>${pub27 ? "2027款官方指导价" : "上市首发价状态"}</span>
                <span>${pub27 ? "已官宣" : "待 2027.01.08 公布"}</span>
              </div>
              <div class="price-row-est">
                <span class="price-est-label">${pub27 ? "官方首发价" : "预设参考价"}</span>
                <span class="price-est-val">${pub27 ? "" : "<small class=\"est-prefix\">约</small>"}${fmtWan(priceVal)}<small>万</small></span>
              </div>
              <div class="price-range-tip">${pub27 ? `标配95度 ${t.cltc95}km · 选103度 ${t.cltc103}km` : `${t.estRange} · 减半购置税约 ${fmtCurrency(tax.payable)}`}</div>
            </div>
          `
        : `
            <div class="price-block">
              <div class="price-row-old">
                <span>${t.special ? "2026.04 官方限量价" : "2026款官方指导价"}</span>
                <span>¥${fmtWan(t.oldPrice)}万</span>
              </div>
              <div class="price-row-est">
                <span class="price-est-label">${t.special ? "典藏官方价" : "2026现款实价"}</span>
                <span class="price-est-val">${fmtWan(t.estPrice)}<small>万</small></span>
              </div>
              <div class="price-range-tip">官方指导价 · 减半购置税约 ${fmtCurrency(tax.payable)}</div>
            </div>
          `;

      return `
        <article class="${cls}">
          <div>
            <span class="trim-card-badge">${t.badge}</span>
            <h3>${t.shortName}</h3>
            <p class="trim-card-sub">${t.summary}</p>
            ${priceBlockHtml}
            <ul class="trim-specs-mini">
              ${t.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </div>
          <button type="button" class="trim-pick-btn" data-pick-trim="${t.id}">${is27 ? "选这款预设选配 & 算价 →" : "选这款测算落地价 →"}</button>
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

  function renderSpecTableHeader() {
    const headRow = document.getElementById("specTableHeadRow");
    if (!headRow) return;
    const trims = getActiveTrims();
    const is27 = is2027Mode();
    const pub27 = is2027PricingPublished();

    headRow.innerHTML = [
      `<th class="sticky-col">配置维度</th>`,
      ...trims.map((t) => {
        const priceVal = getEffectiveTrimPrice(t);
        const thCls = t.special ? "th-special" : "";
        const badgeCls = t.special
          ? "th-badge th-badge-gold"
          : t.featured
            ? "th-badge th-badge-accent"
            : "th-badge";
        const subText = is27
          ? (pub27 ? `官方 ${fmtWan(priceVal)}万` : `预测约 ${fmtWan(priceVal)}万`)
          : `官方 ${fmtWan(t.oldPrice)}万`;
        return `
          <th class="${thCls}">
            <span class="${badgeCls}">${t.badge.split("·")[0].trim()}</span>
            <strong>${t.shortName}</strong>
            <small>${subText}</small>
          </th>
        `;
      })
    ].join("");
  }

  function renderSpecTable() {
    renderSpecTableHeader();
    const tbody = document.getElementById("specTableBody");
    if (!tbody) return;
    const trims = getActiveTrims();
    const specRows = getActiveSpecRows();
    const colSpan = trims.length + 1;
    const rowsHtml = [];

    for (const row of specRows) {
      if (state.specCategory !== "all" && row.category !== state.specCategory) continue;
      if (row.group) {
        rowsHtml.push(`<tr class="row-group"><td colspan="${colSpan}">${row.group}</td></tr>`);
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
    renderMobileSpecs();
  }

  // 移动端专属：竖向单车配置卡 / 双车竖排 PK（彻底免横向滚动）
  function initMobileSpecSelectors() {
    const trims = getActiveTrims();
    const is27 = is2027Mode();
    const pub27 = is2027PricingPublished();
    const pillsWrap = document.getElementById("mobileSpecTrimPills");
    const selA = document.getElementById("mspecSelectA");
    const selB = document.getElementById("mspecSelectB");

    if (state.mobileSpecTrimIdx >= trims.length) state.mobileSpecTrimIdx = 0;
    if (state.mobileSpecCompareA >= trims.length) state.mobileSpecCompareA = 0;
    if (state.mobileSpecCompareB >= trims.length) state.mobileSpecCompareB = Math.min(1, trims.length - 1);

    if (pillsWrap) {
      pillsWrap.innerHTML = trims.map((t, idx) => {
        const pVal = getEffectiveTrimPrice(t);
        const pLabel = is27 && !pub27 ? `约${fmtWan(pVal)}万` : `${fmtWan(pVal)}万`;
        return `
          <button type="button" class="mspec-trim-pill ${idx === state.mobileSpecTrimIdx ? "active" : ""}" data-mspec-trim="${idx}">
            <strong>${t.shortName}</strong>
            <small>${pLabel}</small>
          </button>
        `;
      }).join("");

      pillsWrap.querySelectorAll("[data-mspec-trim]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.mobileSpecTrimIdx = Number(btn.dataset.mspecTrim);
          pillsWrap.querySelectorAll(".mspec-trim-pill").forEach((b, i) => {
            b.classList.toggle("active", i === state.mobileSpecTrimIdx);
          });
          renderMobileSpecs();
        });
      });
    }

    const optsHtml = trims.map((t, idx) => {
      const pVal = getEffectiveTrimPrice(t);
      const pLabel = is27 && !pub27 ? `预测约${fmtWan(pVal)}万` : `${fmtWan(pVal)}万`;
      return `<option value="${idx}">${t.shortName}（${pLabel}）</option>`;
    }).join("");
    if (selA) {
      selA.innerHTML = optsHtml;
      selA.value = String(state.mobileSpecCompareA);
    }
    if (selB) {
      selB.innerHTML = optsHtml;
      selB.value = String(state.mobileSpecCompareB);
    }
  }

  function renderMobileSpecs() {
    const listEl = document.getElementById("mobileSpecList");
    if (!listEl) return;

    const trims = getActiveTrims();
    const specRows = getActiveSpecRows();
    const isCompare = state.mobileSpecMode === "compare";
    const pillsWrap = document.getElementById("mobileSpecTrimPills");
    const compSels = document.getElementById("mobileSpecCompareSelectors");
    if (pillsWrap) pillsWrap.hidden = isCompare;
    if (compSels) compSels.hidden = !isCompare;

    const html = [];
    const idxA = state.mobileSpecCompareA;
    const idxB = state.mobileSpecCompareB;
    const trimA = trims[idxA] || trims[0];
    const trimB = trims[idxB] || trims[Math.min(1, trims.length - 1)];

    for (const row of specRows) {
      if (state.specCategory !== "all" && row.category !== state.specCategory) continue;
      if (row.group) {
        html.push(`<div class="mspec-group-title">${row.group}</div>`);
        continue;
      }
      if (state.diffOnly && !row.diff) continue;

      if (!isCompare) {
        const val = row.values[state.mobileSpecTrimIdx] || "";
        html.push(`
          <div class="mspec-row-card ${row.diff ? "is-diff" : ""}">
            <div class="mspec-row-label">${row.diff ? '<span class="diff-dot"></span>' : ""}${row.label}</div>
            <div class="mspec-row-val">${val}</div>
          </div>
        `);
      } else {
        const valA = row.values[idxA] || "";
        const valB = row.values[idxB] || "";
        const pairDiff = valA !== valB;
        if (state.diffOnly && !pairDiff) continue;
        html.push(`
          <div class="mspec-row-card ${pairDiff ? "is-diff" : ""}">
            <div class="mspec-row-label">${pairDiff ? '<span class="diff-dot"></span>' : ""}${row.label}</div>
            <div class="mspec-pk-grid">
              <div class="mspec-pk-col">
                <small>${trimA.shortName}</small>
                <span>${valA}</span>
              </div>
              <div class="mspec-pk-col">
                <small>${trimB.shortName}</small>
                <span>${valB}</span>
              </div>
            </div>
          </div>
        `);
      }
    }

    listEl.innerHTML = html.join("");
  }

  // ------------------------------------------------------------------
  // 6. 渲染与更新计算器（全面支持 2027新款选配预设 & 2026现款）
  // ------------------------------------------------------------------
  function getCurrentTrim() {
    const trims = getActiveTrims();
    return trims.find((t) => t.id === state.trimId) || trims[0];
  }

  function getCurrentPlan() {
    return FINANCE_PLANS.find((p) => p.id === state.planId) || FINANCE_PLANS[0];
  }

  function getCurrentBatmanPackage() {
    if (!is2027Mode()) return null;
    const pkgs = get2027BatmanPackages();
    return pkgs.find((p) => p.id === state.batman27Id) || pkgs[0];
  }

  function renderBatteryPicker() {
    const section = document.getElementById("batteryPickerSection");
    const grid = document.getElementById("batteryBundleGrid");
    const editRow = document.getElementById("batteryPriceEditRow");
    const editInp = document.getElementById("customBatteryUpgradeInput");
    if (!section || !grid) return;

    const is27 = is2027Mode();
    section.hidden = !is27;
    if (!is27) return;

    const trim = getCurrentTrim();
    const bats = get2027BatteryOptions();
    const pub = is2027PricingPublished();

    grid.innerHTML = bats.map((b) => {
      const active = state.battery27Id === b.id;
      const cltc = b.id === "bat_103" ? trim.cltc103 : trim.cltc95;
      const price = getEffectiveBatteryPrice(b);
      const priceText = b.id === "bat_95"
        ? "标配 ¥0"
        : (pub && b.officialPrice != null ? `+${fmtCurrency(price)}` : `预估 +${fmtCurrency(price)}`);
      return `
        <button type="button" class="wheel-bundle-card battery-card ${active ? "active" : ""}" data-battery-id="${b.id}">
          <div>
            <strong>${b.name}</strong>
            <span class="wb-desc">${b.chemistry} · ${b.chargeTime} · 当前版型 CLTC <strong>${cltc}km</strong></span>
          </div>
          <span class="wb-price">${priceText}</span>
        </button>
      `;
    }).join("");

    const showEdit = state.battery27Id === "bat_103" && !pub;
    if (editRow) editRow.hidden = !showEdit;
    if (editInp && showEdit) editInp.value = String(state.battery27UpgradePrice);

    grid.querySelectorAll("[data-battery-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.battery27Id = btn.dataset.batteryId;
        renderBatteryPicker();
        recalculate();
      });
    });
  }

  function renderBatmanPicker() {
    const section = document.getElementById("batmanPickerSection");
    const grid = document.getElementById("batmanOptionGrid");
    const detail = document.getElementById("batmanActiveDetail");
    const titleEl = document.getElementById("batmanActiveTitle");
    const listEl = document.getElementById("batmanActiveList");
    const priceInp = document.getElementById("customBatmanPriceInput");
    const noteEl = document.getElementById("batmanPickerPriceNote");
    if (!section || !grid) return;

    const is27 = is2027Mode();
    section.hidden = !is27;
    if (!is27) return;

    const pkgs = get2027BatmanPackages();
    const pub = is2027PricingPublished();
    if (noteEl) {
      noteEl.textContent = pub ? "官方选装价已同步 · 全系可选免备案" : "选装价待 1.8 公布，当前可设参考价试算";
    }

    grid.innerHTML = pkgs.map((p) => {
      const active = state.batman27Id === p.id;
      const price = getEffectiveBatmanPrice(p);
      const priceLabel = p.id === "none"
        ? "¥0"
        : (pub && p.officialPrice != null ? `+${fmtCurrency(price)}` : `预估 +${fmtCurrency(price)}`);
      return `
        <button type="button" class="batman-opt-card ${active ? "active" : ""} ${p.id === "batman_plus" ? "is-plus" : ""}" data-batman-id="${p.id}">
          <div class="boc-top">
            <span class="boc-badge">${p.badge}</span>
            <span class="boc-price">${priceLabel}</span>
          </div>
          <strong>${p.name}</strong>
          <span class="boc-desc">${p.summary}</span>
        </button>
      `;
    }).join("");

    const activePkg = getCurrentBatmanPackage();
    const isBatmanActive = Boolean(activePkg && activePkg.id !== "none");
    if (detail) detail.hidden = !isBatmanActive;
    if (isBatmanActive) {
      if (titleEl) titleEl.textContent = `已选：${activePkg.name}（车漆/轮毂/哥谭内饰已含，不重复计费）`;
      if (listEl) {
        listEl.innerHTML = (activePkg.items || []).map((it) => `<li>${it}</li>`).join("");
      }
      if (priceInp) {
        priceInp.value = String(getEffectiveBatmanPrice(activePkg));
        priceInp.disabled = Boolean(pub && activePkg.officialPrice != null);
      }
    }

    grid.querySelectorAll("[data-batman-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyBatmanPackage(btn.dataset.batmanId);
      });
    });
  }

  function applyBatmanPackage(pkgId) {
    const pkgs = get2027BatmanPackages();
    const pkg = pkgs.find((p) => p.id === pkgId) || pkgs[0];
    state.batman27Id = pkg.id;

    if (pkg.id !== "none") {
      // 蝙蝠侠套装限定专属极夜黑 / 哑光岩灰，且清除重复的撞色车顶；Plus 版自动清除重复的碳纤维尾翼/后视镜壳
      if (!pkg.allowedPaints?.includes(state.paintId)) {
        state.paintId = "matte_rock_gray";
      }
      state.selectedOptions.delete("contrastRoof");
      if (pkg.includesCarbon) {
        state.selectedOptions.delete("carbonWing");
        state.selectedOptions.delete("carbonMirror");
      }
    }

    renderBatmanPicker();
    renderWheelBundleGrid();
    renderPaintPicker();
    renderInteriorPicker();
    renderOptionsGrid();
    recalculate();
  }

  function renderInteriorPicker() {
    const section = document.getElementById("interiorPickerSection");
    const grid = document.getElementById("interiorOptionsGrid");
    const lockBox = document.getElementById("interiorBatmanLock");
    if (!section || !grid) return;

    const is27 = is2027Mode();
    section.hidden = !is27;
    if (!is27) return;

    const bm = getCurrentBatmanPackage();
    const lockedByBatman = Boolean(bm && bm.includesInterior);
    grid.hidden = lockedByBatman;
    if (lockBox) lockBox.hidden = !lockedByBatman;
    if (lockedByBatman) return;

    const interiors = get2027Interiors();
    if (!interiors.some((it) => it.id === state.interior27Id)) {
      state.interior27Id = interiors[0].id;
    }

    grid.innerHTML = interiors.map((it) => {
      const active = it.id === state.interior27Id;
      return `
        <button type="button" class="interior-opt-btn ${active ? "active" : ""}" data-interior-id="${it.id}" title="${it.desc}">
          <span class="pob-swatch" style="background:${it.swatch};border-color:${it.border};"></span>
          <span class="iob-meta">
            <strong>${it.name}${it.isNew ? '<em class="new-mini-tag">新</em>' : ""}</strong>
            <small>免费 ¥0</small>
          </span>
        </button>
      `;
    }).join("");

    grid.querySelectorAll("[data-interior-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.interior27Id = btn.dataset.interiorId;
        renderInteriorPicker();
        recalculate();
      });
    });
  }

  function selectTrim(trimId) {
    const trims = getActiveTrims();
    const trim = trims.find((t) => t.id === trimId) || trims[0];
    if (!trim) return;
    state.trimId = trim.id;
    state.basePrice = getEffectiveTrimPrice(trim);

    // 清除已变更为原厂标配或不兼容的选装
    (trim.standardOptions || []).forEach((optId) => state.selectedOptions.delete(optId));
    if (!trim.supportsKW) state.selectedOptions.delete("kwCoilover");
    if ((trim.standardOptions || []).includes("paint")) {
      state.paintId = "white";
      state.paintDrawerOpen = false;
    }
    if (trim.wheelStandardTop) {
      state.wheelBundleId = getActiveWheelBundles()[0].id;
    }

    const baseInput = document.getElementById("customBasePrice");
    if (baseInput) baseInput.value = String(state.basePrice);

    const baseLabel = document.getElementById("basePriceLabel");
    const tbdPill = document.getElementById("priceTbdPill");
    const refHint = document.getElementById("basePriceRefHint");

    if (is2027Mode()) {
      const pub = is2027PricingPublished();
      if (baseLabel) baseLabel.textContent = pub ? "2027款官方指导价（元）" : "2027款基础参考价（待 1.8 公布，可手改）";
      if (tbdPill) {
        tbdPill.hidden = false;
        tbdPill.textContent = pub ? "官方首发价已同步" : "预设试算价 · 上市自动刷新";
        tbdPill.classList.toggle("is-published", pub);
      }
      if (refHint) {
        refHint.textContent = pub
          ? `2027款官方首发指导价：${fmtCurrency(state.basePrice)}（支持手动微调）`
          : `${trim.estRange} · 标配95度金砖电池`;
      }
    } else {
      if (baseLabel) baseLabel.textContent = "2026款裸车指导价（元）";
      if (tbdPill) tbdPill.hidden = true;
      if (refHint) {
        refHint.textContent = trim.special
          ? `2026年4月官方限量指导价：${fmtCurrency(trim.oldPrice)}（支持手动微调）`
          : `2026款官方指导价：${fmtCurrency(trim.oldPrice)}（支持按门店优惠手改）`;
      }
    }

    renderCalcTrimSelector();
    renderBatteryPicker();
    renderBatmanPicker();
    renderWheelBundleGrid();
    renderPaintPicker();
    renderInteriorPicker();
    renderOptionsGrid();
    syncInsuranceDisplayForTrim();
    recalculate();
  }

  function renderWheelBundleGrid() {
    const includedBar = document.getElementById("trimIncludedBar");
    const includedTitle = document.getElementById("trimIncludedTitle");
    const includedTags = document.getElementById("trimIncludedTags");
    const wheelSection = document.getElementById("wheelBundleSection");
    const container = document.getElementById("wheelBundleGrid");
    const trim = getCurrentTrim();
    const bm = getCurrentBatmanPackage();
    const includedByBatman = Boolean(bm && bm.includesWheel);

    // 1) 渲染当前版本原厂已标配的高阶配置摘要条（若选装了 KW 绞牙避震，实时标出原标配双腔空悬已取消）
    if (includedBar && includedTags) {
      const badges = trim.includedBadges || [];
      const kwSelected = is2027Mode() && state.selectedOptions.has("kwCoilover") && trim.supportsKW;
      if (badges.length > 0) {
        includedBar.hidden = false;
        if (includedTitle) {
          const hasRemovedPaidOpts = trim.wheelStandardTop || (trim.standardOptions && trim.standardOptions.length > 0);
          includedTitle.textContent = hasRemovedPaidOpts
            ? "当前版本原厂已标配（已从下方付费选配中移除，无需重复花钱）："
            : "当前版本原厂自带高阶核心配置（无需加装）：";
        }
        includedTags.innerHTML = badges
          .map((txt) => {
            if (kwSelected && txt.includes("闭式双腔空气悬架")) {
              return `<span class="tib-tag is-cancelled">✕ 闭式双腔空气悬架（已因选装 KW 绞牙避震取消）</span>`;
            }
            return `<span class="tib-tag">✓ ${txt}</span>`;
          })
          .join("");
      } else {
        includedBar.hidden = true;
        includedTags.innerHTML = "";
      }
    }

    // 2) 若当前版本已标配顶配轮毂卡钳 或 已选装蝙蝠侠限量套装（自带专属轮毂+黄色Brembo卡钳），隐藏常规轮毂选配区
    const hideWheels = Boolean(trim.wheelStandardTop || includedByBatman);
    if (wheelSection) {
      wheelSection.hidden = hideWheels;
    }
    if (!container || hideWheels) {
      if (container) container.innerHTML = "";
      return;
    }

    const bundles = getActiveWheelBundles();
    if (!bundles.some((b) => b.id === state.wheelBundleId)) {
      state.wheelBundleId = bundles[0].id;
    }

    const wbTitle = document.getElementById("wheelBundleTitle");
    if (wbTitle) {
      wbTitle.textContent = is2027Mode()
        ? "轮毂 + 制动卡钳配置（2027款标配 21寸+四活塞 · 支持免费降级 19寸 或 升级 22寸六活塞）"
        : "轮毂 + Brembo 制动卡钳套装（2026款官方打包三选一）";
    }

    container.innerHTML = bundles.map((wb) => {
      const active = state.wheelBundleId === wb.id;
      const label = wb.priceLabel || (wb.price === 0 ? "¥0" : "+" + fmtCurrency(wb.price));
      return `
        <button type="button" class="wheel-bundle-card ${active ? "active" : ""}" data-wheel-bundle="${wb.id}">
          <div>
            <strong>${wb.name}</strong>
            <span class="wb-desc">${wb.desc}</span>
          </div>
          <span class="wb-price">${label}</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll("[data-wheel-bundle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wheelBundleId = btn.dataset.wheelBundle;
        renderWheelBundleGrid();
        recalculate();
      });
    });
  }

  function renderCalcTrimSelector() {
    const container = document.getElementById("calcTrimSelector");
    if (!container) return;
    const trims = getActiveTrims();
    const is27 = is2027Mode();
    const pub = is2027PricingPublished();
    container.innerHTML = trims.map((t) => {
      const pVal = getEffectiveTrimPrice(t);
      const pText = is27 && !pub ? `预估 ${fmtWan(pVal)}万` : `${fmtWan(pVal)}万`;
      return `
        <button type="button" class="trim-radio-btn ${t.id === state.trimId ? "active" : ""}" data-calc-trim="${t.id}">
          <strong>${t.shortName}</strong>
          <span>${pText}</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll("[data-calc-trim]").forEach((btn) => {
      btn.addEventListener("click", () => selectTrim(btn.dataset.calcTrim));
    });
  }

  function renderPaintPicker() {
    const section = document.getElementById("paintPickerSection");
    const toggleBtn = document.getElementById("paintToggleBtn");
    const swatchEl = document.getElementById("paintCurrentSwatch");
    const nameEl = document.getElementById("paintCurrentName");
    const descEl = document.getElementById("paintCurrentDesc");
    const priceEl = document.getElementById("paintCurrentPrice");
    const chevronEl = document.getElementById("paintChevron");
    const drawerEl = document.getElementById("paintDrawer");
    const gridEl = document.getElementById("paintOptionsGrid");
    const noteEl = document.getElementById("paintNoteText");
    if (!section) return;

    const trim = getCurrentTrim();
    const isExclusiveStd = (trim.standardOptions || []).includes("paint");
    section.hidden = isExclusiveStd;
    if (isExclusiveStd) return;

    const bm = getCurrentBatmanPackage();
    const batmanPaintLock = Boolean(bm && bm.includesPaint);
    const allPaints = getActivePaints();
    const visiblePaints = batmanPaintLock
      ? allPaints.filter((p) => (bm.allowedPaints || []).includes(p.id))
      : allPaints;

    let currentPaint = visiblePaints.find((p) => p.id === state.paintId) || visiblePaints[0];
    state.paintId = currentPaint.id;
    const effectivePrice = batmanPaintLock ? 0 : currentPaint.price;
    const isFree = effectivePrice === 0;

    if (swatchEl) {
      swatchEl.style.background = currentPaint.swatch;
      swatchEl.style.borderColor = currentPaint.border;
    }
    if (nameEl) nameEl.textContent = currentPaint.name;
    if (descEl) {
      if (batmanPaintLock) {
        descEl.textContent = `🦇 蝙蝠侠限量套装专属暗黑双色（极夜黑 / 哑光岩灰二选一，已含在套装内免费切换）`;
      } else {
        descEl.textContent = state.paintDrawerOpen
          ? `请在下方选择心仪车漆（共 ${visiblePaints.length} 款官方车漆，极昼白/极夜黑免费）`
          : `${currentPaint.desc} · 点击展开查看全部 ${visiblePaints.length} 款官方车漆`;
      }
    }
    if (priceEl) {
      priceEl.textContent = batmanPaintLock
        ? "套装已含 ¥0"
        : isFree
          ? "免费 ¥0"
          : `+${fmtCurrency(effectivePrice)}`;
      priceEl.classList.toggle("is-free", isFree);
    }
    if (chevronEl) {
      chevronEl.textContent = state.paintDrawerOpen ? "收起 ▴" : "展开 ▾";
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(state.paintDrawerOpen));
      toggleBtn.classList.toggle("is-open", state.paintDrawerOpen);
      toggleBtn.classList.toggle("is-paid", !isFree);
    }
    if (drawerEl) {
      drawerEl.hidden = !state.paintDrawerOpen;
    }
    if (noteEl) {
      noteEl.textContent = batmanPaintLock
        ? "蝙蝠侠限量套装专属提供「哑光岩灰」与「极夜黑」两款暗黑车漆，车漆费用已打包计入套装，不重复收费。"
        : is2027Mode()
          ? "说明：2027款共提供 9 款官方车漆（含全新主打色「哑光岩灰」）；极昼白/极夜黑默认免费 ¥0，其余个性车漆参考选装价 ¥6,000（如遇 1.8 上市限时限免权益将自动刷新）。"
          : "说明：极昼白、极夜黑为官方免费标配（¥0）；晨雾米/星穹灰/猎装绿/暗夜紫/星际紫常规选装价 ¥6,000（如遇官方限时大定免选装费权益，请直接选免费色按 ¥0 试算）。";
    }

    if (gridEl) {
      gridEl.innerHTML = visiblePaints.map((p) => {
        const active = p.id === currentPaint.id;
        const pPrice = batmanPaintLock ? 0 : p.price;
        const freeOpt = pPrice === 0;
        return `
          <button type="button" class="paint-option-btn ${active ? "active" : ""} ${freeOpt ? "is-free-opt" : ""}" data-paint-id="${p.id}">
            <span class="pob-left">
              <span class="pob-swatch" style="background:${p.swatch};border-color:${p.border};"></span>
              <span class="pob-name">${p.name}${p.isNew ? '<em class="new-mini-tag">新</em>' : ""}</span>
            </span>
            <span class="pob-price ${freeOpt ? "is-free" : ""}">${batmanPaintLock ? "套装含 ¥0" : freeOpt ? "免费 ¥0" : "+" + fmtCurrency(pPrice)}</span>
          </button>
        `;
      }).join("");

      gridEl.querySelectorAll("[data-paint-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.paintId = btn.dataset.paintId;
          const nextPaint = visiblePaints.find((p) => p.id === state.paintId);
          if (nextPaint && !nextPaint.allowContrastRoof) {
            state.selectedOptions.delete("contrastRoof");
          }
          renderPaintPicker();
          renderOptionsGrid();
          recalculate();
        });
      });
    }
  }

  function renderOptionsGrid() {
    const container = document.getElementById("optionsGrid");
    if (!container) return;
    const trim = getCurrentTrim();
    const bm = getCurrentBatmanPackage();
    const batmanActive = Boolean(bm && bm.id !== "none");
    const paints = getActivePaints();
    const currentPaint = paints.find((p) => p.id === state.paintId) || paints[0];
    const allOptions = getActiveOptions();

    // 过滤当前车型原厂已标配项、非四驱不可选 KW 绞牙、以及蝙蝠侠套装自带的冲突/已含项
    const availableOptions = allOptions.filter((opt) => {
      if ((trim.standardOptions || []).includes(opt.id)) return false;
      if (opt.requiresKW && !trim.supportsKW) return false;
      if (batmanActive && opt.id === "contrastRoof") return false;
      if (bm && bm.includesCarbon && opt.includedInBatmanPlus) return false;
      return true;
    });

    container.innerHTML = availableOptions.map((opt) => {
      const blockedByPaint =
        opt.id === "contrastRoof" &&
        !(trim.standardOptions || []).includes("paint") &&
        !currentPaint.allowContrastRoof;

      if (blockedByPaint) {
        state.selectedOptions.delete(opt.id);
      }

      const isChecked = !blockedByPaint && state.selectedOptions.has(opt.id);
      const cls = [
        "option-item",
        isChecked ? "is-selected" : "",
        blockedByPaint ? "is-disabled" : ""
      ].filter(Boolean).join(" ");

      const descText = blockedByPaint
        ? `已选「${currentPaint.name}」车漆，原厂已为同色黑顶，不支持选装撞色车顶（切换非黑色车漆后可选）`
        : opt.desc;

      const priceDisp = blockedByPaint
        ? "不可选"
        : opt.price === 0
          ? "预计免费 ¥0"
          : `${opt.priceTbd && !is2027PricingPublished() ? "参考 " : ""}+${fmtCurrency(opt.price)}`;

      const rulePill = opt.cancelsAirSusp
        ? `<em class="opt-rule-pill is-warn">取消标配空悬</em>`
        : opt.mutexAlert
          ? `<em class="opt-rule-pill is-mutex">二选一互斥</em>`
          : "";

      return `
        <label class="${cls}">
          <div class="opt-left">
            <input type="checkbox" data-opt-id="${opt.id}" ${isChecked ? "checked" : ""} ${blockedByPaint ? "disabled" : ""} />
            <div>
              <span class="opt-name">${opt.name}${rulePill}</span>
              <span class="opt-desc">${descText}</span>
            </div>
          </div>
          <span class="opt-price">${priceDisp}</span>
        </label>
      `;
    }).join("");

    const commitOptionSelection = (id, pickedOpt) => {
      if (pickedOpt && pickedOpt.exclusiveGroup) {
        allOptions.forEach((o) => {
          if (o.exclusiveGroup === pickedOpt.exclusiveGroup && o.id !== id) {
            state.selectedOptions.delete(o.id);
          }
        });
      }
      state.selectedOptions.add(id);
      renderWheelBundleGrid();
      renderOptionsGrid();
      recalculate();
    };

    container.querySelectorAll("input[data-opt-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.disabled) return;
        const id = cb.dataset.optId;
        const pickedOpt = allOptions.find((o) => o.id === id);

        if (!cb.checked) {
          state.selectedOptions.delete(id);
          renderWheelBundleGrid();
          renderOptionsGrid();
          recalculate();
          if (pickedOpt?.cancelsAirSusp) {
            showToast("已取消 KW 绞牙避震，恢复原厂标配闭式双腔空气悬架");
          }
          return;
        }

        // 规则弹窗 1：选装 KW 高性能绞牙避震将取消原厂标配闭式双腔空气悬架
        if (pickedOpt && pickedOpt.cancelsAirSusp) {
          cb.checked = false;
          openConfigConfirmModal({
            icon: "⚠️",
            tag: "底盘变更提醒",
            title: "选装 KW 高性能绞牙避震将取消标配空悬",
            isWarn: true,
            confirmText: "确认选装（取消空悬）",
            cancelText: "取消（保留双腔空悬）",
            bodyHtml: `
              <p>您当前所选的 <strong>${trim.shortName}</strong> 原厂标配 <strong>闭式双腔空气悬架（支持 85mm 高度调节及智能魔毯功能）</strong>。</p>
              <div class="ccm-callout is-warn">
                <strong>重要提示：</strong>勾选 <strong>原厂 KW 高性能绞牙避震</strong> 后，车辆将<strong>直接替换并取消标配的闭式双腔空气悬架</strong>（不再具备一键车高升降与空悬魔毯功能），改为纯机械赛道级可调绞牙减振器（16段回弹 / 12段压缩 / 35mm车高机械调节）。
              </div>
              <p>是否确认取消标配空气悬架并选装 KW 高性能绞牙避震？</p>
            `,
            onConfirm: () => {
              commitOptionSelection(id, pickedOpt);
              showToast("已选装 KW 高性能绞牙避震（原标配双腔空气悬架已取消）");
            }
          });
          return;
        }

        // 规则弹窗 2：副驾零重力座椅 与 后排「伊姆斯躺椅」模式不能同时选配
        if (pickedOpt && pickedOpt.mutexAlert && pickedOpt.exclusiveGroup) {
          const conflictingOpt = allOptions.find(
            (o) => o.exclusiveGroup === pickedOpt.exclusiveGroup && o.id !== id && state.selectedOptions.has(o.id)
          );
          const otherOpt = allOptions.find(
            (o) => o.exclusiveGroup === pickedOpt.exclusiveGroup && o.id !== id
          );
          cb.checked = false;

          if (conflictingOpt) {
            openConfigConfirmModal({
              icon: "🔄",
              tag: "座椅选配互斥",
              title: "伊姆斯躺椅与副驾零重力座椅不能同时选配",
              isWarn: true,
              confirmText: `确认替换为「${pickedOpt.id === "zeroGravity" ? "副驾零重力" : "伊姆斯躺椅"}」`,
              cancelText: "保留当前已选项",
              bodyHtml: `
                <p>受副驾座椅结构及后排腿托脚踏空间布局限制，<strong>「副驾零重力座椅」</strong>与<strong>「伊姆斯躺椅」模式</strong>属于互斥配置，<strong>无法同时选配</strong>。</p>
                <div class="ccm-callout">
                  继续确认后，将自动取消您已选的 <strong>${conflictingOpt.name}</strong>，并切换为 <strong>${pickedOpt.name}</strong>。
                </div>
              `,
              onConfirm: () => {
                commitOptionSelection(id, pickedOpt);
                showToast(`已切换为「${pickedOpt.id === "zeroGravity" ? "副驾零重力座椅" : "伊姆斯躺椅模式"}」（已自动取消另一互斥项）`);
              }
            });
          } else {
            openConfigConfirmModal({
              icon: "💡",
              tag: "座椅互斥规则提示",
              title: "提示：伊姆斯躺椅与副驾零重力不可同时选配",
              isWarn: false,
              confirmText: "知道了，确认选装",
              cancelText: "暂不选装",
              bodyHtml: `
                <p>您正在勾选 <strong>${pickedOpt.name}</strong>。</p>
                <div class="ccm-callout">
                  <strong>官方互斥规则告知：</strong><strong>「副驾零重力座椅」</strong>与后排<strong>「伊姆斯躺椅」模式</strong>不能同时选配（仅可二选一）。若后续再勾选「${otherOpt ? otherOpt.name : "另一项"}」，系统将提示并自动替换当前选择。
                </div>
              `,
              onConfirm: () => {
                commitOptionSelection(id, pickedOpt);
                showToast(`已选装「${pickedOpt.id === "zeroGravity" ? "副驾零重力座椅" : "伊姆斯躺椅模式"}」（与另一项互斥）`);
              }
            });
          }
          return;
        }

        commitOptionSelection(id, pickedOpt);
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

  function getPlanNoThresholdConfig(planId) {
    if (is2027Mode()) {
      const pb = LIVE_DATA.model2027?.presaleBenefit || DEFAULT_LIVE_DATA.model2027.presaleBenefit;
      return {
        amount: pb.netSave ?? 5000,
        title: "2027款小订权益 / 官方直减",
        badge: pb.badge || "2000抵7000（净省 ¥5,000）",
        shortDesc: `小订 ${pb.deposit} 抵 ${pb.credit}（净省 ${fmtCurrency(pb.netSave ?? 5000)}）`,
        breakdown: pb.desc || "2027款小订限时权益：支付 ¥2,000 意向金抵扣 ¥7,000 尾款（实际净省 ¥5,000）；正式上市若有新增官方大定现金/金融贴息，本页每日刷新后自动更新。"
      };
    }
    if (planId === "cash") {
      return {
        amount: 22200,
        title: "当前无门槛补贴（26款官方直减）",
        badge: "全款专享 -¥22,200",
        shortDesc: "10,000保险补贴 + 12,000全款金融补贴 + 200见面礼金",
        breakdown: "构成：10,000 保险补贴 + 12,000 金融补贴（选择全款购车专享）+ 200 见面礼金 = ¥22,200（若改选5年贷2年免息则为 ¥20,200）。"
      };
    }
    if (planId === "loan5_free2") {
      return {
        amount: 20200,
        title: "当前无门槛补贴（26款官方直减）",
        badge: "贷5年免2年 -¥20,200",
        shortDesc: "10,000保险补贴 + 10,000贷5年免2年金融补贴 + 200见面礼金",
        breakdown: "构成：10,000 保险补贴 + 10,000 金融补贴（选择5年贷款2年免息专享）+ 200 见面礼金 = ¥20,200（若改选全款购车则为 10,000+12,000+200 = ¥22,200）。"
      };
    }
    return {
      amount: 10200,
      title: "当前无门槛补贴（26款官方直减）",
      badge: "基础直减 -¥10,200",
      shortDesc: "10,000保险补贴 + 200见面礼金（不含专属金融补贴）",
      breakdown: "当前为标准分期贷：含 10,000 保险补贴 + 200 见面礼金 = ¥10,200（10,000 金融补贴需选“贷款5年前2年免息”，12,000 金融补贴需选“全款购车”，也可按实际报价手动修改）。"
    };
  }

  function syncNoThresholdUIForPlan(forceReset = false) {
    const cfg = getPlanNoThresholdConfig(state.planId);
    if (forceReset || !state.noThresholdManual) {
      state.noThresholdAmount = cfg.amount;
      const inp = document.getElementById("noThresholdInput");
      if (inp) inp.value = String(cfg.amount);
    }
    const titleEl = document.getElementById("noThresholdTitle");
    if (titleEl && cfg.title) titleEl.textContent = cfg.title;
    const badge = document.getElementById("noThresholdBadge");
    if (badge) badge.textContent = cfg.badge;
    const toggleText = document.getElementById("noThresholdToggleText");
    if (toggleText) toggleText.textContent = `计入官方立减 ${fmtCurrency(state.noThresholdAmount)}`;
    const breakdown = document.getElementById("noThresholdBreakdown");
    if (breakdown) breakdown.textContent = cfg.breakdown;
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

    syncNoThresholdUIForPlan(false);

    const detailBox = document.getElementById("financeDetailControls");
    if (detailBox) detailBox.classList.toggle("is-hidden", plan.isCash);

    const earlyBox = document.getElementById("earlyPayoffBox");
    if (earlyBox) earlyBox.hidden = !plan.isFree2Of5;

    const rateLabel = document.getElementById("rateFieldLabel");
    if (rateLabel) {
      rateLabel.textContent = plan.isFree2Of5 ? "后 3 年贷款年费率（%）" : "贷款年费率（%）";
    }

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
    const plan = getCurrentPlan();
    document.querySelectorAll("#loanYearsSelector .year-pill").forEach((btn) => {
      const y = Number(btn.dataset.years);
      btn.classList.toggle("active", y === state.loanYears);
      btn.disabled = Boolean(plan.fixedYears && y !== plan.years);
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
  function populateSubsidySelects() {
    const distSel = document.getElementById("districtSubsidySelect");
    if (distSel) {
      distSel.innerHTML = DISTRICT_SUBSIDIES.map(
        (d) => `<option value="${d.key}">${d.label}</option>`
      ).join("");
      distSel.value = state.districtKey;
    }

    const nbSel = document.getElementById("newBuyRegionSelect");
    if (nbSel) {
      nbSel.innerHTML = NEW_BUY_REGIONS.map(
        (r) => `<option value="${r.key}">${r.label}</option>`
      ).join("");
      nbSel.value = state.newBuyRegionKey;
    }
  }

  function setPolicyType(policy) {
    state.policyType = policy;
    document.querySelectorAll("#policySubsidyTabs .exc-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.policy === policy);
    });
    document.querySelectorAll("[data-policy-pane]").forEach((pane) => {
      pane.hidden = pane.dataset.policyPane !== policy;
    });
    recalculate();
  }

  function applyDistrictSubsidy(key) {
    state.districtKey = key;
    recalculate();
  }

  function applyNewBuyRegion(key) {
    state.newBuyRegionKey = key;
    recalculate();
  }

  // ------------------------------------------------------------------
  // 7. 省 → 市 × 车型版本联动车险选择器 & 自动地理定位（兜底按杭州基准 ¥8,500 按车型车损系数核算）
  // ------------------------------------------------------------------
  const COMPULSORY_INS_BASE = 950; // 全国统一交强险 950 元

  function calcTrimInsurance(cityBasePrice, trim) {
    const base = Math.max(COMPULSORY_INS_BASE, Number(cityBasePrice) || 8500);
    const t = trim || getCurrentTrim();
    const factor = typeof t.insFactor === "number" ? t.insFactor : 1.0;
    const commercial = (base - COMPULSORY_INS_BASE) * factor;
    return Math.round((COMPULSORY_INS_BASE + commercial) / 50) * 50;
  }

  function updateInsuranceSourceBar() {
    const formulaEl = document.getElementById("insFormulaLine");
    const noteEl = document.getElementById("insOriginNote");
    const searchLink = document.getElementById("insCitySearchLink");
    if (!formulaEl && !searchLink) return;

    const trim = getCurrentTrim();
    const base = Math.max(COMPULSORY_INS_BASE, Number(state.cityBasePrice) || 8500);
    const commercialBase = base - COMPULSORY_INS_BASE;
    const factor = typeof trim.insFactor === "number" ? trim.insFactor : 1.0;
    const commercialScaled = Math.round(commercialBase * factor);
    const modelQuote = calcTrimInsurance(base, trim);

    const cleanCity = (state.cityName || "杭州市").replace("（全市）", "");
    const searchCity = state.cityFallback
      ? (state.provinceKey !== "fallback" ? state.provinceName : "杭州市")
      : cleanCity;
    const locLabel = state.cityFallback ? "杭州市（兜底基准）" : cleanCity;

    if (formulaEl) {
      if (state.insuranceManual) {
        formulaEl.textContent = `当前采用您手填保费 ${fmtCurrency(state.insurance)}（本模型对「${locLabel}·${trim.shortName}」估算为 ${fmtCurrency(modelQuote)} = 交强 ¥950 + 商业险 ¥${commercialBase.toLocaleString("zh-CN")} × ${factor.toFixed(2)}）`;
      } else {
        formulaEl.textContent = `${fmtCurrency(modelQuote)} = 交强险 ¥950（法定统一） + ${locLabel}商业险基准 ¥${commercialBase.toLocaleString("zh-CN")} × ${trim.shortName} 系数 ${factor.toFixed(2)}（≈¥${commercialScaled.toLocaleString("zh-CN")}，按50元取整）`;
      }
    }

    if (noteEl) {
      noteEl.innerHTML = `<strong>数据说明：</strong>真实车险保费需险企凭车架号/身份证核保，公开网页并无全国 140+ 地市免登录的极氪 001 保费表。当前数字为「交强险 ¥950 + <strong>${locLabel}基准 ${fmtCurrency(base)}</strong> 按车型车损系数（${trim.insNote}）」综合估算，并非抓取自单一网页；点下方可直接查「<strong>${searchCity}</strong>」当地极氪 001 公开保费实测：`;
    }

    if (searchLink) {
      const kw = `${searchCity} 极氪001 ${trim.shortName} 首年保险 多少钱`;
      searchLink.href = `https://www.baidu.com/s?wd=${encodeURIComponent(kw)}`;
      searchLink.textContent = `查「${searchCity}」极氪001 ${trim.shortName} 首年保费实测（免登录）↗`;
    }
  }

  function populateProvinceSelect() {
    const provSel = document.getElementById("provinceSelect");
    if (!provSel) return;
    const trim = getCurrentTrim();
    const hzQuote = calcTrimInsurance(8500, trim);
    const opts = [
      `<option value="fallback">未查到/其他地区（默认按杭州 ¥${hzQuote.toLocaleString("zh-CN")}）</option>`,
      ...INSURANCE_REGIONS.map(
        (p) => `<option value="${p.key}">${p.name}（${p.cities.length}市参考）</option>`
      )
    ];
    provSel.innerHTML = opts.join("");
    provSel.value = "fallback";
    populateCitySelectForProvince("fallback");
  }

  function populateCitySelectForProvince(provKey) {
    const citySel = document.getElementById("citySelect");
    if (!citySel) return;
    const trim = getCurrentTrim();
    const hzQuote = calcTrimInsurance(8500, trim);
    const prov = INSURANCE_REGIONS.find((p) => p.key === provKey);
    if (!prov) {
      citySel.innerHTML = `<option value="fallback_hz">未查到城市（按杭州参考 ¥${hzQuote.toLocaleString("zh-CN")}）</option>`;
      citySel.value = "fallback_hz";
      return;
    }
    const cityOpts = [
      ...prov.cities.map((c) => {
        const q = calcTrimInsurance(c.price, trim);
        return `<option value="${c.key}">${c.name}（参考 ¥${q.toLocaleString("zh-CN")}）</option>`;
      }),
      `<option value="fallback_hz">本省其他未列明地市（按杭州参考 ¥${hzQuote.toLocaleString("zh-CN")}）</option>`
    ];
    citySel.innerHTML = cityOpts.join("");
  }

  function syncInsuranceDisplayForTrim() {
    const trim = getCurrentTrim();
    const provSel = document.getElementById("provinceSelect");
    const citySel = document.getElementById("citySelect");
    const insInput = document.getElementById("insuranceInput");
    const quoteLoc = document.getElementById("cityQuoteLoc");
    const quoteVal = document.getElementById("cityQuoteVal");
    const remark = document.getElementById("insuranceRemark");
    const detectText = document.getElementById("cityDetectText");

    const hzQuote = calcTrimInsurance(8500, trim);
    const fallbackOpt = provSel?.querySelector('option[value="fallback"]');
    if (fallbackOpt) {
      fallbackOpt.textContent = `未查到/其他地区（默认按杭州 ¥${hzQuote.toLocaleString("zh-CN")}）`;
    }

    // 刷新当前省份下各城市的下拉报价（自动随 Step 01 所选版本同步）
    populateCitySelectForProvince(state.provinceKey);
    if (citySel && state.cityKey) {
      citySel.value = state.cityKey;
    }

    const trimQuote = calcTrimInsurance(state.cityBasePrice, trim);
    const fullLoc = state.cityFallback
      ? (state.provinceKey !== "fallback" ? `${state.provinceName} · 其他未列明地市` : "未识别城市（杭州兜底）")
      : (state.provinceName === state.cityName.replace("（全市）", "") ? state.cityName : `${state.provinceName} · ${state.cityName}`);

    if (!state.insuranceManual) {
      state.insurance = trimQuote;
      if (insInput) insInput.value = String(trimQuote);
      if (quoteLoc) quoteLoc.textContent = fullLoc;
      if (quoteVal) {
        quoteVal.textContent = state.cityFallback
          ? `按杭州参考价 ${fmtCurrency(trimQuote)}`
          : `该市首年参考全险 ${fmtCurrency(trimQuote)}`;
      }
      if (detectText && !state.cityFallback) {
        detectText.textContent = `当前地区：${fullLoc}（参考首年全险 ${fmtCurrency(trimQuote)}）`;
      }
      if (remark) {
        if (state.cityFallback) {
          remark.classList.add("is-fallback");
          remark.innerHTML = `<strong>备注：</strong>未查到您所在城市报价，当前按 <strong>浙江省·杭州市</strong> 参考保险价 <strong>${fmtCurrency(trimQuote)}</strong> 计算（已随上方所选「${trim.shortName}」自动核算；${trim.insNote}，支持直接修改）。`;
        } else {
          remark.classList.remove("is-fallback");
          remark.innerHTML = `当前按 <strong>${fullLoc}</strong> 首年参考全险 <strong>${fmtCurrency(trimQuote)}</strong> 计算（含 ¥950 交强险 + 200万/300万三者 + 车损险，已随上方「${trim.shortName}」自动联动；支持直接修改）。`;
        }
      }
    } else if (remark) {
      remark.classList.remove("is-fallback");
      remark.innerHTML = `已使用您手动输入的首年保险费 <strong>${fmtCurrency(state.insurance)}</strong>（当前 ${fullLoc} 参考价为 ${fmtCurrency(trimQuote)}，重选上方省/市可恢复）。`;
    }

    updateInsuranceSourceBar();
  }

  function matchRegionAndCity(candidates) {
    // 先精确匹配地级市
    for (const raw of candidates) {
      if (!raw) continue;
      const norm = String(raw).trim().toLowerCase();
      for (const prov of INSURANCE_REGIONS) {
        for (const city of prov.cities) {
          for (const alias of city.aliases) {
            const al = alias.toLowerCase();
            if (norm.includes(al) || al.includes(norm)) {
              return { prov, city };
            }
          }
        }
      }
    }
    // 其次尝试匹配省份
    for (const raw of candidates) {
      if (!raw) continue;
      const norm = String(raw).trim().toLowerCase();
      for (const prov of INSURANCE_REGIONS) {
        for (const alias of prov.aliases) {
          const al = alias.toLowerCase();
          if (norm.includes(al) || al.includes(norm)) {
            return { prov, city: null };
          }
        }
      }
    }
    return null;
  }

  function applyCityInsurance({ provObj, cityObj, rawDetectedName, isFallback, fromManualSelect }) {
    const banner = document.getElementById("cityDetectBanner");
    const detectText = document.getElementById("cityDetectText");
    const remark = document.getElementById("insuranceRemark");
    const provSel = document.getElementById("provinceSelect");
    const citySel = document.getElementById("citySelect");
    const insInput = document.getElementById("insuranceInput");
    const quoteLoc = document.getElementById("cityQuoteLoc");
    const quoteVal = document.getElementById("cityQuoteVal");
    const trim = getCurrentTrim();

    if (provObj && cityObj && !isFallback) {
      const trimQuote = calcTrimInsurance(cityObj.price, trim);
      state.provinceKey = provObj.key;
      state.cityKey = cityObj.key;
      state.provinceName = provObj.name;
      state.cityName = cityObj.name;
      state.cityBasePrice = cityObj.price;
      state.cityFallback = false;
      state.cityDetected = true;
      state.insurance = trimQuote;
      state.insuranceManual = false;

      if (provSel) provSel.value = provObj.key;
      populateCitySelectForProvince(provObj.key);
      if (citySel) citySel.value = cityObj.key;
      if (insInput) insInput.value = String(trimQuote);

      const fullLoc = provObj.name === cityObj.name.replace("（全市）", "")
        ? cityObj.name
        : `${provObj.name} · ${cityObj.name}`;

      if (quoteLoc) quoteLoc.textContent = fullLoc;
      if (quoteVal) quoteVal.textContent = `该市首年参考全险 ${fmtCurrency(trimQuote)}`;

      if (banner && detectText) {
        banner.querySelector(".status-dot").className = "status-dot success";
        detectText.textContent = fromManualSelect
          ? `已选择：${fullLoc}（参考首年全险 ${fmtCurrency(trimQuote)}）`
          : `已自动定位到：${fullLoc}，已匹配该市参考保费`;
      }
      if (remark) {
        remark.classList.remove("is-fallback");
        remark.innerHTML = `当前按 <strong>${fullLoc}</strong> 首年参考全险 <strong>${fmtCurrency(trimQuote)}</strong> 计算（含 ¥950 交强险 + 200万/300万三者 + 车损险，已随上方「${trim.shortName}」自动联动；支持直接修改）。`;
      }
    } else {
      const keepProvKey = provObj ? provObj.key : "fallback";
      const trimQuote = calcTrimInsurance(8500, trim);
      state.provinceKey = keepProvKey;
      state.cityKey = "fallback_hz";
      state.provinceName = provObj ? provObj.name : "浙江省";
      state.cityName = "杭州市";
      state.cityBasePrice = 8500;
      state.cityFallback = true;
      state.cityDetected = false;
      state.insurance = trimQuote;
      state.insuranceManual = false;

      if (provSel) provSel.value = keepProvKey;
      populateCitySelectForProvince(keepProvKey);
      if (citySel) citySel.value = "fallback_hz";
      if (insInput) insInput.value = String(trimQuote);

      if (quoteLoc) quoteLoc.textContent = provObj ? `${provObj.name} · 其他未列明地市` : "未识别城市（杭州兜底）";
      if (quoteVal) quoteVal.textContent = `按杭州参考价 ${fmtCurrency(trimQuote)}`;

      const reason = rawDetectedName
        ? `识别到地区“${rawDetectedName}”暂无对应地市报价，已默认按杭州参考价 ${fmtCurrency(trimQuote)} 测算`
        : provObj
          ? `已选 ${provObj.name} 未列明地市，当前按杭州参考价 ${fmtCurrency(trimQuote)} 测算`
          : `未能自动获取所在城市（或处于代理/隐私网络），已默认按杭州参考价 ${fmtCurrency(trimQuote)} 测算`;

      if (banner && detectText) {
        banner.querySelector(".status-dot").className = "status-dot fallback";
        detectText.textContent = reason;
      }
      if (remark) {
        remark.classList.add("is-fallback");
        remark.innerHTML = `<strong>备注：</strong>未查到您所在城市报价，当前按 <strong>浙江省·杭州市</strong> 参考保险价 <strong>${fmtCurrency(trimQuote)}</strong> 计算（已随上方「${trim.shortName}」自动核算；${trim.insNote}，支持直接修改）。`;
      }
    }

    updateInsuranceSourceBar();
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
      detectText.textContent = "正在自动检测您所在省市以匹配当地车险报价...";
    }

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
        if (!rawCityFound && candidates.length) rawCityFound = candidates.join(" ");
        const matched = matchRegionAndCity(candidates);
        if (matched && matched.city) {
          applyCityInsurance({
            provObj: matched.prov,
            cityObj: matched.city,
            rawDetectedName: rawCityFound,
            isFallback: false,
            fromManualSelect: false
          });
          return;
        }
        if (matched && matched.prov) {
          applyCityInsurance({
            provObj: matched.prov,
            cityObj: null,
            rawDetectedName: rawCityFound,
            isFallback: true,
            fromManualSelect: false
          });
          return;
        }
        if (rawCityFound) break;
      } catch {
        // 忽略单个接口超时，尝试下一个
      }
    }

    applyCityInsurance({
      provObj: null,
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
    const is27 = is2027Mode();
    const pub27 = is2027PricingPublished();
    const bm = getCurrentBatmanPackage();
    const batmanActive = Boolean(bm && bm.id !== "none");

    let taxableOptionsSum = 0;
    let nonTaxableOptionsSum = 0; // 如家充桩
    let batteryUpgradeFee = 0;
    let batmanFee = 0;
    const pickedOptionNames = [];

    // 2027款电池包升级（选装 103kWh 麒麟）
    const activeBat = is27
      ? (get2027BatteryOptions().find((b) => b.id === state.battery27Id) || get2027BatteryOptions()[0])
      : null;
    if (is27 && activeBat && activeBat.id === "bat_103") {
      batteryUpgradeFee = Math.max(0, Number(getEffectiveBatteryPrice(activeBat)) || 0);
      taxableOptionsSum += batteryUpgradeFee;
      pickedOptionNames.push(`103kWh麒麟电池包(${fmtCurrency(batteryUpgradeFee)})`);
    }

    // 2027款蝙蝠侠限量套装（标准版 / Plus 进阶版）
    if (is27 && batmanActive) {
      batmanFee = Math.max(0, Number(getEffectiveBatmanPrice(bm)) || 0);
      taxableOptionsSum += batmanFee;
      pickedOptionNames.push(`${bm.shortName}(${fmtCurrency(batmanFee)})`);
    }

    // 轮毂 + 卡钳官方打包单选（蝙蝠侠套装或已标配顶配轮毂时不重复收费）
    const activeWheelBundles = getActiveWheelBundles();
    if (!trim.wheelStandardTop && !(bm && bm.includesWheel)) {
      const wb = activeWheelBundles.find((b) => b.id === state.wheelBundleId);
      if (wb && wb.price > 0) {
        taxableOptionsSum += wb.price;
        pickedOptionNames.push(`${wb.name}(${fmtCurrency(wb.price)})`);
      } else if (wb && wb.id === "w19_downgrade") {
        pickedOptionNames.push(`19英寸舒适长续航轮毂(免费降级 ¥0)`);
      }
    }

    // 外观车漆单选（蝙蝠侠套装已含极夜黑/哑光岩灰，不重复收费）
    const activePaints = getActivePaints();
    const currentPaint = activePaints.find((p) => p.id === state.paintId) || activePaints[0];
    if (!(trim.standardOptions || []).includes("paint")) {
      if (bm && bm.includesPaint) {
        pickedOptionNames.push(`专属车漆·${currentPaint.name}(套装含)`);
      } else if (currentPaint && currentPaint.price > 0) {
        taxableOptionsSum += currentPaint.price;
        pickedOptionNames.push(`车漆·${currentPaint.name}(${fmtCurrency(currentPaint.price)})`);
      } else if (currentPaint && is27) {
        pickedOptionNames.push(`车漆·${currentPaint.name}(免费)`);
      }
    }

    // 2027款内饰记录
    let interiorLabel = "";
    if (is27) {
      if (bm && bm.includesInterior) {
        interiorLabel = "哥谭暗夜黄麂皮座舱";
      } else {
        const itObj = get2027Interiors().find((it) => it.id === state.interior27Id) || get2027Interiors()[0];
        interiorLabel = `${itObj.name}内饰`;
        pickedOptionNames.push(`内饰·${itObj.name}(免费)`);
      }
    }

    const activeOptions = getActiveOptions();
    activeOptions.forEach((opt) => {
      if ((trim.standardOptions || []).includes(opt.id)) return;
      if (opt.requiresKW && !trim.supportsKW) return;
      if (batmanActive && opt.id === "contrastRoof") return;
      if (bm && bm.includesCarbon && opt.includedInBatmanPlus) return;
      if (opt.id === "contrastRoof" && !(trim.standardOptions || []).includes("paint") && !currentPaint.allowContrastRoof) return;
      if (state.selectedOptions.has(opt.id)) {
        const extraTag = opt.cancelsAirSusp ? "·取消原标配空悬" : "";
        pickedOptionNames.push(`${opt.name}(${opt.price === 0 ? "免费" : fmtCurrency(opt.price)}${extraTag})`);
        if (opt.taxable) taxableOptionsSum += opt.price;
        else nonTaxableOptionsSum += opt.price;
      }
    });

    const vehicleGross = Math.max(0, state.basePrice + taxableOptionsSum);
    const noThresholdDiscount = state.noThresholdEnabled
      ? Math.max(0, Number(state.noThresholdAmount) || 0)
      : 0;
    const vehicleNet = Math.max(0, vehicleGross - noThresholdDiscount);

    // 2026-2027 减半购置税（按折后开票车价算）
    const taxResult = calcPurchaseTax(vehicleNet);
    const purchaseTax = taxResult.payable;

    // 1) 地方区补：按当前折后开票价自动分档计算 + 更新官方政策来源栏
    const distItem = DISTRICT_SUBSIDIES.find((d) => d.key === state.districtKey) || DISTRICT_SUBSIDIES[0];
    const distCalc = distItem.calc(vehicleNet);
    const districtSubsidy = distCalc.amount;

    const distDisp = document.getElementById("districtSubsidyDisplay");
    const distTag = document.getElementById("districtTierTag");
    const distRemark = document.getElementById("districtSubsidyRemark");
    const distSourceBar = document.getElementById("districtSourceBar");
    const distSourceDate = document.getElementById("districtSourceDate");
    const distSourceLink = document.getElementById("districtSourceLink");
    if (distDisp) {
      distDisp.textContent = districtSubsidy > 0 ? `-${fmtCurrency(districtSubsidy)}` : "¥0";
      distDisp.closest(".readonly-calc-box")?.classList.toggle("is-zero", districtSubsidy <= 0);
    }
    if (distTag) distTag.textContent = distCalc.tier;
    if (distRemark) distRemark.textContent = distItem.note;
    if (distSourceBar && distSourceDate && distSourceLink) {
      const hasSrc = Boolean(distItem.sourceUrl);
      distSourceBar.hidden = !hasSrc;
      if (hasSrc) {
        distSourceDate.textContent = distItem.sourceDate;
        distSourceLink.textContent = distItem.sourceTitle;
        distSourceLink.href = distItem.sourceUrl;
      }
    }

    // 2) 新购 / 置换 / 报废三选一：按 LIVE_DATA 政策费率动态精算
    const natRates = LIVE_DATA.policies?.nationalRates || DEFAULT_LIVE_DATA.policies.nationalRates;
    const tradeInRate = natRates.tradeInRate ?? 0.08;
    const tradeInCap = natRates.tradeInCap ?? 15000;
    const scrapRate = natRates.scrapRate ?? 0.12;
    const scrapCap = natRates.scrapCap ?? 20000;

    const nbReg = NEW_BUY_REGIONS.find((r) => r.key === state.newBuyRegionKey) || NEW_BUY_REGIONS[0];
    const nbCalc = nbReg.calc(vehicleNet);
    const autoTradeIn = Math.min(Math.round(vehicleNet * tradeInRate), tradeInCap);
    const autoScrap = Math.min(Math.round(vehicleNet * scrapRate), scrapCap);

    // 更新新购面板只读展示与来源链接
    const nbDisp = document.getElementById("newBuySubsidyDisplay");
    const nbTag = document.getElementById("newBuyRuleTag");
    const nbRemark = document.getElementById("newBuyRemark");
    const nbSourceBar = document.getElementById("newBuySourceBar");
    const nbSourceDate = document.getElementById("newBuySourceDate");
    const nbSourceLink = document.getElementById("newBuySourceLink");
    if (nbDisp) {
      nbDisp.textContent = nbCalc.amount > 0 ? `-${fmtCurrency(nbCalc.amount)}` : "¥0";
      nbDisp.closest(".readonly-calc-box")?.classList.toggle("is-zero", nbCalc.amount <= 0);
    }
    if (nbTag) nbTag.textContent = nbCalc.tag;
    if (nbRemark) {
      nbRemark.classList.toggle("is-none", !nbReg.hasSubsidy);
      nbRemark.textContent = nbReg.note;
    }
    if (nbSourceBar && nbSourceDate && nbSourceLink) {
      const hasSrc = Boolean(nbReg.sourceUrl);
      nbSourceBar.hidden = !hasSrc;
      if (hasSrc) {
        nbSourceDate.textContent = nbReg.sourceDate;
        nbSourceLink.textContent = nbReg.sourceTitle;
        nbSourceLink.href = nbReg.sourceUrl;
      }
    }

    // 更新置换与报废面板只读展示
    const tiDisp = document.getElementById("tradeInSubsidyDisplay");
    if (tiDisp) tiDisp.textContent = `-${fmtCurrency(autoTradeIn)}`;
    const scDisp = document.getElementById("scrapSubsidyDisplay");
    if (scDisp) scDisp.textContent = `-${fmtCurrency(autoScrap)}`;

    const tiHint = document.getElementById("tradeInAutoHint");
    if (tiHint) {
      tiHint.textContent =
        vehicleNet * tradeInRate >= tradeInCap
          ? `当前开票价 ${fmtCurrency(vehicleNet)} × ${(tradeInRate * 100).toFixed(0)}% = ${fmtCurrency(vehicleNet * tradeInRate)}，已达国补封顶 ${fmtCurrency(tradeInCap)}`
          : `按当前开票价 ${fmtCurrency(vehicleNet)} × ${(tradeInRate * 100).toFixed(0)}% 自动计算为 ${fmtCurrency(autoTradeIn)}`;
    }
    const scHint = document.getElementById("scrapAutoHint");
    if (scHint) {
      scHint.textContent =
        vehicleNet * scrapRate >= scrapCap
          ? `当前开票价 ${fmtCurrency(vehicleNet)} × ${(scrapRate * 100).toFixed(0)}% = ${fmtCurrency(vehicleNet * scrapRate)}，已达国补封顶 ${fmtCurrency(scrapCap)}`
          : `按当前开票价 ${fmtCurrency(vehicleNet)} × ${(scrapRate * 100).toFixed(0)}% 自动计算为 ${fmtCurrency(autoScrap)}`;
    }

    let policySubsidy = 0;
    let policyLabel = "";
    let oldCarCredit = 0;
    let oldCarLabel = "";

    if (state.policyType === "newbuy") {
      policySubsidy = nbCalc.amount;
      policyLabel = `新购补贴（${nbReg.name}）`;
    } else if (state.policyType === "tradein") {
      policySubsidy = autoTradeIn;
      policyLabel = "国家置换更新补贴（8%封顶）";
      oldCarCredit = Math.max(0, Number(state.oldCarValue) || 0);
      oldCarLabel = "置换旧车残值回血";
    } else if (state.policyType === "scrap") {
      policySubsidy = autoScrap;
      policyLabel = "国家报废更新补贴（12%封顶）";
      oldCarCredit = Math.max(0, Number(state.scrapSalvage) || 0);
      oldCarLabel = "旧车报废回收残值";
    }

    const postSubsidyTotal = districtSubsidy + policySubsidy + oldCarCredit;

    // 保险与延保
    const insurance = Math.max(0, Number(state.insurance) || 0);
    const warranty = state.includeWarranty ? WARRANTY_PRICE : 0;

    // 首付与贷款计算（基于直减无门槛补贴后的开票价）
    let downPayment = vehicleNet;
    let loanAmount = 0;
    let months = 0;
    let totalInterest = 0;
    let monthlyPay = 0;
    let monthlyPayLater = 0; // 贷5年前2年免息的后3年月供
    let remainingAt24 = 0;   // 满24期提前结清的剩余本金
    let exactIRR = 0;

    if (!plan.isCash) {
      const pct = Math.min(80, Math.max(plan.minDownPct, state.downPaymentPct));
      downPayment = Math.round(vehicleNet * (pct / 100));
      loanAmount = Math.max(0, vehicleNet - downPayment);
      months = Math.max(12, state.loanYears * 12);
      const ratePct = Math.max(0, Number(state.flatRate) || 0);

      if (plan.isFree2Of5) {
        // 官方当前真实政策：贷款 5 年（60 期），前 2 年（24 期）0 息，后 3 年（36 期）按年费率计息
        const baseMonthlyPrincipal = loanAmount / 60;
        monthlyPay = Math.round(baseMonthlyPrincipal);
        remainingAt24 = Math.round(loanAmount * (36 / 60));

        if (state.earlyPayoffAt2Y) {
          totalInterest = 0;
          monthlyPayLater = 0;
          exactIRR = 0;
        } else {
          // 后 3 年（36 期）计息
          totalInterest = Math.round(loanAmount * (ratePct / 100) * 3);
          const laterMonthly = baseMonthlyPrincipal + (loanAmount * (ratePct / 100) * 3) / 36;
          monthlyPayLater = Math.round(laterMonthly);
          const cashflows = [
            ...Array(24).fill(baseMonthlyPrincipal),
            ...Array(36).fill(laterMonthly)
          ];
          exactIRR = solveCashflowIRR(loanAmount, cashflows);
        }
      } else {
        // 标准等额分期贷
        totalInterest = Math.round(loanAmount * (ratePct / 100) * state.loanYears);
        const exactMonthly = (loanAmount + totalInterest) / months;
        monthlyPay = Math.round(exactMonthly);
        monthlyPayLater = monthlyPay;
        exactIRR = solveCashflowIRR(loanAmount, Array(months).fill(exactMonthly));
      }
    }

    // 提车首期落地价（首付 + 减半购置税 + 保险 + 可选6988延保 + 可选家充桩）
    const landingPrice = downPayment + purchaseTax + insurance + warranty + nonTaxableOptionsSum;
    // 扣除区补 + 三选一政策补贴 + 旧车残值后的净落地支出
    const netLandingRaw = landingPrice - postSubsidyTotal;
    // 全周期净购车总支出（扣除全部补贴与旧车残值）
    const grandTotalGross = vehicleNet + purchaseTax + insurance + warranty + nonTaxableOptionsSum + totalInterest;
    const grandTotalNet = Math.max(0, grandTotalGross - postSubsidyTotal);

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
        taxFormulaText.innerHTML = `折后开票价 ${fmtCurrency(vehicleNet)} 已超过 <strong>33.9万</strong> 封顶线：享受最高减税 <strong>¥15,000</strong>，超出部分按 10% 征收（<code>开票价÷1.13×10% - 15,000</code>）`;
      } else {
        taxFormulaText.innerHTML = `折后开票价 ${fmtCurrency(vehicleNet)} ≤ 33.9万：直接减半按 5% 征收（<code>开票价÷1.13×5%</code>），已享国家减免 <strong>${fmtCurrency(taxResult.exempt)}</strong>`;
      }
    }

    // 延保卡片高亮
    const wtCard = document.querySelector(".warranty-toggle-card");
    if (wtCard) wtCard.classList.toggle("is-checked", state.includeWarranty);

    // --- 更新右侧仪表盘 ---
    const shortProv = (state.provinceName || "浙江").replace(/省|市|壮族自治区|维吾尔自治区|回族自治区|自治区/g, "");
    const shortCity = (state.cityName || "杭州").replace(/（全市）|市/g, "");
    const insSourceTag = state.insuranceManual
      ? "手动输入"
      : state.cityFallback
        ? "杭州参考"
        : shortProv === shortCity
          ? `${shortCity}参考`
          : `${shortProv}·${shortCity}参考`;

    const sumEyebrow = document.getElementById("sumEyebrow");
    if (sumEyebrow) {
      sumEyebrow.textContent = is27
        ? (pub27 ? "2027 OFFICIAL LIVE BUDGET" : "2027 CONFIGURATOR · PRESET ESTIMATE")
        : "2026 CLASSIC LIVE BUDGET";
    }
    document.getElementById("sumTrimName").textContent = trim.fullName;

    // 2027款专属配置预设摘要条
    const dashPresetTags = document.getElementById("dashPresetTags");
    const dashTbdNote = document.getElementById("dashPriceTbdNote");
    if (is27 && dashPresetTags) {
      const cltcNow = activeBat?.id === "bat_103" ? trim.cltc103 : trim.cltc95;
      const tags = [
        `${activeBat?.short || "95度金砖"} (${cltcNow}km)`,
        `车漆·${currentPaint.name}`,
        interiorLabel,
        batmanActive ? `🦇 ${bm.shortName}` : "常规外观"
      ];
      if (state.selectedOptions.has("zeroGravity")) tags.push("副驾零重力座椅");
      if (state.selectedOptions.has("eamesSeat")) tags.push("伊姆斯躺椅模式");
      if (state.selectedOptions.has("kwCoilover") && trim.supportsKW) tags.push("⚙ KW绞牙(取消空悬)");
      dashPresetTags.innerHTML = tags.map((t) => `<span class="dps-tag">${t}</span>`).join("");
      if (dashTbdNote) {
        dashTbdNote.textContent = pub27
          ? `✅ 已同步 2027款官方首发真价（数据更新：${LIVE_DATA.meta?.lastUpdated || "2026-12-25"}）`
          : "⏳ 2027款正式首发价待 1月8日 公布，当前为配置预设试算；官宣后每日自动刷新真价";
        dashTbdNote.classList.toggle("is-published", pub27);
      }
    }

    // 逐项明细（含 2027 电池包 & 蝙蝠侠套装单独明细展示）
    const bdVehicleLabel = document.getElementById("bdVehiclePriceLabel");
    if (bdVehicleLabel) {
      bdVehicleLabel.textContent = is27 && !pub27 ? "预设车价（含全部车体选装）" : "车辆指导价（含车体选装）";
    }
    const bdBatRow = document.getElementById("bdBatteryRow");
    if (bdBatRow) {
      bdBatRow.hidden = !(is27 && batteryUpgradeFee > 0);
      const batVal = document.getElementById("bdBattery");
      if (batVal) batVal.textContent = `+${fmtCurrency(batteryUpgradeFee)}`;
    }
    const bdBmRow = document.getElementById("bdBatmanRow");
    if (bdBmRow) {
      bdBmRow.hidden = !(is27 && batmanActive);
      const bmLbl = document.getElementById("bdBatmanLabel");
      const bmVal = document.getElementById("bdBatman");
      if (bmLbl && bm) bmLbl.textContent = `${bm.shortName}（${pub27 ? "官方选装" : "预设参考"}）`;
      if (bmVal) bmVal.textContent = `+${fmtCurrency(batmanFee)}`;
    }
    document.getElementById("sumPlanBadge").textContent = plan.isCash
      ? "全款购车"
      : plan.isFree2Of5
        ? (state.earlyPayoffAt2Y ? "贷5年前2年免息 · 满2年结清" : "贷5年前2年免息")
        : `${state.loanYears}年标准分期`;

    const landingTitle = document.getElementById("sumLandingTitle");
    const landingFormula = document.getElementById("sumLandingFormula");
    const landingNote = document.getElementById("sumLandingNote");
    const noThrNote = noThresholdDiscount > 0 ? `已含无门槛补贴 -${fmtCurrency(noThresholdDiscount)}` : "未计入无门槛补贴";

    if (plan.isCash) {
      landingTitle.textContent = "预估全款落地价（补贴发放前）";
      landingFormula.textContent = `全车款 + 减半购置税 + 保险${state.includeWarranty ? " + 终身延保" : ""}`;
      landingNote.textContent = `${noThrNote}；含${insSourceTag}保费 ${fmtCurrency(insurance)}${state.includeWarranty ? " + 6988终身延保" : ""}`;
    } else {
      landingTitle.textContent = "预估提车落地价（首期支出）";
      landingFormula.textContent = `首付 + 减半购置税 + 保险${state.includeWarranty ? " + 终身延保" : ""}`;
      landingNote.textContent = `${noThrNote}；提车当天首期支出（不含后续月供；${insSourceTag}保费 ${fmtCurrency(insurance)}${state.cityFallback && !state.insuranceManual ? " · 备注：杭州参考价" : ""}）`;
    }

    document.getElementById("sumLandingPrice").textContent = fmtCurrency(landingPrice);

    // 扣除区补/三选一补贴/旧车残值后的净落地支出条
    const netStrip = document.getElementById("sumNetLandingStrip");
    const netVal = document.getElementById("sumNetLandingValue");
    const netLabel = document.getElementById("sumNetLandingLabel");
    if (netStrip && netVal && netLabel) {
      netStrip.hidden = postSubsidyTotal <= 0;
      if (postSubsidyTotal > 0) {
        netLabel.textContent = `扣区补/政策补贴/旧车回血（-${fmtCurrency(postSubsidyTotal)}）后净支出`;
        netVal.textContent =
          netLandingRaw >= 0
            ? fmtCurrency(netLandingRaw)
            : `¥0（盈余 ${fmtCurrency(Math.abs(netLandingRaw))}）`;
      }
    }

    const shownMobilePrice = postSubsidyTotal > 0 ? Math.max(0, netLandingRaw) : landingPrice;
    document.getElementById("msbPrice").textContent = fmtCurrency(shownMobilePrice);
    document.getElementById("msbLabel").textContent = plan.isCash
      ? `${trim.shortName} · ${postSubsidyTotal > 0 ? "净全款落地" : "全款落地"}`
      : `${trim.shortName} · ${postSubsidyTotal > 0 ? "净首期落地" : "首期落地"}（月供 ${fmtCurrency(monthlyPay)}）`;

    const sumMonthlyLabel = document.getElementById("sumMonthlyLabel");
    const sumMonthlyPayEl = document.getElementById("sumMonthlyPay");
    const sumMonthlySub2 = document.getElementById("sumMonthlySub2");
    const sumInterestLabel = document.getElementById("sumInterestLabel");
    const sumTotalInterestEl = document.getElementById("sumTotalInterest");
    const sumIrrSub = document.getElementById("sumIrrSub");

    if (plan.isCash) {
      sumMonthlyLabel.textContent = "分期月供（全款无需分期）";
      sumMonthlyPayEl.textContent = "¥0 / 月";
      sumMonthlySub2.textContent = "贷款本金 ¥0";
      sumInterestLabel.textContent = "分期总利息";
      sumTotalInterestEl.textContent = "¥0";
      sumIrrSub.textContent = "全款购车 · 0 金融成本";
    } else if (plan.isFree2Of5) {
      sumMonthlyLabel.textContent = "前 2 年免息月供（1–24期）";
      sumMonthlyPayEl.textContent = `${fmtCurrency(monthlyPay)} / 月`;
      if (state.earlyPayoffAt2Y) {
        sumMonthlySub2.textContent = `满 2 年结清尾款 ${fmtCurrency(remainingAt24)}（总贷 ${fmtCurrency(loanAmount)}）`;
        sumInterestLabel.textContent = "实际总利息（满2年结清）";
        sumTotalInterestEl.textContent = "¥0";
        sumIrrSub.textContent = "前 2 年 0 息结清 · 真实年化 0.00%";
      } else {
        sumMonthlySub2.textContent = `后 3 年（25–60期）${fmtCurrency(monthlyPayLater)} / 月`;
        sumInterestLabel.textContent = "分期总利息（还满5年）";
        sumTotalInterestEl.textContent = fmtCurrency(totalInterest);
        sumIrrSub.textContent = `前2年0息 · 5年综合真实年化 ${exactIRR.toFixed(2)}%`;
      }
    } else {
      sumMonthlyLabel.textContent = `分期月供（${state.loanYears}年 / ${months}期）`;
      sumMonthlyPayEl.textContent = `${fmtCurrency(monthlyPay)} / 月`;
      sumMonthlySub2.textContent = `贷款本金 ${fmtCurrency(loanAmount)}（${100 - state.downPaymentPct}%）`;
      sumInterestLabel.textContent = "分期总利息";
      sumTotalInterestEl.textContent = fmtCurrency(totalInterest);
      sumIrrSub.textContent = `年费率 ${Number(state.flatRate).toFixed(2)}% · 真实年化 ${exactIRR.toFixed(2)}%`;
    }

    // 逐项明细
    document.getElementById("bdVehiclePrice").textContent = fmtCurrency(vehicleGross);
    const noThrRow = document.getElementById("bdNoThresholdRow");
    noThrRow.hidden = noThresholdDiscount <= 0;
    const noThrCfg = getPlanNoThresholdConfig(state.planId);
    noThrRow.querySelector("span").textContent = state.noThresholdManual
      ? "官方/小订直减（手填）"
      : is27
        ? `小订权益直减（${noThrCfg.shortDesc}）`
        : `当前无门槛补贴（${state.planId === "cash" ? "全款1万险+1.2万金+200礼" : state.planId === "loan5_free2" ? "贷5免2·1万险+1万金+200礼" : "1万险+200礼"}）`;
    document.getElementById("bdNoThreshold").textContent = `-${fmtCurrency(noThresholdDiscount)}`;
    document.getElementById("bdInvoicePrice").textContent = fmtCurrency(vehicleNet);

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

    const distRow = document.getElementById("bdDistrictRow");
    distRow.hidden = districtSubsidy <= 0;
    document.getElementById("bdDistrictLabel").textContent = `地方区补（${distItem.shortName}）`;
    document.getElementById("bdDistrict").textContent = `-${fmtCurrency(districtSubsidy)}`;

    const polRow = document.getElementById("bdPolicyRow");
    polRow.hidden = policySubsidy <= 0;
    document.getElementById("bdPolicyLabel").textContent = policyLabel || "政策补贴（三选一）";
    document.getElementById("bdPolicy").textContent = `-${fmtCurrency(policySubsidy)}`;

    const oldRow = document.getElementById("bdOldCarRow");
    oldRow.hidden = oldCarCredit <= 0;
    document.getElementById("bdOldCarLabel").textContent = oldCarLabel || "旧车残值回血";
    document.getElementById("bdOldCar").textContent = `-${fmtCurrency(oldCarCredit)}`;

    document.getElementById("sumGrandTotal").textContent = fmtCurrency(grandTotalNet);
    document.getElementById("sumGrandTotalLabel").textContent =
      postSubsidyTotal > 0 ? "全周期净购车总支出" : "全周期购车总支出";
    document.getElementById("sumGrandTotalSub").textContent =
      postSubsidyTotal > 0
        ? `原总支出 ${fmtCurrency(grandTotalGross)}，已扣除补贴与旧车回血 ${fmtCurrency(postSubsidyTotal)}`
        : "含折后全车款 + 减半税险 + 利息 + 可选延保/家充桩";

    // 构成条
    const denom = Math.max(1, grandTotalGross);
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
      modelYear: state.modelYear,
      pricingPublished: is27 ? pub27 : true,
      trimName: trim.fullName,
      batteryDesc: is27 && activeBat ? `${activeBat.short}（CLTC ${activeBat.id === "bat_103" ? trim.cltc103 : trim.cltc95}km）` : "",
      interiorLabel,
      planName: plan.name,
      isCash: plan.isCash,
      isFree2Of5: Boolean(plan.isFree2Of5),
      earlyPayoffAt2Y: state.earlyPayoffAt2Y,
      vehicleGross,
      noThresholdDiscount,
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
      monthlyPayLater,
      remainingAt24,
      totalInterest,
      purchaseTax,
      taxExempt: taxResult.exempt,
      insurance,
      insSourceTag,
      warranty,
      nonTaxableOptionsSum,
      districtSubsidy,
      policySubsidy,
      policyLabel,
      oldCarCredit,
      oldCarLabel,
      postSubsidyTotal,
      landingPrice,
      netLandingRaw,
      grandTotalNet
    };
  }

  function buildBudgetShareText() {
    const s = state.lastSnapshot;
    if (!s) return "";
    const opts = s.pickedOptionNames.length ? s.pickedOptionNames.join("、") : "无额外选装";
    let financeDesc = "全款购车";
    let monthlyDesc = null;
    if (!s.isCash) {
      if (s.isFree2Of5) {
        financeDesc = s.earlyPayoffAt2Y
          ? `贷款 5 年 · 前 2 年免息（首付 ${s.downPaymentPct}%，计划满 2 年提前结清）`
          : `贷款 5 年 · 前 2 年免息（首付 ${s.downPaymentPct}%，后 3 年年费率 ${Number(s.flatRate).toFixed(2)}%，5年综合年化 ${s.exactIRR.toFixed(2)}%）`;
        monthlyDesc = s.earlyPayoffAt2Y
          ? `▶ 分期还款：前 24 期免息月供 ${fmtCurrency(s.monthlyPay)} / 月，满 2 年结清尾款 ${fmtCurrency(s.remainingAt24)}（总利息 ¥0）`
          : `▶ 分期月供：前 24 期 ${fmtCurrency(s.monthlyPay)} / 月（0息），后 36 期 ${fmtCurrency(s.monthlyPayLater)} / 月（5年总利息 ${fmtCurrency(s.totalInterest)}）`;
      } else {
        financeDesc = `${s.planName}（首付 ${s.downPaymentPct}% / ${s.loanYears}年 ${s.months}期 / 年费率 ${Number(s.flatRate).toFixed(2)}% / 折合年化 ${s.exactIRR.toFixed(2)}%）`;
        monthlyDesc = `▶ 分期月供：${fmtCurrency(s.monthlyPay)} / 月 × ${s.months}期（总利息 ${fmtCurrency(s.totalInterest)}）`;
      }
    }
    const lines = [
      `【极氪 001 购车预算单 · ${s.modelYear === "2027" ? (s.pricingPublished ? "2027款官方价" : "2027款配置预设/待1.8公布真价") : "2026款现款"}】`,
      `车型：${s.trimName}${s.batteryDesc ? ` · ${s.batteryDesc}` : ""}`,
      s.interiorLabel ? `座舱内饰：${s.interiorLabel}` : null,
      `选装：${opts}`,
      `车价明细：${s.modelYear === "2027" && !s.pricingPublished ? "预设参考价含选装" : "指导价含选装"} ${fmtCurrency(s.vehicleGross)}${s.noThresholdDiscount > 0 ? ` - 官方/小订直减 ${fmtCurrency(s.noThresholdDiscount)}（${getPlanNoThresholdConfig(state.planId).shortDesc}）= 折后开票价 ${fmtCurrency(s.vehicleNet)}` : ""}`,
      `金融方案：${financeDesc}`,
      `--------------------------------`,
      `・${s.isCash ? "全车款" : "车辆首付"}：${fmtCurrency(s.downPayment)}`,
      `・购置税（2026-2027减半）：${fmtCurrency(s.purchaseTax)}（已享减免 ${fmtCurrency(s.taxExempt)}）`,
      `・首年车险（${s.insSourceTag}）：${fmtCurrency(s.insurance)}`,
      `・官方终身延保：${s.warranty > 0 ? fmtCurrency(s.warranty) : "未计入"}`,
      s.nonTaxableOptionsSum > 0 ? `・7kW家充桩：${fmtCurrency(s.nonTaxableOptionsSum)}` : null,
      s.districtSubsidy > 0 ? `・地方区补减免：-${fmtCurrency(s.districtSubsidy)}` : null,
      s.policySubsidy > 0 ? `・${s.policyLabel}：-${fmtCurrency(s.policySubsidy)}` : null,
      s.oldCarCredit > 0 ? `・${s.oldCarLabel}：-${fmtCurrency(s.oldCarCredit)}` : null,
      `--------------------------------`,
      `▶ 提车首期落地价：${fmtCurrency(s.landingPrice)}`,
      s.postSubsidyTotal > 0
        ? `▶ 扣区补/政策补贴/旧车残值后净支出：${s.netLandingRaw >= 0 ? fmtCurrency(s.netLandingRaw) : `¥0（盈余 ${fmtCurrency(Math.abs(s.netLandingRaw))}）`}`
        : null,
      monthlyDesc,
      `▶ 全周期净购车总支出：${fmtCurrency(s.grandTotalNet)}`
    ].filter(Boolean);
    return lines.join("\n");
  }

  // ------------------------------------------------------------------
  // 9. 渲染小红书高赞配件卡片（筛选 + 最新/最热/收藏多排序 + 往下刷无限加载）
  // ------------------------------------------------------------------
  function fmtMetric(num) {
    if (num >= 10000) return (num / 10000).toFixed(1).replace(/\.0$/, "") + "万";
    return num.toLocaleString("zh-CN");
  }

  function getFilteredSortedAccessories() {
    const list = ACCESSORIES.filter(
      (item) => state.accCategory === "all" || item.category === state.accCategory
    );
    const copy = list.slice();
    if (state.accSort === "latest") {
      copy.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (state.accSort === "collects") {
      copy.sort((a, b) => b.collects - a.collects);
    } else {
      // 最热：综合浏览量 + 点赞加权热度（点赞浏览最多）
      copy.sort((a, b) => (b.views + b.likes * 10) - (a.views + a.likes * 10));
    }
    return copy;
  }

  function renderAccessories() {
    const grid = document.getElementById("accessoriesGrid");
    if (!grid) return;

    const allMatched = getFilteredSortedAccessories();
    const total = allMatched.length;
    const shownCount = Math.min(state.accVisibleCount, total);
    const visibleItems = allMatched.slice(0, shownCount);

    grid.innerHTML = visibleItems.map((item) => {
      const xhsUrl = `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(item.xhsKeyword)}&source=web_search_result_notes`;
      const isHot = state.accSort === "hot";
      const isCol = state.accSort === "collects";
      return `
        <article class="xhs-card" data-acc-cat="${item.category}">
          <a href="${xhsUrl}" target="_blank" rel="noopener noreferrer" class="xhs-img-link" title="点击跳转小红书查看「${item.title}」车主实拍原帖">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <span class="xhs-badge">小红书热推</span>
            <span class="xhs-date-badge">${item.date.slice(5)}</span>
            <span class="xhs-hover-cta">点击看原帖 ↗</span>
          </a>
          <div class="xhs-body">
            <div class="xhs-meta-row">
              <span class="xhs-cat">${item.catLabel}</span>
              <span class="xhs-stars" aria-label="推荐指数">${item.stars}</span>
            </div>
            <a href="${xhsUrl}" target="_blank" rel="noopener noreferrer" class="xhs-title-link">${item.title}</a>
            <p class="xhs-desc">${item.desc}</p>
            <div class="xhs-pitfall">${item.pitfall}</div>
            <div class="xhs-stats-bar" aria-label="帖子热度数据">
              <div class="xhs-stat ${isHot ? "is-active-sort" : ""}">
                <span class="xhs-stat-val">👁 ${fmtMetric(item.views)}</span>
                <span class="xhs-stat-lbl">浏览</span>
              </div>
              <div class="xhs-stat ${isHot ? "is-active-sort" : ""}">
                <span class="xhs-stat-val">❤ ${fmtMetric(item.likes)}</span>
                <span class="xhs-stat-lbl">点赞</span>
              </div>
              <div class="xhs-stat ${isCol ? "is-active-sort" : ""}">
                <span class="xhs-stat-val">★ ${fmtMetric(item.collects)}</span>
                <span class="xhs-stat-lbl">收藏</span>
              </div>
            </div>
            <div class="xhs-footer">
              <span class="xhs-price">${item.price}</span>
              <a href="${xhsUrl}" target="_blank" rel="noopener noreferrer" class="xhs-go-link">去小红书搜笔记 ↗</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // 更新状态计数与往下刷加载按钮
    const statusEl = document.getElementById("xhsCountStatus");
    const moreBtn = document.getElementById("xhsLoadMoreBtn");
    const moreText = document.getElementById("xhsLoadMoreText");
    const endNote = document.getElementById("xhsFeedEndNote");
    const remaining = total - shownCount;

    if (statusEl) {
      statusEl.textContent = `共 ${total} 篇推荐帖 · 当前已展示 ${shownCount} 篇`;
    }
    if (moreBtn && moreText && endNote) {
      if (remaining > 0) {
        moreBtn.hidden = false;
        endNote.hidden = true;
        moreText.textContent = `继续往下刷 · 加载更多小红书推荐帖（还有 ${remaining} 篇）`;
      } else {
        moreBtn.hidden = true;
        endNote.hidden = false;
      }
    }
  }

  function loadMoreAccessories() {
    if (state.accLoading) return;
    const total = getFilteredSortedAccessories().length;
    if (state.accVisibleCount >= total) return;

    state.accLoading = true;
    const moreText = document.getElementById("xhsLoadMoreText");
    if (moreText) moreText.textContent = "正在往下刷更多小红书推荐帖...";

    setTimeout(() => {
      state.accVisibleCount = Math.min(total, state.accVisibleCount + 4);
      state.accLoading = false;
      renderAccessories();
    }, 220);
  }

  function setupInfiniteAccessoryScroll() {
    const sentinel = document.getElementById("xhsLoadSentinel");
    if (!sentinel || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadMoreAccessories();
          }
        });
      },
      { rootMargin: "0px 0px 180px 0px" }
    );
    io.observe(sentinel);
  }

  // ------------------------------------------------------------------
  // 10. 绑定事件与初始化
  // ------------------------------------------------------------------
  function bindEvents() {
    // 分享本页
    document.getElementById("sharePageBtn")?.addEventListener("click", () => {
      copyText(window.location.href, "已复制本攻略网页链接，可直接发给车友浏览！");
    });

    // 选配互斥 / 取消空悬确认弹窗交互绑定
    document.getElementById("ccmConfirmBtn")?.addEventListener("click", () => {
      const cb = modalConfirmCallback;
      closeConfigConfirmModal(false);
      if (typeof cb === "function") cb();
    });
    document.getElementById("ccmCancelBtn")?.addEventListener("click", () => {
      closeConfigConfirmModal(true);
    });
    document.getElementById("configConfirmModal")?.addEventListener("click", (e) => {
      if (e.target && e.target.id === "configConfirmModal") {
        closeConfigConfirmModal(true);
      }
    });
    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("configConfirmModal");
      if (e.key === "Escape" && modal && !modal.hidden) {
        closeConfigConfirmModal(true);
      }
    });

    // 新旧款车型年代全局切换（顶部年代栏 + 计算器内切换胶囊 + 旧款提示条按钮）
    document.querySelectorAll("[data-model-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setModelYear(btn.dataset.modelYear);
      });
    });

    // 蝙蝠侠专题卡片一键带入 2027款计算器
    document.querySelectorAll("[data-pick-batman]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!is2027Mode()) setModelYear("2027", true);
        applyBatmanPackage(btn.dataset.pickBatman);
        document.getElementById("batmanPickerSection")?.scrollIntoView({ behavior: "smooth", block: "center" });
        const pkg = getCurrentBatmanPackage();
        showToast(`已将「${pkg?.shortName || "蝙蝠侠套装"}」带入 2027款选配器！`);
      });
    });

    // 2027款 103度麒麟电池包自定义参考价
    document.getElementById("customBatteryUpgradeInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.battery27UpgradePrice = val;
        const priceEl = document.querySelector('[data-battery-id="bat_103"] .wb-price');
        if (priceEl) priceEl.textContent = `预估 +${fmtCurrency(val)}`;
        recalculate();
      }
    });

    // 2027款 蝙蝠侠限量套装自定义参考价
    document.getElementById("customBatmanPriceInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0 && state.batman27Id !== "none") {
        state.batman27Prices[state.batman27Id] = val;
        // 同步卡片顶部价签显示而不丢失输入框焦点
        const cardPrice = document.querySelector(`[data-batman-id="${state.batman27Id}"] .boc-price`);
        if (cardPrice) cardPrice.textContent = `预估 +${fmtCurrency(val)}`;
        recalculate();
      }
    });

    // 外观车漆可展开按钮
    document.getElementById("paintToggleBtn")?.addEventListener("click", () => {
      state.paintDrawerOpen = !state.paintDrawerOpen;
      renderPaintPicker();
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

    // 移动端配置单车 / 双车 PK 切换
    document.querySelectorAll("[data-mspec-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mobileSpecMode = btn.dataset.mspecMode;
        document.querySelectorAll("[data-mspec-mode]").forEach((b) => {
          b.classList.toggle("active", b.dataset.mspecMode === state.mobileSpecMode);
        });
        renderMobileSpecs();
      });
    });

    document.getElementById("mspecSelectA")?.addEventListener("change", (e) => {
      state.mobileSpecCompareA = Number(e.target.value);
      renderMobileSpecs();
    });

    document.getElementById("mspecSelectB")?.addEventListener("change", (e) => {
      state.mobileSpecCompareB = Number(e.target.value);
      renderMobileSpecs();
    });

    // 裸车价与当前无门槛补贴（默认 -¥20,200）
    document.getElementById("customBasePrice")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.basePrice = val;
        recalculate();
      }
    });

    document.getElementById("noThresholdToggle")?.addEventListener("change", (e) => {
      state.noThresholdEnabled = e.target.checked;
      const inp = document.getElementById("noThresholdInput");
      if (inp) inp.disabled = !state.noThresholdEnabled;
      recalculate();
    });

    document.getElementById("noThresholdInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.noThresholdAmount = val;
        state.noThresholdManual = true;
        state.noThresholdEnabled = val > 0;
        const cb = document.getElementById("noThresholdToggle");
        if (cb) cb.checked = state.noThresholdEnabled;
        const toggleText = document.getElementById("noThresholdToggleText");
        if (toggleText) toggleText.textContent = `计入官方立减 ${fmtCurrency(val)}`;
        recalculate();
      }
    });

    document.getElementById("resetNoThresholdBtn")?.addEventListener("click", () => {
      state.noThresholdEnabled = true;
      state.noThresholdManual = false;
      const cb = document.getElementById("noThresholdToggle");
      const inp = document.getElementById("noThresholdInput");
      if (cb) cb.checked = true;
      if (inp) inp.disabled = false;
      syncNoThresholdUIForPlan(true);
      recalculate();
    });

    // 地方区补下拉（自动分档计算）
    document.getElementById("districtSubsidySelect")?.addEventListener("change", (e) => {
      applyDistrictSubsidy(e.target.value);
    });

    // 三选一政策补贴 Tab 切换（不适用 / 新购 / 置换 / 报废）
    document.querySelectorAll("#policySubsidyTabs .exc-tab").forEach((btn) => {
      btn.addEventListener("click", () => setPolicyType(btn.dataset.policy));
    });

    // ① 新购补贴地区切换（自动只读计算）
    document.getElementById("newBuyRegionSelect")?.addEventListener("change", (e) => {
      applyNewBuyRegion(e.target.value);
    });

    // ② 置换旧车残值输入
    document.getElementById("oldCarValueInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.oldCarValue = val;
        recalculate();
      }
    });

    document.querySelectorAll("[data-oldcar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = Number(btn.dataset.oldcar);
        state.oldCarValue = v;
        const inp = document.getElementById("oldCarValueInput");
        if (inp) inp.value = String(v);
        recalculate();
      });
    });

    // ③ 报废旧车回收残值输入
    document.getElementById("scrapSalvageInput")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        state.scrapSalvage = val;
        recalculate();
      }
    });

    document.querySelectorAll("[data-salvage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = Number(btn.dataset.salvage);
        state.scrapSalvage = v;
        const inp = document.getElementById("scrapSalvageInput");
        if (inp) inp.value = String(v);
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

    // 满 2 年提前结清切换开关
    document.getElementById("earlyPayoffCheckbox")?.addEventListener("change", (e) => {
      state.earlyPayoffAt2Y = e.target.checked;
      recalculate();
    });

    // 分期年份
    document.querySelectorAll("#loanYearsSelector .year-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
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

    // 省 → 市二级联动车险切换与手动修改
    document.getElementById("provinceSelect")?.addEventListener("change", (e) => {
      const provKey = e.target.value;
      if (provKey === "fallback") {
        applyCityInsurance({ provObj: null, cityObj: null, rawDetectedName: "", isFallback: true, fromManualSelect: true });
      } else {
        const prov = INSURANCE_REGIONS.find((p) => p.key === provKey);
        if (prov && prov.cities.length) {
          applyCityInsurance({ provObj: prov, cityObj: prov.cities[0], rawDetectedName: "", isFallback: false, fromManualSelect: true });
        }
      }
    });

    document.getElementById("citySelect")?.addEventListener("change", (e) => {
      const cityKey = e.target.value;
      const prov = INSURANCE_REGIONS.find((p) => p.key === state.provinceKey);
      if (cityKey === "fallback_hz" || !prov) {
        applyCityInsurance({ provObj: prov || null, cityObj: null, rawDetectedName: "", isFallback: true, fromManualSelect: true });
      } else {
        const city = prov.cities.find((c) => c.key === cityKey);
        if (city) {
          applyCityInsurance({ provObj: prov, cityObj: city, rawDetectedName: "", isFallback: false, fromManualSelect: true });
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
        const quoteVal = document.getElementById("cityQuoteVal");
        if (quoteVal) quoteVal.textContent = `手动输入保费 ${fmtCurrency(val)}`;
        const remark = document.getElementById("insuranceRemark");
        if (remark) {
          remark.classList.remove("is-fallback");
          remark.innerHTML = `已切换为您手动输入的首年保险费 <strong>${fmtCurrency(val)}</strong>（如需恢复对应地市参考价，可重新选择上方省/市）。`;
        }
        updateInsuranceSourceBar();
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

    // 配件物品类型筛选
    document.querySelectorAll("#accCategoryPills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#accCategoryPills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.accCategory = btn.dataset.accCat;
        state.accVisibleCount = 8;
        renderAccessories();
      });
    });

    // 配件排序切换（最热 / 最新 / 收藏多）
    document.querySelectorAll("#accSortPills .sort-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#accSortPills .sort-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.accSort = btn.dataset.sort;
        state.accVisibleCount = 8;
        renderAccessories();
      });
    });

    // 配件手动加载更多按钮
    document.getElementById("xhsLoadMoreBtn")?.addEventListener("click", () => {
      loadMoreAccessories();
    });

    // 滚动高亮当前导航项（同时联动 PC 顶栏与移动端底部 6 格导航栏）
    const sections = ["countdown", "modelYearBar", "prices", "specs", "calculator", "guides", "accessories"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
    const mtabAnchors = Array.from(document.querySelectorAll(".mobile-tabbar .mtab-item"));
    const sideTocAnchors = Array.from(document.querySelectorAll("#sideTocNav .stn-item[data-toc]"));

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navAnchors.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
              mtabAnchors.forEach((a) => {
                a.classList.toggle("active", a.dataset.mtab === id);
              });
              sideTocAnchors.forEach((a) => {
                a.classList.toggle("active", a.dataset.toc === id);
              });
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px" }
      );
      sections.forEach((sec) => obs.observe(sec));
    }

    // 左侧下方超窄快速导航栏：实时滚动进度条 + 移动端折叠展开交互
    const sideTocNav = document.getElementById("sideTocNav");
    const sideTocMobileBtn = document.getElementById("sideTocMobileBtn");
    const sideTocProgressBar = document.getElementById("sideTocProgressBar");

    const updateSideTocProgress = () => {
      if (!sideTocProgressBar) return;
      const doc = document.documentElement;
      const scrollMax = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollMax));
      sideTocProgressBar.style.height = `${Math.max(10, Math.round(ratio * 100))}%`;
    };
    updateSideTocProgress();
    window.addEventListener("scroll", updateSideTocProgress, { passive: true });
    window.addEventListener("resize", updateSideTocProgress, { passive: true });

    if (sideTocNav && sideTocMobileBtn) {
      const setTocOpen = (open) => {
        sideTocNav.classList.toggle("is-mobile-open", open);
        sideTocMobileBtn.setAttribute("aria-expanded", String(open));
      };
      sideTocMobileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setTocOpen(!sideTocNav.classList.contains("is-mobile-open"));
      });
      document.addEventListener("click", (e) => {
        if (sideTocNav.classList.contains("is-mobile-open") && !sideTocNav.contains(e.target)) {
          setTocOpen(false);
        }
      });
      sideTocNav.querySelectorAll(".stn-item").forEach((link) => {
        link.addEventListener("click", () => {
          setTocOpen(false);
        });
      });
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

    // 移动端实车画廊支持手指轻滑切图
    const frame = document.getElementById("heroGallery");
    if (frame) {
      let touchStartX = 0;
      frame.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      }, { passive: true });
      frame.addEventListener("touchend", (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(dx) > 40) {
          showSlide(dx < 0 ? current + 1 : current - 1);
        }
      }, { passive: true });
    }
  }

  function applyPageTheme(mode, opts = {}) {
    const { manual = false, silent = false } = opts;
    const normalized = mode === "batman" ? "batman" : "normal";
    state.themeMode = normalized;
    if (manual) {
      state.themeManuallyOverridden = true;
    }

    if (normalized === "batman") {
      document.documentElement.setAttribute("data-theme", "batman");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const dock = document.getElementById("themeSwitcherDock");
    if (dock) {
      dock.querySelectorAll("[data-theme-pick]").forEach((btn) => {
        const isOn = btn.dataset.themePick === normalized;
        btn.classList.toggle("active", isOn);
        btn.setAttribute("aria-pressed", String(isOn));
      });
    }

    if (!silent) {
      showToast(
        normalized === "batman"
          ? "已手动切换为「DC 蝙蝠侠黑黄主题」（本次切换新旧款将保持当前风格）"
          : "已手动切回「普通默认风格」（本次切换新旧款将保持当前风格）"
      );
    }
  }

  function initThemeSwitcher() {
    const dock = document.getElementById("themeSwitcherDock");
    if (!dock) return;
    const trigger = document.getElementById("themeFabTrigger");
    const buttons = Array.from(dock.querySelectorAll("[data-theme-pick]"));

    const setOpen = (open) => {
      dock.classList.toggle("is-open", open);
      if (trigger) trigger.setAttribute("aria-expanded", String(open));
    };

    // URL 显式指定 ?theme=normal 或 ?theme=batman 时视为手动锁定；否则默认随 2027新款启蝙蝠侠壁纸
    let qsTheme = null;
    try {
      qsTheme = new URLSearchParams(window.location.search).get("theme");
    } catch (e) {}
    if (qsTheme === "normal" || qsTheme === "batman") {
      applyPageTheme(qsTheme, { manual: true, silent: true });
    } else {
      applyPageTheme(state.modelYear === "2027" ? "batman" : "normal", { manual: false, silent: true });
    }

    // 移动端/点击小按钮可展开或折叠（PC 端支持 CSS :hover 鼠标悬浮自动展开）
    trigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dock.classList.contains("is-open");
      setOpen(willOpen);
      if (!willOpen) trigger.blur();
    });

    document.addEventListener("click", (e) => {
      if (dock.classList.contains("is-open") && !dock.contains(e.target)) {
        setOpen(false);
      }
    });

    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const next = btn.dataset.themePick;
        const alreadyManualSame = state.themeManuallyOverridden && state.themeMode === next;
        applyPageTheme(next, { manual: true, silent: alreadyManualSame });
        setOpen(false);
        btn.blur();
      });
    });
  }

  function init() {
    initThemeSwitcher();
    initHeroGallery();
    startCountdowns();
    render2027IntelligenceHub();
    populateSubsidySelects();
    populateProvinceSelect();
    renderFinancePlans();
    applyFinancePlan("loan5_free2");
    setPolicyType("none");
    setModelYear("2027", true);
    renderAccessories();
    setupInfiniteAccessoryScroll();
    bindEvents();
    detectVisitorCity();
    loadLiveData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
