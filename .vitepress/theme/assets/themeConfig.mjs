// 主题配置
export const themeConfig = {
  // 站点信息
  siteMeta: {
    // 站点标题
    title: "洛嗷呜の小站",
    // 站点描述
    description: "👆洛嗷呜天下第一好看",
    // 站点logo
    logo: "https://vip.123pan.cn/1835897147/yk6baz03t0l000dck93toti09r2scf6yDIYwAIY2AwexAvxPAdr2.jpg",
    // 站点地址
    site: "https://luoaowoo.cn",
    // 语言
    lang: "zh-CN",
    // 作者
    author: {
      name: "洛嗷呜",
      cover: "https://vip.123pan.cn/1835897147/yk6baz03t0l000dck93toti09r2scf6yDIYwAIY2AwexAvxPAdr2.jpg",
      email: "luoaowoo@outlook.com",
      link: "https://luoaowoo.cn",
    },
  },
  // 备案信息
  icp: "萌ICP备20260014号",
  // 建站日期
  since: "2025-12-29",
  // 每页文章数据
  postSize: 5,
  // inject
  inject: {
    // 头部
    // https://vitepress.dev/zh/reference/site-config#head
    header: [
      // 在首屏绘制前按站点保存的明暗设置初始化 html，避免先深色再切浅色
      [
        "script",
        {},
        `(() => {
          try {
            const raw = localStorage.getItem("siteData");
            const themeType = raw ? JSON.parse(raw).themeType : "auto";
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const dark = themeType === "auto" ? prefersDark : themeType === "dark";
            document.documentElement.classList.toggle("dark", dark);
            document.documentElement.classList.toggle("light", !dark);
          } catch {}
        })();`,
      ],
      // 首屏绘制前同步根字号，避免挂载后文字尺寸跳变
      [
        "script",
        {},
        `(() => {
          try {
            const raw = localStorage.getItem("siteData");
            const saved = raw ? JSON.parse(raw) : {};
            const root = document.documentElement;
            root.classList.remove("vsans", "hmos");
            root.classList.toggle("xlfont", saved.fontFamily === "xlfont");

            const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
            const savedSize = Number(saved.fontSize);
            const size = Number.isFinite(savedSize) && savedSize > 0
              ? savedSize
              : (isMobile ? 16 : 17);
            root.style.fontSize = size + "px";
          } catch {}
        })();`,
      ],
      // 提前标记 JS 可用，便于 no-js 场景做纯 CSS 降级
      ["script", {}, "document.documentElement.classList.add('js-enabled');"],
      // favicon
      ["link", { rel: "icon", href: "/images/logo/favicon-32x32.png" }],
      // RSS
      [
        "link",
        {
          rel: "alternate",
          type: "application/rss+xml",
          title: "RSS",
          href: "#",
        },
      ],
      // 预载 CDN
      [
        "link",
        {
          crossorigin: "",
          rel: "preconnect",
          href: "https://s1.hdslb.com",
        },
      ],
      [
        "link",
        {
          crossorigin: "",
          rel: "preconnect",
          href: "https://cdn.jsdmirror.com",
        },
      ],
      [
        "link",
        {
          crossorigin: "",
          rel: "preconnect",
          href: "https://cdn.jsdelivr.net",
        },
      ],
      [
        "link",
        {
          crossorigin: "",
          rel: "preconnect",
          href: "https://player.luoaowoo.cn",
        },
      ],
      // Lexend 本地样式；中文由浏览器系统字体回退
      [
        "link",
        {
          id: "curve-font-lexend-0",
          rel: "stylesheet",
          href: "/fonts/lexend.css",
        },
      ],
      // iconfont
      [
        "link",
        {
          crossorigin: "anonymous",
          rel: "stylesheet",
          href: "https://cdn2.codesign.qq.com/icons/g5ZpEgx3z4VO6j2/latest/iconfont.css",
        },
      ],
      // 预载 DocSearch
      [
        "link",
        {
          href: "https://0F1DUC8MAX-dsn.algolia.net",
          rel: "preconnect",
          crossorigin: "",
        },
      ],
    ],
  },
  // 导航栏菜单
  nav: [
    {
      text: "文库",
      items: [
        { text: "文章列表", link: "/pages/archives", icon: "article" },
        { text: "全部分类", link: "/pages/categories", icon: "folder" },
        { text: "全部标签", link: "/pages/tags", icon: "hashtag" },
      ],
    },
    // {
    // text: "专栏",
    // items: [
    //  { text: "技术分享", link: "/pages/categories/技术分享", icon: "technical" },
    //  { text: "我的项目", link: "/pages/project", icon: "code" },
    //  { text: "效率工具", link: "/pages/tools", icon: "tools" },
    //  ],
    //   },
    {
      text: "友链",
      items: [
        //  { text: "友链鱼塘", link: "/pages/friends", icon: "fish" },
        { text: "友情链接", link: "/pages/link", icon: "people" },
      ],
    },
    {
      text: "我的",
      items: [
        { text: "时间线", link: "/pages/timeline", icon: "fish" },
        //{ text: "致谢名单", link: "/pages/thanks", icon: "reward" },
        { text: "关于本站", link: "/pages/about", icon: "contacts" },
      ],
    },
  ],
  // 导航栏菜单 - 左侧
  navMore: [
    {
      name: "项目",
      list: [
        {
          icon: "https://vip.123pan.cn/1835897147/yk6baz03t0l000dck93toti09r2scf6yDIYwAIY2AwexAvxPAdr2.jpg",
          name: "主站",
          url: "/",
        },
      ],
    },
    {
      name: "服务",
      list: [
        {
          icon: "/images/uptime-favicon.ico",
          name: "检测",
          url: "https://status.luoaowoo.cn/",
        },
      ],
    },
  ],
  // 封面配置
  cover: {
    // 是否开启双栏布局
    twoColumns: false,
    // 是否开启封面显示
    showCover: {
      // 是否开启封面显示 文章不设置cover封面会显示异常，可以设置下方默认封面
      enable: false,
      // 封面布局方式: left | right | both
      coverLayout: 'both',
      // 默认封面(随机展示)
      defaultCover: [
        'https://example.com/1.avif',
        'https://example.com/2.avif',
        'https://example.com/3.avif'
      ]
    }
  },
  // 页脚信息
  footer: {
    // 社交链接（请确保为偶数个）
    social: [
      {
        icon: "email",
        link: "mailto:luoaowoo@outlook.com",
      },
      {
        icon: "github",
        link: "https://github.com/luoaowoo/",
      },
      {
        icon: "telegram",
        link: "https://t.me/luoaowoo",
      },
      {
        icon: "bilibili",
        link: "https://space.bilibili.com/3546640245853076",
      },
      {
        icon: "qq",
        link: "https://res.abeim.cn/api/qq/?qq=204987165",
      },
      {
        icon: "twitter-x",
        link: "https://twitter.com/luoaowoo",
      },
    ],
    // sitemap
    sitemap: [
      {
        text: "博客",
        items: [
          { text: "近期文章", link: "/" },
          { text: "全部分类", link: "/pages/categories" },
          { text: "全部标签", link: "/pages/tags" },
          { text: "文章归档", link: "/pages/archives", newTab: true },
        ],
      },
      {
        text: "项目",
        items: [
          { text: "本站源码", link: "https://github.com/luoaowoo/website", newTab: true },
          { text: "2048", link: "https://2048.luoaowoo.cn", newTab: true },
        ],
      },
      //{
      //text: "专栏",
      //items: [
      //{ text: "技术分享", link: "/pages/categories/技术分享" },
      //{ text: "我的项目", link: "/pages/project" },
      // { text: "效率工具", link: "/pages/tools" },
      // ],
      // },
      {
        text: "页面",
        items: [
          //{ text: "畅所欲言", link: "/pages/message" },
          { text: "关于本站", link: "/pages/about" },
          { text: "隐私政策", link: "/pages/privacy" },
          { text: "版权协议", link: "/pages/cc" },
          // { text: "TODO", link: "/pages/todo" },
        ],
      },
      {
        text: "服务",
        items: [
          { text: "站点状态", link: "https://status.luoaowoo.cn/", newTab: true },
        ],
      },
    ],
  },
  // 评论
  comment: {
    enable: true,
    // 评论系统选择
    // artalk / twikoo
    type: "twikoo",
    // artalk
    // https://artalk.js.org/
    artalk: {
      site: "",
      server: "",
    },
    // twikoo
    // https://twikoo.js.org/
    twikoo: {
      // 必填，若不想使用 CDN，可以使用 pnpm add twikoo 安装并引入
      js: "https://cdn.jsdelivr.net/npm/twikoo@2.0.24/dist/twikoo.all.min.js",
      envId: "https://chat.luoaowoo.cn",
      // 环境地域，默认为 ap-shanghai，腾讯云环境填 ap-shanghai 或 ap-guangzhou；Vercel 环境不填
      region: "",
      lang: "zh-CN",
    },
  },
  // 侧边栏
  aside: {
    // 站点简介
    hello: {
      enable: true,
      text: "这里有关于是一个<strong>跨性别、高中生</strong>的个人博客，也会有一些<strong>奇怪</strong>的知识和看法，记录一个跨性别高中生的喜怒哀乐和日常，希望能对你有帮助。",
    },
    // 目录
    toc: {
      enable: true,
    },
    // 标签
    tags: {
      enable: true,
    },
    // 倒计时
    countDown: {
      enable: true,
      // 倒计时日期
      data: {
        name: "生日",
        // 无年份 = 每年循环，指向下一次生日
        date: "03-17",
      },
    },
    timing: {
      enable: true,
      items: [
        {
          icon: "💌",
          name: "洛嗷呜",
          event: "活着",
          date: "2010-03-17",
          includeStart: true,
        },
      ],
    },
    // 站点数据
    siteData: {
      enable: true,
    },
    // 天气数据
    weather: {
      enable: false,
    },
    HelloGithub: {
      enable: false,
    },
  },
  // 友链
  friends: {
    // 友链朋友圈
    circleOfFriends: "",
    // 动态友链
    dynamicLink: {
      server: "",
      app_token: "",
      table_id: "",
    },
  },
  // 音乐播放器
  // https://github.com/imsyy/Meting-API
  music: {
    enable: true,
    // url
    url: "https://player.luoaowoo.cn/api",
    // id
    id: 8080140116,
    // netease / tencent / kugou
    server: "netease",
    // playlist / album / song
    type: "playlist",
  },
  // 搜索
  // https://www.algolia.com/
  search: {
    enable: true,
    appId: "7S5TICVX16",
    apiKey: "6b2108ce90a1c6c4c9b04e44b985535e",
  },
  // 天气 Key
  // 请前往 高德开放平台注册 Web服务 Key
  // 请注意不是 Web端 (JS API)，免费申请，每日上限 5000 次
  // 此处提供的服务可能会超量从而无法访问，请自行申请！请自行申请！请自行申请！
  // 若此处设为空则调用 教书先生 API https://api.oioweb.cn/doc/weather/GetWeather
  weatherkey: {
  "key": "1d65cc630df1f212e1d2e928643e3974",
  },
  // 打赏
  rewardData: {
    enable: true,
    // 微信二维码
    wechat: "https://vip.123pan.cn/1835897147/yk6baz03t0n000dck93qxj8gve2sbuw7DIYwAIY2AwexAvxPAdr2.png",
    // 支付宝二维码
    alipay: "https://vip.123pan.cn/1835897147/ymjew503t0l000dck4d6l4kubcxv5clhDIYwAIY2AwexAvxPAdr2.jpg",
  },
  // 图片灯箱
  fancybox: {
    enable: true,
    js: "https://mirrors.sustech.edu.cn/cdnjs/ajax/libs/fancyapps-ui/5.0.36/fancybox/fancybox.umd.min.js",
    css: "https://mirrors.sustech.edu.cn/cdnjs/ajax/libs/fancyapps-ui/5.0.36/fancybox/fancybox.min.css",
  },
  // 外链中转
  jumpRedirect: {
    enable: false,
    // 排除类名
    exclude: [
      "cf-friends-link",
      "upyun",
      "icp",
      "author",
      "rss",
      "cc",
      "power",
      "social-link",
      "link-text",
      "travellings",
      "post-link",
      "report",
      "more-link",
      "skills-item",
      "right-menu-link",
      "link-card",
    ],
  },
  // 站点统计
  tongji: {
    "51la": "3M1I52LMkdPIgpya",
  },
};
