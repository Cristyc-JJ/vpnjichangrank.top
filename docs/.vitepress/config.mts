import { defineConfig, type HeadConfig } from 'vitepress';

const SITE_URL = 'https://vpnjichangrank.top';
const SITE_NAME = 'VPN机场TOP榜';

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title｜${SITE_NAME}`,
  description:
    'VPN机场TOP榜持续整理中文 VPN 推荐、2026-2027 排行榜、12 家品牌档案与套餐对比、网络线路知识及客户端使用指南。',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false, // 严格浅色主题，禁止暗黑切换导致视觉偏离

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#111111' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_NAME} RSS`, href: '/rss.xml' }],
  ],

  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter((item) => {
        const u = item.url;
        if (!u) return false;
        if (u.includes('search') || u.includes('404') || u.includes('test')) return false;
        return true;
      });
    },
  },

  transformHead({ pageData, siteData }) {
    const heads: HeadConfig[] = [];
    const relPath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '');
    const canonicalPath = relPath ? `/${relPath}${relPath.endsWith('/') ? '' : ''}` : '/';
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    const pageTitle = pageData.frontmatter.title || pageData.title || siteData.title;
    const pageDesc =
      pageData.frontmatter.description || pageData.description || siteData.description;

    heads.push(['link', { rel: 'canonical', href: canonicalUrl }]);
    heads.push(['meta', { property: 'og:title', content: pageTitle }]);
    heads.push(['meta', { property: 'og:description', content: pageDesc }]);
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }]);
    heads.push(['meta', { name: 'twitter:title', content: pageTitle }]);
    heads.push(['meta', { name: 'twitter:description', content: pageDesc }]);

    if (pageData.frontmatter.noindex) {
      heads.push(['meta', { name: 'robots', content: 'noindex, nofollow' }]);
    } else {
      heads.push(['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }]);
    }

    // JSON-LD Structured Data
    const schemas: Record<string, unknown>[] = [];

    if (canonicalPath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`,
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'zh-CN',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      });
    }

    // BreadcrumbList
    const segments = canonicalPath.split('/').filter(Boolean);
    if (segments.length > 0) {
      const itemListElement = [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: `${SITE_URL}/`,
        },
      ];
      let acc = '';
      segments.forEach((seg, idx) => {
        acc += `/${seg}`;
        itemListElement.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? pageTitle : seg,
          item: `${SITE_URL}${acc}`,
        });
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement,
      });
    }

    // Article schema for non-home content pages
    if (pageData.frontmatter.layout !== 'home' && pageData.frontmatter.type !== 'hub') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDesc,
        mainEntityOfPage: canonicalUrl,
        datePublished: pageData.frontmatter.date || '2026-12-19',
        dateModified: pageData.frontmatter.updated || '2026-12-19',
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/favicon.svg`,
          },
        },
      });
    }

    // FAQPage schema when frontmatter.faq array is provided
    if (Array.isArray(pageData.frontmatter.faq) && pageData.frontmatter.faq.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: pageData.frontmatter.faq.map((item: { q: string; a: string }) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    if (schemas.length > 0) {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(schemas.length === 1 ? schemas[0] : schemas),
      ]);
    }

    return heads;
  },

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: SITE_NAME,
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最后核验与更新',
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目导航',
    darkModeSwitchLabel: '浅色模式',

    nav: [
      { text: '首页', link: '/' },
      {
        text: 'VPN 推荐',
        items: [
          { text: 'VPN 推荐总览', link: '/recommend/' },
          { text: '2026 VPN 推荐', link: '/recommend/2026' },
          { text: '2027 VPN 推荐', link: '/recommend/2027' },
          { text: '高速 VPN 判断标准', link: '/recommend/high-speed' },
          { text: '稳定 VPN 长期指标', link: '/recommend/stable' },
          { text: '性价比 VPN 选购', link: '/recommend/value' },
        ],
      },
      { text: 'VPN 排行榜', link: '/ranking/' },
      {
        text: '品牌评测',
        items: [
          { text: '品牌档案库 (12 家)', link: '/brands/' },
          { text: '品牌深度评测 (12 篇)', link: '/reviews/' },
          { text: '品牌使用指南', link: '/guides/first-time' },
          { text: '品牌资料更新日志', link: '/reviews/updates' },
        ],
      },
      {
        text: 'VPN 对比',
        items: [
          { text: '品牌横向对比工具', link: '/compare/' },
          { text: '品牌横向对比分析', link: '/compare/brands' },
          { text: '套餐价格对比', link: '/compare/pricing' },
          { text: '流量与倍率对比', link: '/compare/traffic' },
          { text: '网络线路对比', link: '/compare/routes' },
          { text: '使用场景对比', link: '/compare/scenarios' },
        ],
      },
      {
        text: '选购指南',
        items: [
          { text: '选购指南总览', link: '/guides/' },
          { text: '新手选购必看', link: '/guides/first-time' },
          { text: '预算选择策略', link: '/guides/budget' },
          { text: '流量规划计算', link: '/guides/traffic-planning' },
          { text: '付款周期对比', link: '/guides/billing-cycle' },
          { text: '购买风险与退款', link: '/guides/purchase-risks' },
        ],
      },
      {
        text: '客户端教程',
        items: [
          { text: '客户端教程总览', link: '/clients/' },
          { text: 'Windows 客户端', link: '/clients/windows' },
          { text: 'macOS 客户端', link: '/clients/macos' },
          { text: 'iOS 客户端', link: '/clients/ios' },
          { text: 'Android 客户端', link: '/clients/android' },
          { text: 'Clash 规则与区别', link: '/clients/clash' },
          { text: 'Shadowrocket 教程', link: '/clients/shadowrocket' },
          { text: 'v2rayN 基础教程', link: '/clients/v2rayn' },
          { text: 'Stash 规则教程', link: '/clients/stash' },
        ],
      },
      {
        text: 'AI 使用指南',
        items: [
          { text: 'AI 使用指南总览', link: '/ai/' },
          { text: 'ChatGPT 连接排查', link: '/ai/chatgpt' },
          { text: 'Gemini 地区识别', link: '/ai/gemini' },
          { text: 'Claude 网络环境', link: '/ai/claude' },
          { text: 'Codex 开发环境', link: '/ai/codex' },
          { text: 'AI 网络连接问题', link: '/ai/region-restrictions' },
        ],
      },
      {
        text: '网络知识',
        items: [
          { text: '网络知识库总览', link: '/knowledge/' },
          { text: 'VPN 与代理原理', link: '/knowledge/vpn-tunnel' },
          { text: '网络线路 (IPLC/IEPL/BGP)', link: '/knowledge/network-routes' },
          { text: 'DNS 泄漏与解析', link: '/knowledge/dns-leak' },
          { text: 'IP 地址与出口环境', link: '/knowledge/exit-ip' },
          { text: '网络延迟与抖动', link: '/knowledge/jitter-loss' },
          { text: '网络安全与 Kill Switch', link: '/knowledge/kill-switch' },
          { text: '常见连接故障排查', link: '/knowledge/connection-failures' },
        ],
      },
    ],

    sidebar: {
      '/recommend/': [
        {
          text: 'VPN 与机场推荐榜单',
          items: [
            { text: 'VPN 推荐总览榜', link: '/recommend/' },
            { text: '2026 VPN 推荐榜', link: '/recommend/2026' },
            { text: '2027 VPN 推荐指南', link: '/recommend/2027' },
            { text: '高速 VPN 推荐榜', link: '/recommend/high-speed' },
            { text: '稳定 VPN 推荐榜', link: '/recommend/stable' },
            { text: '性价比 VPN 推荐榜', link: '/recommend/value' },
            { text: '新手 VPN 推荐指南', link: '/recommend/beginner/' },
            { text: '机场推荐独立榜', link: '/recommend/airport/' },
            { text: '梯子推荐独立榜', link: '/recommend/tizi/' },
            { text: 'VPN 推荐榜如何阅读', link: '/recommend/reading-guide' },
            { text: 'VPN 与机场订阅的区别', link: '/recommend/vpn-vs-airport' },
            { text: '免费 VPN、付费 VPN 与代理区别', link: '/recommend/free-vs-paid' },
            { text: '最容易忽略的合同与服务条款', link: '/recommend/contract-terms' },
          ],
        },
      ],
      '/brands/': [
        {
          text: '12 家品牌档案库',
          items: [
            { text: '全部品牌档案总览', link: '/brands/' },
            { text: '01 边缘节点（主推）', link: '/brands/edgenova/' },
            { text: '02 速界 SpeedWorld', link: '/brands/sujie/' },
            { text: '03 快狸 KuaiLi', link: '/brands/kuaili/' },
            { text: '04 可信云 Kosing', link: '/brands/kexinyun/' },
            { text: '05 极连云 JiLianYun', link: '/brands/jilianyun/' },
            { text: '06 光年梯 Lightyear', link: '/brands/guangnianti/' },
            { text: '07 云界线 YunJieXian', link: '/brands/yunjiexian/' },
            { text: '08 大佬云 DaLaoYun', link: '/brands/dalaoyun/' },
            { text: '09 环球梯 HuanQiuTi', link: '/brands/huanqiuti/' },
            { text: '10 闪电鼠 ShanDianShu', link: '/brands/shandianshu/' },
            { text: '11 榴莲云 LiuLianYun', link: '/brands/liulianyun/' },
            { text: '12 神行加速 ShenXing', link: '/brands/shenxing/' },
          ],
        },
      ],
      '/reviews/': [
        {
          text: '品牌深度评测（12 家）',
          items: [
            { text: '评测中心总览', link: '/reviews/' },
            { text: '品牌资料更新日志', link: '/reviews/updates' },
            { text: '边缘节点深度评测', link: '/reviews/edgenova-review' },
            { text: '速界深度评测', link: '/reviews/sujie-review' },
            { text: '快狸深度评测', link: '/reviews/kuaili-review' },
            { text: '可信云深度评测', link: '/reviews/kexinyun-review' },
            { text: '极连云深度评测', link: '/reviews/jilianyun-review' },
            { text: '光年梯深度评测', link: '/reviews/guangnianti-review' },
            { text: '云界线深度评测', link: '/reviews/yunjiexian-review' },
            { text: '大佬云深度评测', link: '/reviews/dalaoyun-review' },
            { text: '环球梯深度评测', link: '/reviews/huanqiuti-review' },
            { text: '闪电鼠深度评测', link: '/reviews/shandianshu-review' },
            { text: '榴莲云深度评测', link: '/reviews/liulianyun-review' },
            { text: '神行加速深度评测', link: '/reviews/shenxing-review' },
          ],
        },
      ],
      '/compare/': [
        {
          text: 'VPN 横向对比',
          items: [
            { text: '交互式品牌对比工具', link: '/compare/' },
            { text: '品牌横向对比分析', link: '/compare/brands' },
            { text: '套餐价格与每 GB 成本对比', link: '/compare/pricing' },
            { text: '流量配额与倍率对比', link: '/compare/traffic' },
            { text: '网络线路类型对比', link: '/compare/routes' },
            { text: '不同使用场景对比', link: '/compare/scenarios' },
          ],
        },
      ],
      '/guides/': [
        {
          text: '选购指南与购买决策',
          items: [
            { text: '选购指南总览', link: '/guides/' },
            { text: '第一次购买应该核对哪些内容', link: '/guides/first-time' },
            { text: '不同预算如何选择套餐', link: '/guides/budget' },
            { text: '流量套餐应该如何计算', link: '/guides/traffic-planning' },
            { text: '年付与月付哪个更适合新用户', link: '/guides/billing-cycle' },
            { text: '多设备用户如何比较套餐', link: '/guides/multi-device' },
            { text: '退款条款应该怎样阅读', link: '/guides/refund-terms' },
            { text: '长期套餐有哪些需要注意的风险', link: '/guides/long-term-risks' },
            { text: '购买前常见的风险与避坑', link: '/guides/purchase-risks' },
            { text: '如何识别不透明的服务宣传', link: '/guides/marketing-claims' },
            { text: '如何判断品牌资料是否可靠', link: '/guides/source-verification' },
          ],
        },
      ],
      '/clients/': [
        {
          text: '客户端与实用教程',
          items: [
            { text: '客户端教程总览', link: '/clients/' },
            { text: 'Windows 客户端选择指南', link: '/clients/windows' },
            { text: 'macOS 客户端设置指南', link: '/clients/macos' },
            { text: 'iPhone / iOS 连接与配置', link: '/clients/ios' },
            { text: 'Android 客户端设置指南', link: '/clients/android' },
            { text: 'Clash 与传统 VPN 客户端区别', link: '/clients/clash' },
            { text: 'Shadowrocket 订阅配置教程', link: '/clients/shadowrocket' },
            { text: 'v2rayN 基础使用教程', link: '/clients/v2rayn' },
            { text: 'Stash 使用与规则配置教程', link: '/clients/stash' },
          ],
        },
      ],
      '/ai/': [
        {
          text: 'AI 与流媒体使用指南',
          items: [
            { text: 'AI 使用指南总览', link: '/ai/' },
            { text: '使用 AI 服务为何出现地区限制', link: '/ai/region-restrictions' },
            { text: 'ChatGPT 连接异常网络排查', link: '/ai/chatgpt' },
            { text: 'Gemini 地区识别与 IP 环境', link: '/ai/gemini' },
            { text: 'Claude 连接异常与网络环境', link: '/ai/claude' },
            { text: 'Codex 开发环境网络配置', link: '/ai/codex' },
            { text: '流媒体地区限制的基本原理', link: '/ai/streaming-region' },
            { text: '更换出口 IP 后识别为何变化', link: '/ai/ip-recognition' },
          ],
        },
      ],
      '/knowledge/': [
        {
          text: 'VPN 网络技术',
          items: [
            { text: '网络知识库总览', link: '/knowledge/' },
            { text: 'VPN 隧道的工作原理', link: '/knowledge/vpn-tunnel' },
            { text: 'VPN 与代理服务器的技术区别', link: '/knowledge/vpn-vs-proxy' },
            { text: 'WireGuard、OpenVPN 与其他协议', link: '/knowledge/protocols-compare' },
            { text: '加密协议与网络速度的关系', link: '/knowledge/encryption-speed' },
            { text: 'DNS 泄漏是如何产生的', link: '/knowledge/dns-leak' },
            { text: 'IPv4 与 IPv6 对连接的影响', link: '/knowledge/ipv4-ipv6' },
            { text: '出口 IP 与本地 IP 的区别', link: '/knowledge/exit-ip' },
            { text: 'VPN Kill Switch 是什么', link: '/knowledge/kill-switch' },
            { text: '分流规则如何工作', link: '/knowledge/routing-rules' },
            { text: '连接建立失败的常见原因', link: '/knowledge/connection-failures' },
          ],
        },
        {
          text: '速度、线路与稳定性',
          items: [
            { text: '网络线路 (IPLC/IEPL/BGP) 详解', link: '/knowledge/network-routes' },
            { text: '连接后网页仍然很慢的原因', link: '/knowledge/slow-browsing' },
            { text: '下载速度与上传速度差异判断', link: '/knowledge/up-down-speed' },
            { text: '网络抖动与丢包对实时连接影响', link: '/knowledge/jitter-loss' },
            { text: '同一服务器不同时间表现差异', link: '/knowledge/time-variance' },
            { text: '晚高峰拥堵应该如何排查', link: '/knowledge/peak-congestion' },
            { text: '节点数量多是否代表质量更好', link: '/knowledge/node-count-myth' },
            { text: '低延迟是否一定代表高速', link: '/knowledge/latency-vs-bandwidth' },
            { text: '不同运营商对网络线路的影响', link: '/knowledge/isp-impact' },
          ],
        },
      ],
      '/about/': [
        {
          text: '关于与核验机制',
          items: [
            { text: '商业合作与推广披露', link: '/about/disclosure' },
            { text: '数据核验与排行榜方法论', link: '/about/methodology' },
            { text: 'Search Console 与 IndexNow 说明', link: '/about/gsc-indexnow' },
          ],
        },
      ],
    },
  },
});
