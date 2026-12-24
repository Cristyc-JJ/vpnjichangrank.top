export interface BrandPlan {
  name: string;
  traffic: string;
  trafficGb?: number;
  billingCycle: string;
  priceCny: number | null;
  priceNote: string;
  perGbCny?: string;
  verifiedSource: 'official-api' | 'public-ref';
}

export interface BrandProfile {
  rank: number;
  slug: string;
  name: string;
  enName: string;
  isFeatured: boolean;
  featuredLabel?: string;
  serviceType: string;
  logo: string;
  logoSource: string;
  summary: string;
  positioning: string;
  officialPortal: string;
  affiliateUrl: string;
  affiliateUrls?: string[];
  domain: string;
  couponCode: string;
  startingMonthlyPrice: number | null;
  startingPriceNote: string;
  plans: BrandPlan[];
  trafficResetRule: string;
  trafficMultiplier: string;
  speedLimit: string;
  deviceLimit: string;
  routeType: string;
  regions: string;
  protocols: string;
  clients: string[];
  aiSupport: string;
  streamingSupport: string;
  refundPolicy: string;
  supportPolicy: string;
  pros: string[];
  cons: string[];
  sources: string[];
  lastVerified: string;
  verificationStatus: '官方接口直连核验' | '官方门户+完整资料核验';
  transparencyGrade: 'A' | 'B';
  reviewUrl: string;
  detailUrl: string;
}

export const BRANDS: BrandProfile[] = [
  {
    rank: 1,
    slug: 'edgenova',
    name: '边缘节点',
    enName: 'EdgeNova',
    isFeatured: true,
    featuredLabel: '全站唯一主推',
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/edgenova.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '边缘节点（EdgeNova）定位高端全线 IPLC 专线代理订阅服务，全站唯一主推展示位。提供 200+ 全球节点、全节点统一 1x 流量倍率且不限同时在线设备数，官方后台公开 10 档套餐（含 ¥15/50GB 体验月付、¥23.5/120GB 标准月付、¥89 限时年付以及 ¥168/200GB 与 ¥299/450GB 永久不限时流量包），兼顾晚高峰稳定性、4K 流媒体与 ChatGPT 等 AI 服务访问，结账可使用 8 折优惠码 xk808。',
    positioning: '全站唯一主推｜全线 IPLC 专线 · 1x 倍率 · 不限设备数',
    officialPortal: 'https://7m1rdjbx.lonka.click',
    affiliateUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    affiliateUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    domain: '7m1rdjbx.lonka.click（线路检测入口：vip01 / vip02 / vip03.edgenovaaff.cc）',
    couponCode: 'xk808（8 折优惠码）',
    startingMonthlyPrice: 15,
    startingPriceNote: '体验月付 ¥15/50GB 起；标准主力月付 ¥23.5/120GB（8 折码 xk808）',
    plans: [
      { name: '限时体验月付小包', traffic: '50 GB / 月', trafficGb: 50, billingCycle: '月付', priceCny: 15, priceNote: '¥15/月', perGbCny: '¥0.30/GB', verifiedSource: 'official-api' },
      { name: '极界·标准套餐', traffic: '120 GB / 月', trafficGb: 120, billingCycle: '月付/季付/半年/年付', priceCny: 23.5, priceNote: '¥23.5/月（季¥62 / 半年¥118 / 年¥225）', perGbCny: '¥0.20/GB', verifiedSource: 'official-api' },
      { name: '极界·专享套餐', traffic: '200 GB / 月', trafficGb: 200, billingCycle: '月付/季付/半年/年付', priceCny: 35, priceNote: '¥35/月（季¥99.75 / 半年¥189 / 年¥357）', perGbCny: '¥0.18/GB', verifiedSource: 'official-api' },
      { name: '极界·进阶套餐', traffic: '250 GB / 月', trafficGb: 250, billingCycle: '月付/季付/半年/年付', priceCny: 50, priceNote: '¥50/月（季¥145 / 半年¥270 / 年¥510）', perGbCny: '¥0.20/GB', verifiedSource: 'official-api' },
      { name: '极界·高级套餐', traffic: '499 GB / 月', trafficGb: 499, billingCycle: '月付/季付/半年/年付', priceCny: 100, priceNote: '¥100/月（季¥290 / 半年¥540 / 年¥1020）', perGbCny: '¥0.20/GB', verifiedSource: 'official-api' },
      { name: '极界·极限套餐', traffic: '1000 GB / 月', trafficGb: 1000, billingCycle: '月付/季付/半年/年付', priceCny: 200, priceNote: '¥200/月（季¥580 / 半年¥1080 / 年¥2040）', perGbCny: '¥0.20/GB', verifiedSource: 'official-api' },
      { name: '限时年付', traffic: '45 GB / 月', trafficGb: 45, billingCycle: '年付', priceCny: 89, priceNote: '¥89/年', perGbCny: '¥0.16/GB', verifiedSource: 'official-api' },
      { name: '永久不限时200G', traffic: '200 GB（不限时）', trafficGb: 200, billingCycle: '一次性', priceCny: 168, priceNote: '¥168 一次性', perGbCny: '¥0.84/GB', verifiedSource: 'official-api' },
      { name: '永久不限时450G', traffic: '450 GB（不限时）', trafficGb: 450, billingCycle: '一次性', priceCny: 299, priceNote: '¥299 一次性', perGbCny: '¥0.66/GB', verifiedSource: 'official-api' },
      { name: '企业级加宽定制', traffic: '500 GB / 月', trafficGb: 500, billingCycle: '年付', priceCny: 680, priceNote: '¥680/年', perGbCny: '¥0.11/GB', verifiedSource: 'official-api' },
    ],
    trafficResetRule: '周期套餐按购买周期每月重置；永久不限时 200G / 450G 流量包不按月清零',
    trafficMultiplier: '1x（全节点统一 1x 倍率，晚高峰不设高倍率扣流）',
    speedLimit: '不限速（官方套餐接口 speed_limit: null）',
    deviceLimit: '不限同时在线设备数（官方套餐接口 device_limit: null）',
    routeType: '全线 IPLC 专线',
    regions: '200+ 全球节点（含香港、日本、新加坡、美国等主流地区）',
    protocols: 'V2Ray / Trojan / Shadowsocks',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持 ChatGPT 等主流 AI 工具访问（建议优先选用美/日/新低风控节点）',
    streamingSupport: '支持 Netflix / Disney+ 等常见 4K 流媒体解锁',
    refundPolicy: '无免费试用，建议新用户先选 ¥15 体验月付或 ¥23.5 标准月付测试后再升级',
    supportPolicy: '官方控制面板内置工单客服支持',
    pros: [
      '全线 IPLC 专线且统一 1x 流量倍率，标称即真实可用流量，不限同时在线设备数。',
      '同时覆盖 ¥15 体验月付、¥89 限时年付以及 ¥168/200GB 不限时流量包，叠加 8 折码 xk808 性价比突出。',
    ],
    cons: [
      '无免费试用，首次使用需至少购买 ¥15 体验月付验证本地宽带环境。',
      '属于代理订阅架构而非原生全局 VPN 客户端，需配合 Clash / Shadowrocket / v2rayN 使用。',
    ],
    sources: [
      '官方控制面板接口直连核验 (https://7m1rdjbx.lonka.click/api/v1/guest/plan/fetch)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方接口直连核验',
    transparencyGrade: 'A',
    reviewUrl: '/reviews/edgenova-review',
    detailUrl: '/brands/edgenova/',
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    enName: 'JiLianYun',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/jilianyun.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '极连云（JiLianYun）采用全 IPLC 专线（最高 2.5Gbps）配合多站 BGP 中转架构，提供 150+ 全球主流地区节点、1x 倍率且不限同时使用客户端数量。套餐梯度极其完整，从 100GB/月（¥18）到 1TB/月（¥122）及 600GB 不限时大包（¥399）一应俱全，支持专享优惠码 JLY888。',
    positioning: '全 IPLC 专线 + 多站 BGP 中转 · 100GB–1TB 全梯度 · 1x 倍率',
    officialPortal: 'https://ghsu3jd.jilianat.my',
    affiliateUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    domain: 'ghsu3jd.jilianat.my（线路检测入口：vipmjj01.jlyvipaff.com）',
    couponCode: 'JLY888（长周期支持 1 年 8 折 / 2 年 7 折 / 3 年 6 折）',
    startingMonthlyPrice: 18,
    startingPriceNote: '¥18/月起（100GB/月，1x 倍率，优惠码 JLY888）',
    plans: [
      { name: '极连云·基础套餐', traffic: '100 GB / 月', trafficGb: 100, billingCycle: '月付/年付', priceCny: 18, priceNote: '¥18/月（年付 ¥172.8）', perGbCny: '¥0.18/GB', verifiedSource: 'public-ref' },
      { name: '极连云·进阶套餐', traffic: '200 GB / 月', trafficGb: 200, billingCycle: '月付/年付', priceCny: 32, priceNote: '¥32/月（年付 ¥307.2）', perGbCny: '¥0.16/GB', verifiedSource: 'public-ref' },
      { name: '极连云·旗舰套餐', traffic: '500 GB / 月', trafficGb: 500, billingCycle: '月付/年付', priceCny: 61, priceNote: '¥61/月（年付 ¥585.6）', perGbCny: '¥0.12/GB', verifiedSource: 'public-ref' },
      { name: '极连云·尊享套餐', traffic: '1000 GB / 月', trafficGb: 1000, billingCycle: '月付/年付', priceCny: 122, priceNote: '¥122/月（年付 ¥1171.2）', perGbCny: '¥0.12/GB', verifiedSource: 'public-ref' },
      { name: '限时年付套餐体验', traffic: '60 GB / 月', trafficGb: 60, billingCycle: '年付', priceCny: 96, priceNote: '¥96/年', perGbCny: '¥0.13/GB', verifiedSource: 'public-ref' },
      { name: '极连云·不限时套餐', traffic: '600 GB（不限时）', trafficGb: 600, billingCycle: '一次性', priceCny: 399, priceNote: '¥399 一次性', perGbCny: '¥0.67/GB', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '周期套餐按月重置；600GB 不限时套餐不按月清零',
    trafficMultiplier: '1x（全节点 1x 倍率，晚高峰不限速）',
    speedLimit: '晚高峰不限速（官方标称最高 2.5Gbps 专线冗余）',
    deviceLimit: '不限同时使用客户端数量',
    routeType: '全 IPLC 专线 + 多站 BGP 中转',
    regions: '150+ 全球主流地区节点',
    protocols: 'V2Ray / Trojan / Shadowsocks',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    aiSupport: '原生 IP 流媒体与 ChatGPT / TikTok 支持较完善',
    streamingSupport: '支持 4K 流媒体与跨境日常使用',
    refundPolicy: '无免费试用，建议福建、新疆等特殊网络区域用户先选 ¥18 基础月付验证连通性',
    supportPolicy: '官方面板工单支持',
    pros: [
      '套餐档位清晰且跨度大（100GB 到 1TB 月付 + 600GB 不限时），起步月付仅 ¥18。',
      '全 IPLC 专线 + 多站 BGP 入口且 1x 流量倍率，不限设备数，大流量折合 ¥0.12/GB。',
    ],
    cons: [
      '无免费试用，建议先以最低月付验证本地连通性后再考虑长周期折扣。',
    ],
    sources: [
      '官方门户配置直连核验 (https://ghsu3jd.jilianat.my/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/jilianyun-review',
    detailUrl: '/brands/jilianyun/',
  },
  {
    rank: 3,
    slug: 'guangnianti',
    name: '光年梯',
    enName: 'Lightyear',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/guangnianti.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '光年梯（Lightyear）主打全程 IPLC 物理专线（最高 2.5Gbps）并提供 ¥680/月独享私人专线选项。协议栈现代化，全面支持 VLESS、Trojan 与 Hysteria2，120+ 节点统一 1x 倍率且不限设备数，起步月付 ¥18（110GB/月），支持 8 折码 GNT80。',
    positioning: '全程 IPLC 物理专线 · VLESS/Hysteria2 现代协议 · 可选独享专线',
    officialPortal: 'https://axcsd.guangntttzz.sbs',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    domain: 'axcsd.guangntttzz.sbs（线路检测入口：gnt001.gntvipaff.cc）',
    couponCode: 'GNT80（8 折优惠码，可叠加 1 年 8 折 / 2 年 7 折 / 3 年 6 折）',
    startingMonthlyPrice: 18,
    startingPriceNote: '¥18/月起（110GB/月，8 折码 GNT80）；限时年付 ¥89',
    plans: [
      { name: '光年梯 入门版', traffic: '110 GB / 月', trafficGb: 110, billingCycle: '月付/年付', priceCny: 18, priceNote: '¥18/月（年付 ¥172.8）', perGbCny: '¥0.16/GB', verifiedSource: 'public-ref' },
      { name: '光年梯 晋级版', traffic: '220 GB / 月', trafficGb: 220, billingCycle: '月付/年付', priceCny: 34, priceNote: '¥34/月（年付 ¥326.4）', perGbCny: '¥0.15/GB', verifiedSource: 'public-ref' },
      { name: '光年梯 专业版', traffic: '450 GB / 月', trafficGb: 450, billingCycle: '月付/年付', priceCny: 68, priceNote: '¥68/月（年付 ¥652.8）', perGbCny: '¥0.15/GB', verifiedSource: 'public-ref' },
      { name: '光年梯 至尊版', traffic: '900 GB / 月', trafficGb: 900, billingCycle: '月付/年付', priceCny: 130, priceNote: '¥130/月（年付 ¥1248）', perGbCny: '¥0.14/GB', verifiedSource: 'public-ref' },
      { name: '年付限时套餐', traffic: '50 GB / 月', trafficGb: 50, billingCycle: '年付', priceCny: 89, priceNote: '¥89/年（每 30 天重置）', perGbCny: '¥0.15/GB', verifiedSource: 'public-ref' },
      { name: '独享私人专线节点', traffic: '500 GB / 月', trafficGb: 500, billingCycle: '月付', priceCny: 680, priceNote: '¥680/月', perGbCny: '¥1.36/GB', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '每 30 天按购买日重置流量',
    trafficMultiplier: '1x（全节点 1x 倍率，晚高峰不限速）',
    speedLimit: '晚高峰不限速（官方标称最高 2.5Gbps）',
    deviceLimit: '不限同时在线客户端数量',
    routeType: '全程 IPLC 物理专线 + 可选独享专线',
    regions: '120+ 全球主流地区节点',
    protocols: 'VLESS / Trojan / Hysteria2',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    aiSupport: '现代协议支持稳定，适合 AI 工具与跨境办公',
    streamingSupport: '支持 4K 流媒体，独享专线适合高稳定商业场景',
    refundPolicy: '明确不退款且无免费试用，务必先购 ¥18 入门版月付测试',
    supportPolicy: '官方面板工单支持',
    pros: [
      '原生支持 VLESS、Trojan 与 Hysteria2 现代协议，全面兼容 Mihomo 与 sing-box。',
      '入门版 ¥18 即享 110GB/月 1x 物理专线，且提供罕见的独享私人专线升级路径。',
    ],
    cons: [
      '明确不退款策略，新用户首次下单需严控沉没成本，切勿直接年付。',
    ],
    sources: [
      '官方门户配置直连核验 (https://axcsd.guangntttzz.sbs/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/guangnianti-review',
    detailUrl: '/brands/guangnianti/',
  },
  {
    rank: 4,
    slug: 'kuaili',
    name: '快狸',
    enName: 'KuaiLi',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/kuaili.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '快狸（KuaiLi）采用 BGP 三网优化中转搭配专线备份，提供 140+ 节点且不限同时在线设备数。主打新手友好与低门槛月付试错：官方接口公开 8 档产品，包含 ¥15/66GB 月狸小套餐、¥22/150GB 小狸基础版、¥35/300GB 灵狸标准版，以及 100GB/300GB 永久不限时套餐和美国家宽定制档位，支持优惠码 kl888。',
    positioning: 'BGP 三网优化中转 + 专线备份 · ¥15 低门槛月付新手友好',
    officialPortal: 'https://iasfa.kuailitztz2.sbs',
    affiliateUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    domain: 'iasfa.kuailitztz2.sbs（线路检测入口：yj2081.kuailiaff.com）',
    couponCode: 'kl888（结算页核对优惠）',
    startingMonthlyPrice: 15,
    startingPriceNote: '月狸月付小套餐 ¥15/66GB；小狸基础版 ¥22/150GB（优惠码 kl888）',
    plans: [
      { name: '月狸月付小套餐', traffic: '66 GB / 月', trafficGb: 66, billingCycle: '月付', priceCny: 15, priceNote: '¥15/月', perGbCny: '¥0.23/GB', verifiedSource: 'official-api' },
      { name: '小狸基础版', traffic: '150 GB / 月', trafficGb: 150, billingCycle: '月付/季付/半年/年付', priceCny: 22, priceNote: '¥22/月（季¥62 / 半年¥125 / 年¥255）', perGbCny: '¥0.15/GB', verifiedSource: 'official-api' },
      { name: '灵狸标准版', traffic: '300 GB / 月', trafficGb: 300, billingCycle: '月付/季付/半年/年付', priceCny: 35, priceNote: '¥35/月（季¥103 / 半年¥208 / 年¥415）', perGbCny: '¥0.12/GB', verifiedSource: 'official-api' },
      { name: '天狸顶配版', traffic: '1000 GB / 月', trafficGb: 1000, billingCycle: '月付/季付/半年/年付', priceCny: 130, priceNote: '¥130/月（季¥370 / 半年¥699 / 年¥1249）', perGbCny: '¥0.13/GB', verifiedSource: 'official-api' },
      { name: '森狸年付小套餐', traffic: '66 GB / 月', trafficGb: 66, billingCycle: '年付', priceCny: 99, priceNote: '¥99/年', perGbCny: '¥0.13/GB', verifiedSource: 'official-api' },
      { name: '狸王-永久不限时套餐（100G）', traffic: '100 GB（不限时）', trafficGb: 100, billingCycle: '一次性', priceCny: 99, priceNote: '¥99 一次性', perGbCny: '¥0.99/GB', verifiedSource: 'official-api' },
      { name: '狸王-永久不限时套餐（300G）', traffic: '300 GB（不限时）', trafficGb: 300, billingCycle: '一次性', priceCny: 296, priceNote: '¥296 一次性', perGbCny: '¥0.99/GB', verifiedSource: 'official-api' },
      { name: '快狸-美国家宽定制', traffic: '500 GB', trafficGb: 500, billingCycle: '一次性/定制', priceCny: 700, priceNote: '¥700', perGbCny: '¥1.40/GB', verifiedSource: 'official-api' },
    ],
    trafficResetRule: '周期套餐按月重置；狸王不限时套餐按总量扣减不按月清零',
    trafficMultiplier: '以官网节点实时标注为准（常规 1x）',
    speedLimit: '不限速（官方套餐接口 speed_limit: null）',
    deviceLimit: '不限同时在线设备数（官方套餐接口 device_limit: null）',
    routeType: 'BGP 三网优化中转 + 专线备份',
    regions: '140+ 节点（含美国、日本、新加坡等主流地区，另设美国家宽定制）',
    protocols: 'V2Ray / Shadowsocks',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '日常 AI 查询可用，美国家宽定制档位适合对住宅 IP 洁净度要求较高的业务',
    streamingSupport: '支持常见海外流媒体与日常高清观影',
    refundPolicy: '无免费试用，提供 ¥15 月狸小套餐低门槛试错',
    supportPolicy: '官方面板工单支持',
    pros: [
      '单位流量价格极具竞争优势：灵狸标准版 300GB 仅 ¥35/月（约 ¥0.12/GB）。',
      '同时提供 100GB/300GB 永久不限时包与美国家宽定制选项，不限设备数且一键订阅新手友好。',
    ],
    cons: [
      '中转与专线混合架构在极端晚高峰的表现建议先用 ¥15 月付小套餐实测验证。',
    ],
    sources: [
      '官方控制面板接口直连核验 (https://iasfa.kuailitztz2.sbs/api/v1/guest/plan/fetch)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方接口直连核验',
    transparencyGrade: 'A',
    reviewUrl: '/reviews/kuaili-review',
    detailUrl: '/brands/kuaili/',
  },
  {
    rank: 5,
    slug: 'sujie',
    name: '速界',
    enName: 'SpeedWorld',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/sujie.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '速界（SpeedWorld）主打 IEPL 企业级专线与低丢包跨服游戏/影音优化，拥有 160+ 亚太与欧美节点，支持 Windows、macOS、移动端及 PS/Xbox 主机加速且不限设备数。官方访客接口公开了 6 档完整套餐，含 ¥15/50GB 单月试用与 ¥90/70GB 限时年付，可使用优惠码 sujie888。',
    positioning: 'IEPL 企业级专线 · 跨服游戏与主机优化 · 四周期定价全公开',
    officialPortal: 'https://binfk.szjtfp.xyz',
    affiliateUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    domain: 'binfk.szjtfp.xyz（线路检测入口：wudaogang.speedworldaff.com）',
    couponCode: 'sujie888（结算页核对折扣）',
    startingMonthlyPrice: 15,
    startingPriceNote: '单月试用 ¥15/50GB；极速版 ¥25/130GB 月付（优惠码 sujie888）',
    plans: [
      { name: '单月试用15元', traffic: '50 GB / 月', trafficGb: 50, billingCycle: '月付', priceCny: 15, priceNote: '¥15/月', perGbCny: '¥0.30/GB', verifiedSource: 'official-api' },
      { name: '极速版', traffic: '130 GB / 月', trafficGb: 130, billingCycle: '月付/季付/半年/年付', priceCny: 25, priceNote: '¥25/月（季¥70 / 半年¥130 / 年¥230）', perGbCny: '¥0.19/GB', verifiedSource: 'official-api' },
      { name: '超速版', traffic: '260 GB / 月', trafficGb: 260, billingCycle: '月付/季付/半年/年付', priceCny: 50, priceNote: '¥50/月（季¥142.5 / 半年¥270 / 年¥560）', perGbCny: '¥0.19/GB', verifiedSource: 'official-api' },
      { name: '光速版', traffic: '550 GB / 月', trafficGb: 550, billingCycle: '月付/季付/半年/年付', priceCny: 99, priceNote: '¥99/月（季¥285 / 半年¥540 / 年¥1080）', perGbCny: '¥0.18/GB', verifiedSource: 'official-api' },
      { name: '跃迁版', traffic: '1000 GB / 月', trafficGb: 1000, billingCycle: '月付/季付/半年/年付', priceCny: 200, priceNote: '¥200/月（季¥570 / 半年¥1080 / 年¥2040）', perGbCny: '¥0.20/GB', verifiedSource: 'official-api' },
      { name: '限时年付', traffic: '70 GB / 月', trafficGb: 70, billingCycle: '年付', priceCny: 90, priceNote: '¥90/年', perGbCny: '¥0.11/GB', verifiedSource: 'official-api' },
    ],
    trafficResetRule: '按月或订阅周期重置（具体重置日以面板账单周期为准）',
    trafficMultiplier: '常规 1x 为主，部分节点以官网实时标注为准',
    speedLimit: '不限速（官方套餐接口 speed_limit: null）',
    deviceLimit: '不限同时在线设备数（含 Windows/macOS/移动端及 PS/Xbox 主机）',
    routeType: 'IEPL 企业级专线',
    regions: '160+ 主流亚太与欧美节点（香港、日本、新加坡、美国等）',
    protocols: 'V2Ray / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持主流 AI 服务与跨境开发访问',
    streamingSupport: '针对 4K/8K 流媒体高吞吐与低丢包游戏场景优化',
    refundPolicy: '无免费试用，建议先选 ¥15 单月试用档验证本地丢包率',
    supportPolicy: '官方面板工单支持',
    pros: [
      '官方访客接口直接可查 6 档套餐，¥15 单月试用降低了首次验证成本。',
      'IEPL 企业级专线针对游戏低丢包与主机加速优化，不限设备数。',
    ],
    cons: [
      '无不限时一次性流量包，轻度备用用户需按周期续费。',
    ],
    sources: [
      '官方控制面板接口直连核验 (https://binfk.szjtfp.xyz/api/v1/guest/plan/fetch)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方接口直连核验',
    transparencyGrade: 'A',
    reviewUrl: '/reviews/sujie-review',
    detailUrl: '/brands/sujie/',
  },
  {
    rank: 6,
    slug: 'kexinyun',
    name: '可信云',
    enName: 'Kosing Cloud',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/kexinyun.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '可信云（Kosing Cloud）定位隐私优先的 IEPL 专线服务，支持 VLESS 与 Trojan 现代加密协议，提供 110+ 节点。官方访客接口公开了 6 档套餐，包含 ¥50/50GB 轻量不限时、¥96/60GB 年费小礼包以及 150GB–1200GB 四周期常规档位，可使用 8 折优惠码 kxy80。',
    positioning: '隐私优先 IEPL 专线 · VLESS/Trojan 协议 · 线性透明定价',
    officialPortal: 'https://sygzfd.kexintztz2.xyz',
    affiliateUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    domain: 'sygzfd.kexintztz2.xyz（线路检测入口：shadow_vps.kosingaff.com）',
    couponCode: 'kxy80（8 折优惠码）',
    startingMonthlyPrice: 25,
    startingPriceNote: '基础版 ¥25/150GB 月付；另有 ¥50/50GB 轻量不限时（8 折码 kxy80）',
    plans: [
      { name: '基础版（Basic）', traffic: '150 GB / 月', trafficGb: 150, billingCycle: '月付/季付/半年/年付', priceCny: 25, priceNote: '¥25/月（季¥71.25 / 半年¥135 / 年¥255）', perGbCny: '¥0.17/GB', verifiedSource: 'official-api' },
      { name: '标准版（Standard）', traffic: '300 GB / 月', trafficGb: 300, billingCycle: '月付/季付/半年/年付', priceCny: 50, priceNote: '¥50/月（季¥142.5 / 半年¥270 / 年¥510）', perGbCny: '¥0.17/GB', verifiedSource: 'official-api' },
      { name: '专业版（Pro）', traffic: '600 GB / 月', trafficGb: 600, billingCycle: '月付/季付/半年/年付', priceCny: 100, priceNote: '¥100/月（季¥285 / 半年¥540 / 年¥1020）', perGbCny: '¥0.17/GB', verifiedSource: 'official-api' },
      { name: '旗舰版（Ultimate）', traffic: '1200 GB / 月', trafficGb: 1200, billingCycle: '月付/季付/半年/年付', priceCny: 200, priceNote: '¥200/月（季¥570 / 半年¥1080 / 年¥2040）', perGbCny: '¥0.17/GB', verifiedSource: 'official-api' },
      { name: '可信云年费小礼包', traffic: '60 GB / 月', trafficGb: 60, billingCycle: '年付', priceCny: 96, priceNote: '¥96/年', perGbCny: '¥0.13/GB', verifiedSource: 'official-api' },
      { name: '可信云轻量不限时', traffic: '50 GB（不限时）', trafficGb: 50, billingCycle: '一次性', priceCny: 50, priceNote: '¥50 一次性', perGbCny: '¥1.00/GB', verifiedSource: 'official-api' },
    ],
    trafficResetRule: '周期套餐按月重置；轻量不限时按总流量扣减',
    trafficMultiplier: '以官网节点实时标注为准（常规 1x）',
    speedLimit: '不限速（官方套餐接口 speed_limit: null）',
    deviceLimit: '全平台支持（官方套餐接口 device_limit: null）',
    routeType: 'IEPL 专线',
    regions: '110+ 节点（含美国、日本、新加坡等主流地区）',
    protocols: 'VLESS / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiSupport: '适合日常办公与 AI 工具访问',
    streamingSupport: '支持主流海外流媒体访问',
    refundPolicy: '无免费试用，建议先选 ¥25 基础版月付或 ¥50 轻量不限时测试',
    supportPolicy: '官方面板工单支持',
    pros: [
      '全部 6 档套餐均可通过访客接口核验，叠加 8 折码 kxy80 门槛亲民。',
      '采用 VLESS / Trojan 现代协议并支持匿名支付，提供 ¥50 轻量不限时入门包。',
    ],
    cons: [
      '常规月付从 ¥25/150GB 起步，无日志声明未附带独立第三方审计报告。',
    ],
    sources: [
      '官方控制面板接口直连核验 (https://sygzfd.kexintztz2.xyz/api/v1/guest/plan/fetch)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方接口直连核验',
    transparencyGrade: 'A',
    reviewUrl: '/reviews/kexinyun-review',
    detailUrl: '/brands/kexinyun/',
  },
  {
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    enName: 'YunJieXian',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/yunjiexian.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '云界线（YunJieXian）提供 IEPL 基础专线与 120+ 节点，采用 Shadowsocks / Trojan 协议。月付原价 ¥22 起，使用 7 折优惠码 yjx888 后约 ¥15.40/月起，定位于轻量日常浏览或第二条备用专线。',
    positioning: 'IEPL 基础专线 · 7 折码 ¥15.40/月起 · 轻量日常与备用线',
    officialPortal: 'https://rasedgw.yunjie162.lol',
    affiliateUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    domain: 'rasedgw.yunjie162.lol（线路检测入口：youxia01.yunjiexianaff.com）',
    couponCode: 'yjx888（7 折优惠码，折后约 ¥15.40/月起）',
    startingMonthlyPrice: 22,
    startingPriceNote: '月付原价 ¥22 起（7 折码 yjx888 折后 ¥15.40/月起）',
    plans: [
      { name: 'IEPL 基础方案', traffic: '以官网实时档位为准', billingCycle: '月付', priceCny: 22, priceNote: '原价 ¥22/月起（7 折码 yjx888 折后 ¥15.40/月起）', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '按周期重置（具体重置日以面板账单为准）',
    trafficMultiplier: '以官网节点实时标注为准',
    speedLimit: '以官网实时条款为准',
    deviceLimit: '全平台支持（并发设备数以官网实时条款为准）',
    routeType: 'IEPL 基础专线',
    regions: '120+ 节点（含美国、日本、新加坡等主流地区）',
    protocols: 'Shadowsocks / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '常规亚太与欧美节点可用于日常网页与基础 AI 访问',
    streamingSupport: '面向轻量日常与备用线路场景',
    refundPolicy: '无免费试用，建议先使用 7 折码 yjx888 月付试错',
    supportPolicy: '官方面板工单支持',
    pros: [
      '7 折优惠码 yjx888 折扣力度大，折后 ¥15.40 即可接入 IEPL 基础专线。',
      'Shadowsocks / Trojan 协议兼容性广，适合轻量日常与备用订阅。',
    ],
    cons: [
      '未登录状态不开放多档位流量明细，需注册登录后在商店页核对真实配额。',
    ],
    sources: [
      '官方门户配置直连核验 (https://rasedgw.yunjie162.lol/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/yunjiexian-review',
    detailUrl: '/brands/yunjiexian/',
  },
  {
    rank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    enName: 'DaLaoYun',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/dalaoyun.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 节点融合架构，拥有 180+ 全球主流节点，支持家庭与多终端同时在线共享。月付原价 ¥23 起，配合 7 折码 dly88 折后约 ¥16.10/月起。',
    positioning: '多线 IEPL + 多地 BGP · 180+ 节点 · 7 折码 ¥16.10/月起',
    officialPortal: 'https://5eun271j.dlydalao.sbs',
    affiliateUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    domain: '5eun271j.dlydalao.sbs（线路检测入口：liu01.dalaoyunaff.com）',
    couponCode: 'dly88（7 折优惠码，折后 ¥16.10/月起）',
    startingMonthlyPrice: 23,
    startingPriceNote: '月付原价 ¥23 起（7 折码 dly88 折后 ¥16.10/月起）',
    plans: [
      { name: '多线 IEPL 起步档', traffic: '以官网实时档位为准', billingCycle: '月付', priceCny: 23, priceNote: '原价 ¥23/月起（7 折码 dly88 折后 ¥16.10/月起）', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '按周期重置（具体以面板订单为准）',
    trafficMultiplier: '以官网节点实时标注为准',
    speedLimit: '以官网实时条款为准',
    deviceLimit: '支持多终端同时在线使用（家庭多端共享）',
    routeType: '多线 IEPL 专线 + 多地 BGP',
    regions: '180+ 全球主流节点',
    protocols: 'Shadowsocks / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持主流 AI 服务与多端办公场景',
    streamingSupport: '兼顾多终端并发与 4K 流媒体负载',
    refundPolicy: '无免费试用，建议先以 7 折起步月付验证本地晚高峰',
    supportPolicy: '官方面板工单支持',
    pros: [
      '180+ 全球节点覆盖面较广，支持多终端家庭共享使用。',
      '多线 IEPL + 多地 BGP 架构，使用 7 折码 dly88 后仅 ¥16.10/月起。',
    ],
    cons: [
      '未登录前无法读取精确流量配额与高阶套餐梯度，需注册后查看商店页。',
    ],
    sources: [
      '官方门户配置直连核验 (https://5eun271j.dlydalao.sbs/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/dalaoyun-review',
    detailUrl: '/brands/dalaoyun/',
  },
  {
    rank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    enName: 'HuanQiuTi',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/huanqiuti.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '环球梯（HuanQiuTi）采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，定位上手简单、适合首次尝试与轻办公场景。月付原价 ¥22 起，使用 7 折码 HQ66 后约 ¥15.40/月起。',
    positioning: 'BGP 中转 + IEPL 专线 · 7 折码 ¥15.40/月起 · 轻办公入门',
    officialPortal: 'https://asdfla92.huanqiutt.xyz',
    affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    domain: 'asdfla92.huanqiutt.xyz（线路检测入口：123pps01.huanqiutiaff.com）',
    couponCode: 'HQ66（7 折优惠码，折后 ¥15.40/月起）',
    startingMonthlyPrice: 22,
    startingPriceNote: '月付原价 ¥22 起（7 折码 HQ66 折后 ¥15.40/月起）',
    plans: [
      { name: 'BGP+IEPL 入门档', traffic: '以官网实时档位为准', billingCycle: '月付', priceCny: 22, priceNote: '原价 ¥22/月起（7 折码 HQ66 折后 ¥15.40/月起）', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '按周期重置（具体以面板订单为准）',
    trafficMultiplier: '以官网节点实时标注为准',
    speedLimit: '以官网实时条款为准',
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    routeType: 'BGP 中转 + IEPL 专线',
    regions: '100+ 主流热门地区节点（冷门小众国家覆盖较少）',
    protocols: 'Shadowsocks / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiSupport: '主流热门地区节点满足轻办公与基础 AI 访问',
    streamingSupport: '常见地区节点支持基础影音解锁',
    refundPolicy: '无免费试用，建议用 7 折码 HQ66 先行月付核验所需地区节点',
    supportPolicy: '官方面板工单支持',
    pros: [
      '聚焦热门地区节点，导入配置门槛低，配合 7 折码 HQ66 入门成本亲民。',
      'BGP 三网中转与 IEPL 专线组合，适合轻办公场景。',
    ],
    cons: [
      '冷门小众国家/地区节点覆盖有限，且未登录前需注册后查看完整流量档位。',
    ],
    sources: [
      '官方门户配置直连核验 (https://asdfla92.huanqiutt.xyz/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/huanqiuti-review',
    detailUrl: '/brands/huanqiuti/',
  },
  {
    rank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    enName: 'ShanDianShu',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/shandianshu.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余专线架构，降低单入口故障对日常办公与 4K 流媒体的影响。提供 110+ 节点，月付原价 ¥22 起，配合 7 折优惠码 sd88 折后约 ¥15.40/月起。',
    positioning: 'IEPL 双入口冗余专线 · 7 折码 ¥15.40/月起 · 抗单点故障',
    officialPortal: 'https://0h6of017.shandianshutt.xyz',
    affiliateUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    domain: '0h6of017.shandianshutt.xyz（线路检测入口：eothvip01.shandianshuaff.com）',
    couponCode: 'sd88（7 折优惠码，折后 ¥15.40/月起）',
    startingMonthlyPrice: 22,
    startingPriceNote: '月付原价 ¥22 起（7 折码 sd88 折后 ¥15.40/月起）',
    plans: [
      { name: 'IEPL 双入口主线档', traffic: '以官网实时档位为准', billingCycle: '月付', priceCny: 22, priceNote: '原价 ¥22/月起（7 折码 sd88 折后 ¥15.40/月起）', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '按周期重置（具体以面板订单为准）',
    trafficMultiplier: '以官网节点实时标注为准',
    speedLimit: '以官网实时条款为准',
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    routeType: 'IEPL 双入口冗余专线',
    regions: '110+ 主流热门地区节点',
    protocols: 'Shadowsocks / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '双入口冗余提升日常办公与 AI 访问连续性',
    streamingSupport: '适合 4K 观影连续性与多节点切换',
    refundPolicy: '无免费试用，建议用 7 折码 sd88 先月付测试双入口切换体验',
    supportPolicy: '官方面板工单支持',
    pros: [
      'IEPL 双入口冗余降低单入口检修或波动带来的断连风险。',
      '配合 7 折码 sd88 折后 ¥15.40/月起具备价格竞争力。',
    ],
    cons: [
      '未登录前需注册后方可在面板中核对详细流量档位与倍率规则。',
    ],
    sources: [
      '官方门户配置直连核验 (https://0h6of017.shandianshutt.xyz/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/shandianshu-review',
    detailUrl: '/brands/shandianshu/',
  },
  {
    rank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    enName: 'LiuLianYun',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/liulianyun.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '榴莲云（LiuLianYun）采用 IPLC / IEPL 组合专线，提供 120+ 均衡分布节点，侧重高清流媒体与日常浏览。月付原价 ¥24 起，使用 7 折码 ll88 后约 ¥16.80/月起。',
    positioning: 'IPLC / IEPL 组合专线 · 120+ 均衡节点 · 7 折码 ¥16.80/月起',
    officialPortal: 'https://2t216tg6.liulianzzztttzt.sbs',
    affiliateUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    domain: '2t216tg6.liulianzzztttzt.sbs（线路检测入口：853vip01.liulianyunaff.com）',
    couponCode: 'll88（7 折优惠码，折后 ¥16.80/月起）',
    startingMonthlyPrice: 24,
    startingPriceNote: '月付原价 ¥24 起（7 折码 ll88 折后 ¥16.80/月起）',
    plans: [
      { name: 'IPLC/IEPL 组合档', traffic: '以官网实时档位为准', billingCycle: '月付', priceCny: 24, priceNote: '原价 ¥24/月起（7 折码 ll88 折后 ¥16.80/月起）', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '按周期重置（具体以面板订单为准）',
    trafficMultiplier: '以官网节点实时标注为准',
    speedLimit: '以官网实时条款为准',
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    routeType: 'IPLC / IEPL 组合专线',
    regions: '120+ 均衡分布节点（含美国、日本、新加坡等主流地区）',
    protocols: 'Shadowsocks / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '欧美与亚太主流地区均衡，适合常规 AI 与网页使用',
    streamingSupport: '侧重高清流媒体与跨区内容观看',
    refundPolicy: '无免费试用，建议注册时使用独立密码并用 7 折码 ll88 月付体验',
    supportPolicy: '官方面板工单支持',
    pros: [
      'IPLC/IEPL 组合专线，120+ 节点地区分布均衡，配合 7 折码 ll88 价格适中。',
      '官方门户与 HTTPS 入口均已核验可达。',
    ],
    cons: [
      '未登录前无法读取各档位精确流量上限与退款条款，需登录后核对。',
    ],
    sources: [
      '官方门户配置直连核验 (https://2t216tg6.liulianzzztttzt.sbs/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/liulianyun-review',
    detailUrl: '/brands/liulianyun/',
  },
  {
    rank: 12,
    slug: 'shenxing',
    name: '神行加速',
    enName: 'ShenXing',
    isFeatured: false,
    serviceType: '代理订阅服务（非传统系统级全局 VPN 客户端）',
    logo: '/images/brands/shenxing.webp',
    logoSource: '官方品牌素材 (fanqiangjichang.cc / jichangssr.vip)',
    summary:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，针对移动蜂窝网络（4G/5G）与 Wi-Fi 频繁切换场景做连接优化，覆盖 100+ 主流热门地区节点。月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.10/月起。',
    positioning: 'IEPL 智能选路专线 · 移动网络切换优化 · 7 折码 ¥16.10/月起',
    officialPortal: 'https://downone.shenxingjstt.xyz',
    affiliateUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    domain: 'downone.shenxingjstt.xyz（线路检测入口：fugui0077.shenxingaff.com）',
    couponCode: 'sx0077（7 折优惠码，折后 ¥16.10/月起）',
    startingMonthlyPrice: 23,
    startingPriceNote: '月付原价 ¥23 起（7 折码 sx0077 折后 ¥16.10/月起）',
    plans: [
      { name: 'IEPL 智能选路档', traffic: '以官网实时档位为准', billingCycle: '月付', priceCny: 23, priceNote: '原价 ¥23/月起（7 折码 sx0077 折后 ¥16.10/月起）', verifiedSource: 'public-ref' },
    ],
    trafficResetRule: '按周期重置（具体以面板订单为准）',
    trafficMultiplier: '以官网节点实时标注为准',
    speedLimit: '以官网实时条款为准',
    deviceLimit: '手机、平板与桌面全平台支持（并发数以官网为准）',
    routeType: 'IEPL 智能选路专线',
    regions: '100+ 主流热门地区节点（冷门地区覆盖有限）',
    protocols: 'Shadowsocks / Trojan',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '移动端与桌面端均可支持常规 AI 访问',
    streamingSupport: '常见热门地区支持主流流媒体播放',
    refundPolicy: '无免费试用，建议先使用 7 折码 sx0077 月付验证移动切换表现',
    supportPolicy: '官方面板工单支持',
    pros: [
      '针对移动端蜂窝与 Wi-Fi 切换做智能选路优化，配合 7 折码 sx0077 仅 ¥16.10/月起。',
      '全平台客户端兼容，手机端高频通勤用户适用。',
    ],
    cons: [
      '冷门国家覆盖较少，未登录前需注册后核实完整流量档位。',
    ],
    sources: [
      '官方门户配置直连核验 (https://downone.shenxingjstt.xyz/api/v1/guest/comm/config)',
      '品牌资料库完整核验 (fanqiangjichang.cc / jichangssr.vip)',
    ],
    lastVerified: '2026-12-19',
    verificationStatus: '官方门户+完整资料核验',
    transparencyGrade: 'B',
    reviewUrl: '/reviews/shenxing-review',
    detailUrl: '/brands/shenxing/',
  },
];

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function pickAffiliateUrl(brand: BrandProfile): string {
  const pool = brand.affiliateUrls;
  if (pool && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    return pool[idx];
  }
  return brand.affiliateUrl;
}

export function applyRandomAffiliateHref(event: MouseEvent, brand: BrandProfile): void {
  if (!brand.affiliateUrls || brand.affiliateUrls.length === 0) return;
  const target = event.currentTarget as HTMLAnchorElement | null;
  if (target) {
    target.href = pickAffiliateUrl(brand);
  }
}
