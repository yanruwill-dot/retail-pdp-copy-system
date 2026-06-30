import { useMemo, useRef, useState } from "react";

const samples = {
  skincare: {
    category: "beauty",
    productName: "曜石修护抗老面霜",
    brandName: "鹿森研",
    features: "多肽复配，夜间修护，轻盈不黏，敏感肌可用，真空按压瓶，适合换季维稳",
    audience: "25-40 岁熬夜通勤女性，重视成分、肤感、复购体验和妆前服帖度",
    priceBand: "299-399 元",
    channel: "天猫 / 京东",
    template: "tmall",
  },
  coffee: {
    category: "drink",
    productName: "黑标即饮冷萃咖啡",
    brandName: "山麓工坊",
    features: "0 蔗糖，低酸顺滑，阿拉比卡拼配，开盖即饮，便携铝瓶，冷藏口感更佳",
    audience: "办公室白领、健身人群和开车通勤者，需要稳定提神但不想摄入高糖",
    priceBand: "12-18 元 / 瓶",
    channel: "抖音电商",
    template: "douyin",
  },
  shoe: {
    category: "shoe",
    productName: "云弧城市通勤跑鞋",
    brandName: "步野",
    features: "缓震中底，防泼水鞋面，宽楦脚感，夜跑反光细节，通勤运动两穿",
    audience: "20-35 岁城市通勤人群，周中走路多，周末轻运动，要求舒服又不显笨重",
    priceBand: "459-599 元",
    channel: "小红书店铺",
    template: "xiaohongshu",
  },
  appliance: {
    category: "appliance",
    productName: "小方舱迷你洗烘一体机",
    brandName: "净住",
    features: "3kg 容量，内衣婴童分洗，蒸汽除菌，低噪运行，阳台小户型友好",
    audience: "租房青年、小户型家庭、新手父母，需要把贴身衣物和大件衣物分开处理",
    priceBand: "1499-1999 元",
    channel: "天猫 / 京东",
    template: "tmall",
  },
  womenwear: {
    category: "womenwear",
    productName: "法式垂感通勤连衣裙",
    brandName: "浅岚衣社",
    features: "版型修饰，垂坠不贴身，抗皱面料，通勤约会两穿，可拆配饰，尺码覆盖友好",
    audience: "25-38 岁职场女性，需要上班得体、下班好看，不想每天花太多时间搭配",
    priceBand: "399-599 元",
    channel: "小红书店铺",
    template: "xiaohongshu",
  },
  menswear: {
    category: "menswear",
    productName: "凉感免烫通勤衬衫",
    brandName: "岚序男装",
    features: "凉感面料，免烫易打理，微弹不紧绷，商务休闲两穿，领口挺括，夏季通勤友好",
    audience: "25-40 岁城市男性，上班要体面，下班要舒适，不想每天熨衣服",
    priceBand: "199-299 元",
    channel: "天猫 / 京东",
    template: "tmall",
  },
  snack: {
    category: "snack",
    productName: "低卡脆烤鸡胸肉片",
    brandName: "轻食研习社",
    features: "高蛋白，低脂低卡，独立小包，酥脆口感，办公室和健身后都能吃",
    audience: "健身人群、控卡白领、夜宵想吃零食但怕负担的人",
    priceBand: "39-59 元 / 盒",
    channel: "抖音电商",
    template: "douyin",
  },
  home: {
    category: "home",
    productName: "云朵抗菌四件套",
    brandName: "眠屿",
    features: "A类母婴级面料，抗菌处理，亲肤柔软，水洗不易变形，四季可用",
    audience: "新婚家庭、租房升级卧室质感的人、敏感肌和有孩子的家庭",
    priceBand: "299-499 元",
    channel: "小红书店铺",
    template: "xiaohongshu",
  },
  motherbaby: {
    category: "motherbaby",
    productName: "婴儿恒温辅食碗",
    brandName: "小满芽",
    features: "恒温保温，防摔吸盘，食品级材质，分格设计，单手喂养更稳",
    audience: "6-24 个月宝宝家庭，新手爸妈，希望减少喂饭混乱和食物变凉",
    priceBand: "89-129 元",
    channel: "天猫 / 京东",
    template: "tmall",
  },
  pet: {
    category: "pet",
    productName: "猫咪自动循环饮水机",
    brandName: "爪间研究所",
    features: "活水循环，低噪水泵，可视水位，滤芯净化，大容量，拆洗方便",
    audience: "上班族养猫家庭，担心猫不爱喝水、出门一天水不够或清洗麻烦",
    priceBand: "159-239 元",
    channel: "小红书店铺",
    template: "xiaohongshu",
  },
  jewelry: {
    category: "jewelry",
    productName: "极细光感锁骨链",
    brandName: "初弦饰物",
    features: "细链显脖颈，通勤叠戴，银镀金材质，不挑领口，礼盒包装",
    audience: "20-35 岁女性，喜欢低调精致饰品，日常通勤和约会都能戴",
    priceBand: "129-199 元",
    channel: "小红书店铺",
    template: "xiaohongshu",
  },
  luggage: {
    category: "luggage",
    productName: "前开仓登机箱",
    brandName: "行也",
    features: "前开电脑仓，静音万向轮，轻量箱体，干湿分区，短途出差友好",
    audience: "频繁短途出差、周末旅行和高铁通勤人群，需要拿电脑方便又能装",
    priceBand: "399-699 元",
    channel: "天猫 / 京东",
    template: "tmall",
  },
  digital: {
    category: "digital",
    productName: "磁吸快充移动电源",
    brandName: "伏岛",
    features: "磁吸无线快充，自带支架，轻薄便携，双向快充，通勤旅行应急",
    audience: "手机重度用户、通勤族、旅行人群，需要边充边用且不想带线",
    priceBand: "169-269 元",
    channel: "抖音电商",
    template: "douyin",
  },
};

const ecommerceBenchmarks = {
  beauty: { demand: 88, competition: 76, search: "抗老 / 修护 / 敏感肌", conversion: "成分证据+肤感口碑", live: "护肤复购榜" },
  drink: { demand: 82, competition: 71, search: "0糖 / 提神 / 低酸", conversion: "口味记忆+便携场景", live: "即饮咖啡热销" },
  shoe: { demand: 79, competition: 68, search: "通勤 / 缓震 / 显瘦", conversion: "脚感证明+上脚图", live: "城市通勤鞋" },
  appliance: { demand: 75, competition: 62, search: "小户型 / 除菌 / 分洗", conversion: "空间痛点+真实参数", live: "小家电机会品" },
  womenwear: { demand: 91, competition: 73, search: "女装通勤 / 版型修饰 / 面料质感", conversion: "上身效果+场景搭配", live: "女装种草高频" },
  menswear: { demand: 78, competition: 57, search: "免烫 / 凉感 / 通勤", conversion: "穿着场景+打理成本", live: "男装基础款" },
  snack: { demand: 84, competition: 79, search: "低卡 / 高蛋白 / 解馋", conversion: "口感冲击+热量数字", live: "健康零食" },
  home: { demand: 80, competition: 66, search: "抗菌 / A类 / 亲肤", conversion: "材质证据+卧室氛围", live: "家纺换新" },
  motherbaby: { demand: 77, competition: 54, search: "食品级 / 防摔 / 恒温", conversion: "安全感+省心场景", live: "母婴刚需" },
  pet: { demand: 83, competition: 63, search: "活水 / 低噪 / 易清洗", conversion: "宠物健康+懒人养宠", live: "宠物智能用品" },
  jewelry: { demand: 72, competition: 69, search: "锁骨链 / 叠戴 / 礼物", conversion: "上身氛围+送礼理由", live: "轻奢配饰" },
  luggage: { demand: 74, competition: 59, search: "前开仓 / 静音轮 / 登机", conversion: "出行效率+容量演示", live: "出行装备" },
  digital: { demand: 86, competition: 72, search: "磁吸 / 快充 / 轻薄", conversion: "真实充电速度+便携", live: "数码配件" },
};

const templateMap = {
  tmall: {
    name: "天猫旗舰店型",
    structure: ["首屏利益点", "核心卖点三连", "场景痛点", "参数与保障", "用户问答"],
    channelTip: "强调品牌可信、成分证据、售后承诺和详情页层级。",
  },
  douyin: {
    name: "抖音货架电商型",
    structure: ["3秒钩子", "短句卖点", "直播转化话术", "对比理由", "下单提醒"],
    channelTip: "强调强钩子、短句节奏、价格感和即时购买理由。",
  },
  xiaohongshu: {
    name: "小红书种草型",
    structure: ["真实场景", "使用体验", "人群共鸣", "避坑提醒", "收藏式清单"],
    channelTip: "强调生活场景、体验细节、可信口吻和收藏价值。",
  },
  amazon: {
    name: "Amazon A+ 型",
    structure: ["Hero Claim", "Feature Bullets", "Comparison", "Use Cases", "FAQ"],
    channelTip: "强调搜索关键词、功能证据、规格完整和跨境规格表达。",
  },
};

const agentDefinitions = [
  ["sellpoint", "ri-search-eye-line", "智能体1 · 卖点分析师", "提炼首屏购买理由和价值证据"],
  ["crowd", "ri-group-line", "智能体2 · 人群分析师", "判断目标人群、场景和犹豫点"],
  ["copy", "ri-quill-pen-line", "智能体3 · 文案策划师", "生成详情页主文案和模块结构"],
  ["score", "ri-fire-line", "智能体4 · 爆款评分员", "调用电商数据池评估爆发概率"],
  ["optimize", "ri-bar-chart-box-line", "智能体5 · 转化优化师", "优化首屏、行动理由和详情页节奏"],
];

const emptyAgentSteps = () =>
  agentDefinitions.map(([key, icon, label, task]) => ({
    key,
    icon,
    label,
    task,
    status: "pending",
    result: "等待开始",
  }));

const defaultForm = {
  productName: "",
  brandName: "",
  features: "",
  audience: "",
  priceBand: "",
  channel: "天猫 / 京东",
  template: "tmall",
  reasonModel: "gpt-5.5-retail",
  visionModel: "Image2 Retail Vision",
  density: 2,
};

const siteStorageKey = "retail-pdp-temporary-site";

const defaultSiteDraft = {
  form: samples.womenwear,
  tone: "专业可信",
  imageUrl: assetHref("generated/image2-1782386965106-wide.png"),
  generatedAt: "临时预览",
  output: null,
};

function routeHref(path = "") {
  const base = import.meta.env.BASE_URL || "/";
  const cleanPath = path.replace(/^\/+/, "");
  return `${base}${cleanPath}`;
}

function assetHref(path = "") {
  return routeHref(path);
}

function normalizeGeneratedUrl(url) {
  if (!url) return "";
  if (url.startsWith("/generated/")) return assetHref(url.slice(1));
  return url;
}

function currentRoutePath() {
  const base = import.meta.env.BASE_URL || "/";
  let path = window.location.pathname;
  if (base !== "/" && path.startsWith(base)) {
    path = `/${path.slice(base.length)}`;
  }
  return path.replace(/\/+$/, "") || "/";
}

function splitFeatures(features) {
  return features
    .split(/[，,、\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 7);
}

function buildScore(form, featureList, imageInfo) {
  const category = form.category || "womenwear";
  const benchmark = ecommerceBenchmarks[category] || ecommerceBenchmarks.womenwear;
  const featureStrength = Math.min(95, 54 + featureList.length * 6);
  const imageBoost = imageInfo ? 6 : 0;
  const channelBoost = form.channel.includes("小红书") ? 5 : form.channel.includes("抖音") ? 4 : 3;
  const raw = Math.round(benchmark.demand * 0.38 + featureStrength * 0.24 + (100 - benchmark.competition) * 0.16 + channelBoost + imageBoost + 12);
  const score = Math.max(42, Math.min(96, raw));
  const level = score >= 85 ? "高爆潜力" : score >= 72 ? "可冲爆款" : score >= 60 ? "需要强化" : "先改卖点";
  return {
    score,
    level,
    probability: `${score}%`,
    benchmark,
    metrics: [
      ["需求热度", benchmark.demand],
      ["竞争压力", benchmark.competition],
      ["卖点清晰度", featureStrength],
      ["视觉转化力", imageInfo ? 88 : 62],
    ],
  };
}

function buildOutput(form, tone, imageInfo) {
  const productName = form.productName.trim() || "未命名商品";
  const brandName = form.brandName.trim() || "零售品牌";
  const features = form.features.trim() || "核心卖点待补充";
  const audience = form.audience.trim() || "目标人群待补充";
  const priceBand = form.priceBand.trim() || "价格带待补充";
  const featureList = splitFeatures(features);
  const score = buildScore(form, featureList, imageInfo);
  const firstFeature = featureList[0] || "核心卖点";
  const secondFeature = featureList[1] || "稳定体验";
  const template = templateMap[form.template];
  const densityLines = Number(form.density) === 3 ? 5 : Number(form.density) === 2 ? 4 : 3;
  const titleTone =
    tone === "种草口吻" ? "用过才知道，" : tone === "高端克制" ? "给日常选择一个更稳的答案：" : "把购买理由讲清楚：";
  const imageSignal = imageInfo
    ? `已读取产品图「${imageInfo.name}」，${imageInfo.width && imageInfo.height ? `尺寸 ${imageInfo.width} x ${imageInfo.height}` : "图片尺寸读取中"}，可用于首屏图风格、产品形态和详情页视觉顺序判断。`
    : "未上传产品图，当前按文字信息生成；上传图片后会把图片尺寸和文件信息写入视觉分析。";

  const sections = template.structure.slice(0, densityLines).map((section, index) => {
    const feature = featureList[index % Math.max(featureList.length, 1)] || firstFeature;
    return {
      title: section,
      body: `${productName}在这一屏重点讲清“${feature}”。面向${audience}，先给明确收益，再给使用场景和可信证据，避免只堆参数。${index === 0 ? imageSignal : ""}`,
    };
  });

  return {
    sellpoint: {
      title: `${brandName}${productName}卖点拆解`,
      cards: [
        ["主购买理由", `${firstFeature}是首屏最该突出的利益点，适合放在标题、副标题和第一张场景图。`],
        ["第二转化理由", `${secondFeature}负责降低犹豫，适合放在对比区和详情页中段。`],
        ["产品图识别", imageSignal],
        ["价格承接", `${priceBand}需要用“材质/成分/工艺/服务”解释价值，不建议只靠低价刺激。`],
        ["渠道表达", template.channelTip],
      ],
      badges: featureList.length ? featureList : ["核心卖点", "价格理由", "场景证据"],
    },
    crowd: {
      title: `${productName}人群洞察`,
      cards: [
        ["核心人群", audience],
        ["购买场景", `在${form.channel}里，用户通常先被场景图吸引，再用卖点和评价确认是否值得下单。`],
        ["犹豫点", "可能担心效果不明显、价格不匹配、规格不清楚或售后不确定。详情页要提前回答这些问题。"],
        ["转化话术", "把“我为什么需要它”写在前面，把“它为什么可信”写在中段，把“现在为什么买”写在结尾。"],
      ],
      badges: ["场景化", "证据感", "少空话", "可复购"],
    },
    copy: {
      title: `${titleTone}${productName}`,
      subtitle: `${brandName} · ${template.name} · ${tone}`,
      hero: `${productName}不是简单堆功能，而是帮${audience}在真实使用场景里少一次纠结。${firstFeature}负责打动第一眼，${secondFeature}负责让用户相信这不是一次冲动消费。`,
      sections,
      bullets: (featureList.length ? featureList : ["核心卖点"]).map((feature) => `把“${feature}”改成可感知收益：看得见、用得上、能解释价格。`),
      close: `适合${form.channel}详情页使用。首屏先讲清结果，中段讲清证据，结尾给出规格、保障和下单理由。视觉输入：${imageSignal}`,
    },
    score: {
      title: `${productName}爆款概率评分`,
      score,
      cards: [
        ["爆款可能", `${score.level} · ${score.probability}。当前类目需求热度 ${score.benchmark.demand}，竞争压力 ${score.benchmark.competition}。`],
        ["电商搜索词", score.benchmark.search],
        ["转化抓手", score.benchmark.conversion],
        ["参考数据池", `${score.benchmark.live} · 渠道：${form.channel} · 价格带：${priceBand}`],
      ],
      badges: ["爆款评分", "搜索热词", "类目热度", "竞争压力"],
    },
    optimize: {
      title: `${productName}转化优化建议`,
      cards: [
        ["首屏顺序", `第一屏建议先放产品高清主图，再用一句话讲清“${firstFeature}”带来的直接收益。`],
        ["按钮承接", `在${form.channel}里，行动按钮附近要补一句低风险理由，例如规格清楚、退换无忧或限时权益。`],
        ["详情页节奏", `${template.structure.join(" → ")}，每一屏只承担一个转化任务，避免信息同时挤在首屏。`],
        ["Image2 主图策略", imageInfo ? "出图时已把上传图文件名和尺寸作为参考信号，优先保持商品可检视、边缘清晰、材质真实。" : "未上传参考图时，Image2 会按商品卖点生成电商首屏主图，建议补上传实拍图后再跑一次。"],
      ],
      badges: ["首屏清晰", "行动理由", "高清主图", "转化闭环"],
    },
  };
}

function markdown(form, tone, output, imageInfo, generatedImage) {
  const data = buildOutput(form, tone, imageInfo);
  const activeOutput = output || data;
  return `# ${activeOutput.copy.title}

品牌：${form.brandName || "零售品牌"}
渠道：${form.channel}
模板：${templateMap[form.template].name}
视觉模型：${form.visionModel}
推理模型：${form.reasonModel}
产品图：${imageInfo ? `${imageInfo.name}，${imageInfo.width && imageInfo.height ? `${imageInfo.width} x ${imageInfo.height}` : "图片尺寸读取中"}` : "未上传"}
Image2 出图：${generatedImage?.url || "未生成"}

## 首屏主文案
${activeOutput.copy.hero}

## 详情页结构
${activeOutput.copy.sections.map((section) => `### ${section.title}\n${section.body}`).join("\n\n")}

## 卖点分析
${activeOutput.sellpoint.cards.map(([title, body]) => `- ${title}：${body}`).join("\n")}

## 人群分析
${activeOutput.crowd.cards.map(([title, body]) => `- ${title}：${body}`).join("\n")}

## 爆款评分
爆款概率：${activeOutput.score.score.probability}（${activeOutput.score.score.level}）
${activeOutput.score.cards.map(([title, body]) => `- ${title}：${body}`).join("\n")}

## 转化优化
${activeOutput.optimize.cards.map(([title, body]) => `- ${title}：${body}`).join("\n")}
`;
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildSiteDraft(form, tone, output, imageInfo, generatedImage) {
  return {
    form,
    tone,
    imageInfo,
    imageUrl: normalizeGeneratedUrl(generatedImage?.url) || defaultSiteDraft.imageUrl,
    generatedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
    output: output || buildOutput(form, tone, imageInfo),
  };
}

function readSiteDraft() {
  try {
    const stored = window.localStorage.getItem(siteStorageKey);
    if (stored) {
      const draft = JSON.parse(stored);
      const storedForm = draft.form?.productName ? draft.form : defaultSiteDraft.form;
      return {
        ...defaultSiteDraft,
        ...draft,
        form: storedForm,
        output: draft.form?.productName && draft.output
          ? draft.output
          : buildOutput(storedForm, draft.tone || "专业可信", draft.imageInfo || null),
      };
    }
  } catch {
    return {
      ...defaultSiteDraft,
      output: buildOutput(defaultSiteDraft.form, defaultSiteDraft.tone, null),
    };
  }
  return {
    ...defaultSiteDraft,
    output: buildOutput(defaultSiteDraft.form, defaultSiteDraft.tone, null),
  };
}

function TemporarySite() {
  const [draft] = useState(readSiteDraft);
  const [activeVisual, setActiveVisual] = useState(0);
  const { form, output, imageUrl, tone, generatedAt } = draft;
  const features = splitFeatures(form.features);
  const heroClaim = output.copy.hero;
  const calloutImage = imageUrl;
  const visualPanels = [
    {
      title: "产品主图",
      src: imageUrl,
      desc: "主体比例、使用场景和第一眼购买理由",
      imageClass: "visual-photo",
      notes: [
        ["主体轮廓", "note-waist"],
        ["场景比例", "note-hem"],
        ["核心卖点", "note-drape"],
      ],
    },
    {
      title: "局部结构细节",
      src: imageUrl,
      desc: "放大商品的结构、边缘、开合和功能区域",
      imageClass: "visual-photo-waist",
      notes: [
        ["结构区域", "note-waist"],
        ["开合细节", "note-neckline"],
        ["边缘做工", "note-hem"],
      ],
    },
    {
      title: "材质工艺细节",
      src: imageUrl,
      desc: "突出表面质感、材质纹理和工艺处理",
      imageClass: "visual-photo-fabric",
      notes: [
        ["材质纹理", "note-fabric"],
        ["触感表现", "note-drape"],
        ["工艺细节", "note-hem"],
      ],
    },
    {
      title: "背面与规格信息",
      src: imageUrl,
      desc: "补充背面、接口、规格尺寸和使用触点",
      imageClass: "visual-photo-back",
      notes: [
        ["背面信息", "note-zipper"],
        ["使用触点", "note-sleeve"],
        ["规格参考", "note-shape"],
      ],
    },
  ];
  const activePanel = visualPanels[activeVisual];
  const labels = [
    ["主体轮廓", "label-waist"],
    ["核心卖点", "label-neckline"],
    ["材质细节", "label-fabric"],
    ["功能结构", "label-sleeve"],
    ["边缘做工", "label-zipper"],
    ["规格参考", "label-shape"],
  ];

  function switchVisual(delta) {
    setActiveVisual((current) => (current + delta + visualPanels.length) % visualPanels.length);
  }

  return (
    <main className="site-page">
      <header className="site-nav">
        <a href={routeHref()} className="site-back"><i className="ri-arrow-left-line" />返回工作台</a>
        <span>临时站点 · /site · {generatedAt}</span>
      </header>

      <section className="site-hero">
        <div className="site-hero-copy">
          <p className="eyebrow">Retail Detail Preview</p>
          <h1>{form.productName}</h1>
          <p>{heroClaim}</p>
          <div className="site-hero-actions">
            <a href="#buy" className="site-primary">立即查看</a>
            <a href={routeHref("detail/")} className="site-secondary">电商详情页</a>
            <a href={routeHref("xhs/")} className="site-secondary">小红书种草图</a>
            <a href={routeHref()} className="site-secondary">重新生成</a>
          </div>
        </div>
        <figure className="site-hero-media site-switch-media">
          <div className="visual-stage">
            <img className={`visual-image ${activePanel.imageClass}`} src={activePanel.src} alt={`${form.productName}${activePanel.title}`} />
            <div className="visual-copy">
              <span>{activePanel.title}</span>
              <b>{activePanel.desc}</b>
            </div>
            {activePanel.notes.map(([note, className]) => (
              <em className={`visual-note ${className}`} key={note}>{note}</em>
            ))}
          </div>
          <div className="visual-controls">
            <button type="button" onClick={(event) => {
              event.stopPropagation();
              switchVisual(-1);
            }} aria-label="上一个细节页"><i className="ri-arrow-left-s-line" /></button>
            <strong>{activeVisual + 1} / {visualPanels.length}</strong>
            <button type="button" onClick={(event) => {
              event.stopPropagation();
              switchVisual(1);
            }} aria-label="下一个细节页"><i className="ri-arrow-right-s-line" /></button>
          </div>
          <div className="visual-thumbs">
            {visualPanels.map((panel, index) => (
              <button
                type="button"
                className={activeVisual === index ? "active" : ""}
                key={panel.title}
                onClick={() => setActiveVisual(index)}
              >
                {panel.title}
              </button>
            ))}
          </div>
          <figcaption>{form.brandName} · {tone} · {form.priceBand}</figcaption>
        </figure>
      </section>

      <section className="site-strip" id="buy">
        <div>
          <span>品牌</span>
          <strong>{form.brandName}</strong>
        </div>
        <div>
          <span>渠道</span>
          <strong>{form.channel}</strong>
        </div>
        <div>
          <span>价格带</span>
          <strong>{form.priceBand}</strong>
        </div>
        <button>加入详情页</button>
      </section>

      <section className="site-section">
        <div className="site-section-head">
          <p className="eyebrow">Product Proof</p>
          <h2>把购买理由讲清楚</h2>
        </div>
        <div className="site-feature-grid">
          {features.map((feature, index) => (
            <article key={feature}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{feature}</h3>
              <p>{output.copy.bullets[index] || `把“${feature}”翻译成用户能感知的收益，减少下单前的犹豫。`}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-story">
        <div>
          <p className="eyebrow">Detail Page Structure</p>
          <h2>{output.copy.title}</h2>
        </div>
        <div className="site-story-list">
          {output.copy.sections.map((section) => (
            <article key={section.title}>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-callout-section">
        <div className="site-section-head">
          <p className="eyebrow">Product Detail Callouts</p>
          <h2>通用商品细节标注</h2>
        </div>
        <figure className="callout-board">
          <img src={calloutImage} alt={`${form.productName}通用细节标注`} />
          {labels.map(([label, className]) => (
            <span className={`detail-label ${className}`} key={label}>{label}</span>
          ))}
        </figure>
      </section>

      <section className="site-proof">
        {output.score.cards.slice(0, 3).map(([title, body]) => (
          <div key={title}>
            <b>{title}</b>
            <p>{body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

function DetailPage() {
  const draft = readSiteDraft();
  const { form, output, imageUrl, tone } = draft;
  const features = splitFeatures(form.features);

  return (
    <main className="detail-page">
      <header className="site-nav">
        <a href={routeHref("site/")} className="site-back"><i className="ri-arrow-left-line" />返回临时站</a>
        <span>电商详情页 · {form.brandName}</span>
      </header>
      <section className="detail-hero">
        <div>
          <p className="eyebrow">Ecommerce Detail Page</p>
          <h1>{form.productName}</h1>
          <p>{output.copy.hero}</p>
          <div className="detail-price">
            <strong>{form.priceBand}</strong>
            <span>{tone} · {form.channel}</span>
          </div>
        </div>
        <img src={imageUrl} alt={`${form.productName}商品主图`} />
      </section>

      <section className="detail-band">
        {features.slice(0, 4).map((feature) => <span key={feature}>{feature}</span>)}
      </section>

      <section className="detail-modules">
        <article className="detail-image-module">
          <img src={imageUrl} alt={`${form.productName}商品细节`} />
        </article>
        <div className="detail-copy-stack">
          {output.copy.sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-grid">
        {output.sellpoint.cards.slice(0, 4).map(([title, body]) => (
          <article key={title}>
            <b>{title}</b>
            <p>{body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

function XhsPage() {
  const draft = readSiteDraft();
  const { form, output, imageUrl } = draft;
  const features = splitFeatures(form.features);
  const cards = [
    ["第一眼先看这个", output.copy.hero, imageUrl],
    [features[0] || "核心卖点", output.copy.bullets[0] || "把商品最强卖点翻译成用户能感知的购买理由。", imageUrl],
    [features[1] || "细节决定下单", output.copy.bullets[1] || "把材质、结构、规格和使用场景讲清楚。", imageUrl],
  ];

  return (
    <main className="xhs-page">
      <header className="site-nav">
        <a href={routeHref("site/")} className="site-back"><i className="ri-arrow-left-line" />返回临时站</a>
        <span>小红书种草图 · {form.brandName}</span>
      </header>
      <section className="xhs-board">
        {cards.map(([title, body, src], index) => (
          <article className="xhs-card" key={title}>
            <img src={src} alt={`${form.productName}${title}`} />
            <div>
              <span>0{index + 1}</span>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="xhs-caption">
        <h1>{form.productName}</h1>
        <p>{output.copy.hero}</p>
        <div>{output.copy.bullets.slice(0, 4).map((item) => <span key={item}>{item.replace("把“", "").replace("”改成可感知收益：", "：")}</span>)}</div>
      </section>
    </main>
  );
}

function Workbench() {
  const [form, setForm] = useState(defaultForm);
  const [sample, setSample] = useState("");
  const [tone, setTone] = useState("专业可信");
  const [activeTab, setActiveTab] = useState("sellpoint");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Idle");
  const [initialized, setInitialized] = useState(false);
  const [output, setOutput] = useState(null);
  const [toast, setToast] = useState("");
  const [preview, setPreview] = useState("");
  const [imageInfo, setImageInfo] = useState(null);
  const [agentSteps, setAgentSteps] = useState(emptyAgentSteps);
  const [image2Status, setImage2Status] = useState("待生成");
  const [image2Error, setImage2Error] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);
  const fileInputRef = useRef(null);

  const stageDone = useMemo(() => Math.floor(progress / 20), [progress]);
  const generatedImageUrl = normalizeGeneratedUrl(generatedImage?.url);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function notify(text) {
    setToast(text);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 1800);
  }

  function initSystem() {
    setInitialized(true);
    setStatus("Ready");
    notify("系统已初始化");
  }

  function fillSample(key) {
    setSample(key);
    if (!key) return;
    setForm((current) => ({ ...current, ...samples[key] }));
    notify("示例已填充");
  }

  function handleImageFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageInfo({
      name: file.name,
      size: file.size,
      type: file.type || "image",
      width: null,
      height: null,
    });
    const probe = new Image();
    probe.onload = () => {
      setImageInfo({
        name: file.name,
        size: file.size,
        type: file.type || "image",
        width: probe.naturalWidth,
        height: probe.naturalHeight,
      });
    };
    probe.src = url;
    setPreview(url);
    notify("产品图已上传并进入生成输入");
  }

  async function generateImage2() {
    setImage2Status("Image2 生成中");
    setImage2Error("");
    setGeneratedImage(null);
    try {
      const response = await fetch("/api/image2/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form, tone, imageInfo }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || payload.boundary || "Image2 生成失败");
      }
      setGeneratedImage(payload);
      setImage2Status("Image2 已生成");
      notify("Image2 主图已生成");
      return payload;
    } catch (error) {
      setImage2Status("Image2 生成失败");
      setImage2Error(error.message || "Image2 生成失败");
      notify("Image2 返回失败，文案结果已保留");
      return null;
    }
  }

  async function runGeneration() {
    if (status === "Running" || status === "Image2") return;
    if (!initialized) {
      setInitialized(true);
    }
    setOutput(null);
    setActiveTab("sellpoint");
    setProgress(0);
    setStatus("Running");
    setImage2Status("等待智能体结果");
    setImage2Error("");
    setGeneratedImage(null);
    setAgentSteps(emptyAgentSteps());

    for (let index = 0; index < agentDefinitions.length; index += 1) {
      const [key] = agentDefinitions[index];
      setActiveTab(key);
      setAgentSteps((steps) =>
        steps.map((step) =>
          step.key === key ? { ...step, status: "running", result: "正在生成结果" } : step
        )
      );
      await wait(260);
      setProgress((index + 1) * 18);
      setAgentSteps((steps) =>
        steps.map((step) =>
          step.key === key ? { ...step, status: "done", result: "结果已生成" } : step
        )
      );
    }

    const nextOutput = buildOutput(form, tone, imageInfo);
    setOutput(nextOutput);
    setActiveTab("copy");
    setProgress(92);
    setStatus("Image2");
    notify("智能体结果已生成，开始请求 Image2");
    const imagePayload = await generateImage2();
    window.localStorage.setItem(siteStorageKey, JSON.stringify(buildSiteDraft(form, tone, nextOutput, imageInfo, imagePayload)));
    setProgress(100);
    setStatus("Done");
  }

  function openTemporarySite() {
    const hasProductInput = Boolean(form.productName.trim() || form.brandName.trim() || form.features.trim());
    const siteForm = hasProductInput ? form : defaultSiteDraft.form;
    const siteTone = hasProductInput ? tone : defaultSiteDraft.tone;
    const siteImageInfo = hasProductInput ? imageInfo : null;
    const currentOutput = hasProductInput ? (output || buildOutput(siteForm, siteTone, siteImageInfo)) : buildOutput(siteForm, siteTone, null);
    window.localStorage.setItem(siteStorageKey, JSON.stringify(buildSiteDraft(siteForm, siteTone, currentOutput, siteImageInfo, hasProductInput ? generatedImage : null)));
    window.location.href = routeHref("site/");
  }

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(markdown(form, tone, output, imageInfo, generatedImage));
      notify("全文已复制");
    } catch {
      notify("浏览器限制复制，请用下载");
    }
  }

  function downloadCopy() {
    const blob = new Blob([markdown(form, tone, output, imageInfo, generatedImage)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${form.productName || "retail-pdp-copy"}-详情页文案.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify("文案已下载");
  }

  function resetApp() {
    setProgress(0);
    setStatus("Idle");
    setInitialized(false);
    setOutput(null);
    setActiveTab("sellpoint");
    setImageInfo(null);
    setPreview("");
    setAgentSteps(emptyAgentSteps());
    setImage2Status("待生成");
    setImage2Error("");
    setGeneratedImage(null);
    notify("已重置");
  }

  function renderResult() {
    if (!output) {
      return (
        <div className="output-empty">
          <i className="ri-file-list-3-line" />
          <h3>等待生成</h3>
          <p>初始化系统并填写商品信息后，这里会显示各智能体的产出。</p>
        </div>
      );
    }

    const data = output[activeTab] || output.score || output.copy;
    if (activeTab === "copy") {
      return (
        <div className="output-section">
          <div className="copy-title">
            <strong>{data.subtitle}</strong>
            <h3>{data.title}</h3>
          </div>
          <div className="copy-block">
            <b>首屏主文案</b>
            <p>{data.hero}</p>
          </div>
          {data.sections.map((section) => (
            <div className="copy-block" key={section.title}>
              <b>{section.title}</b>
              <p>{section.body}</p>
            </div>
          ))}
          <div className="copy-block">
            <b>卖点改写清单</b>
            <ul>{data.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="copy-block">
            <b>结尾承接</b>
            <p>{data.close}</p>
          </div>
        </div>
      );
    }

    if (activeTab === "score") {
      const scoreData = data.score;
      return (
        <div className="output-section score-output">
          <div className="copy-title">
            <strong>电商数据评分</strong>
            <h3>{data.title}</h3>
          </div>
          <div className="score-hero">
            <div>
              <strong>爆款概率</strong>
              <h3>{scoreData.probability}</h3>
              <p>{scoreData.level}</p>
            </div>
            <div className="score-ring" style={{ "--score": `${scoreData.score}%` }}>
              <span>{scoreData.score}</span>
            </div>
          </div>
          <div className="metric-grid">
            {scoreData.metrics.map(([label, value]) => (
              <div className="metric-card" key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <div className="insight-grid">
            {data.cards.map(([title, body]) => (
              <div className="insight-card" key={title}>
                <b>{title}</b>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="badge-row">{data.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>
        </div>
      );
    }

    return (
      <div className="output-section">
        <div className="copy-title">
          <strong>{activeTab}</strong>
          <h3>{data.title}</h3>
        </div>
        <div className="insight-grid">
          {data.cards.map(([title, body]) => (
            <div className="insight-card" key={title}>
              <b>{title}</b>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className="badge-row">{data.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <span className="brand-mark"><i className="ri-store-2-line" /></span>
          <div>
            <h1>零售详情页文案生成系统</h1>
            <p>多智能体协作工作台 · 商品卖点 · 人群洞察 · 爆款评分 · 详情页结构</p>
          </div>
        </div>
        <div className="top-actions">
          <button className="ghost-button" onClick={() => notify("快照已保存到当前会话")}><i className="ri-archive-line" /><span>保存快照</span></button>
          <button className="ghost-button image-entry-button" onClick={openTemporarySite}>
            <img src={generatedImageUrl || assetHref("generated/image2-1782386965106-wide.png")} alt="临时站点图片入口" />
            <span>图片入口</span>
          </button>
          <button className="primary-button" onClick={runGeneration} disabled={status === "Running" || status === "Image2"}><i className="ri-sparkling-2-line" /><span>开始生成</span></button>
        </div>
      </header>

      <main className="workspace">
        <aside className="panel config-panel" aria-label="系统配置">
          <section className="panel-head">
            <div>
              <p className="eyebrow">System Config</p>
              <h2>系统配置</h2>
            </div>
            <span className="status-pill live">{initialized ? "Ready" : "Standby"}</span>
          </section>

          <div className="agent-list">
            {agentDefinitions.map(([key, icon, label]) => (
              <button
                className={`agent-row ${activeTab === key ? "active" : ""}`}
                key={`${key}-${label}`}
                onClick={() => setActiveTab(key)}
              >
                <i className={icon} />
                <span>{label}</span>
                <strong>ON</strong>
              </button>
            ))}
          </div>

          <div className="field-stack">
            <label>
              <span>推理模型</span>
              <select value={form.reasonModel} onChange={(event) => update("reasonModel", event.target.value)}>
                <option>gpt-5.5-retail</option>
                <option>gpt-5.5-commerce-reasoner</option>
                <option>gpt-5.5-copy-chief</option>
              </select>
            </label>
            <label>
              <span>视觉模型</span>
              <select value={form.visionModel} onChange={(event) => update("visionModel", event.target.value)}>
                <option>Image2 Retail Vision</option>
                <option>Image2 商品图识别</option>
                <option>Image2 详情页主图分析</option>
              </select>
            </label>
            <label>
              <span>详情页模板</span>
              <select value={form.template} onChange={(event) => update("template", event.target.value)}>
                <option value="tmall">天猫旗舰店型</option>
                <option value="douyin">抖音货架电商型</option>
                <option value="xiaohongshu">小红书种草型</option>
                <option value="amazon">Amazon A+ 型</option>
              </select>
            </label>
          </div>

          <div className="architecture">
            <div className="arch-title"><i className="ri-node-tree" /><span>系统架构配置</span></div>
            <div className="flow-map">
              <span>图片识别</span><i className="ri-arrow-right-line" /><span>卖点拆解</span><i className="ri-arrow-right-line" /><span>爆款评分</span><i className="ri-arrow-right-line" /><span>详情页生成</span>
            </div>
          </div>

          <button className="wide-button" onClick={initSystem}><i className="ri-rocket-2-line" /><span>初始化系统</span></button>
          <div className="mini-log">
            {initialized ? `已初始化：${form.reasonModel} + ${form.visionModel}，当前模板为${templateMap[form.template].name}` : "系统待初始化"}
          </div>
        </aside>

        <section className="panel input-panel" aria-label="商品信息输入">
          <section className="panel-head">
            <div>
              <p className="eyebrow">Product Input</p>
              <h2>产品信息输入</h2>
            </div>
            <span className="status-pill">填写中</span>
          </section>

          <div className="quick-box">
            <label>
              <span><i className="ri-flashlight-line" /> 快速加载示例</span>
              <select value={sample} onChange={(event) => fillSample(event.target.value)}>
                <option value="">请选择零售品类</option>
                <option value="skincare">高端抗老面霜</option>
                <option value="coffee">即饮冷萃咖啡</option>
                <option value="shoe">城市通勤跑鞋</option>
                <option value="appliance">迷你洗烘一体机</option>
                <option value="womenwear">女装通勤连衣裙</option>
                <option value="menswear">男装凉感衬衫</option>
                <option value="snack">低卡鸡胸肉零食</option>
                <option value="home">家纺四件套</option>
                <option value="motherbaby">母婴辅食碗</option>
                <option value="pet">宠物饮水机</option>
                <option value="jewelry">饰品锁骨链</option>
                <option value="luggage">前开仓登机箱</option>
                <option value="digital">磁吸快充移动电源</option>
              </select>
            </label>
          </div>

          <div className="form-grid">
            <label>
              <span>产品名称</span>
              <input value={form.productName} onChange={(event) => update("productName", event.target.value)} placeholder="例如：曜石修护抗老面霜" />
            </label>
            <label>
              <span>品牌</span>
              <input value={form.brandName} onChange={(event) => update("brandName", event.target.value)} placeholder="例如：鹿森研" />
            </label>
            <label className="wide">
              <span>产品卖点</span>
              <textarea value={form.features} onChange={(event) => update("features", event.target.value)} placeholder="例如：多肽复配、夜间修护、敏感肌可用、轻盈不黏" />
            </label>
            <label className="wide">
              <span>目标人群</span>
              <textarea value={form.audience} onChange={(event) => update("audience", event.target.value)} placeholder="例如：25-40 岁熬夜通勤女性，重视成分、肤感和复购体验" />
            </label>
            <label>
              <span>价格带</span>
              <input value={form.priceBand} onChange={(event) => update("priceBand", event.target.value)} placeholder="例如：299-399 元" />
            </label>
            <label>
              <span>主渠道</span>
              <select value={form.channel} onChange={(event) => update("channel", event.target.value)}>
                <option>天猫 / 京东</option>
                <option>抖音电商</option>
                <option>小红书店铺</option>
                <option>Amazon / Shopify</option>
              </select>
            </label>
          </div>

          <div
            className={`upload-card ${preview ? "has-file" : ""}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleImageFile(event.dataTransfer.files?.[0]);
            }}
          >
            <input
              ref={fileInputRef}
              className="upload-input"
              type="file"
              accept="image/*"
              onChange={(event) => {
                handleImageFile(event.target.files?.[0]);
              }}
            />
            {!preview ? (
              <div className="upload-empty">
                <i className="ri-image-add-line" />
                <strong>上传产品图</strong>
                <button type="button" className="upload-button" onClick={(event) => {
                  event.stopPropagation();
                  fileInputRef.current?.click();
                }}>
                  <i className="ri-upload-cloud-2-line" />
                  选择图片文件
                </button>
                <span>也可以把图片拖进来，用于视觉识别、风格提炼和详情页首屏判断</span>
              </div>
            ) : (
              <div className="uploaded-product">
                <img src={preview} alt="已上传商品图" />
                <div className="image-meta">
                  <strong>{imageInfo?.name || "产品图已上传"}</strong>
                  <span>{imageInfo ? `${imageInfo.width} x ${imageInfo.height} · ${Math.max(1, Math.round(imageInfo.size / 1024))} KB` : "正在读取图片信息"}</span>
                </div>
                <button type="button" className="replace-image-button" onClick={(event) => {
                  event.stopPropagation();
                  fileInputRef.current?.click();
                }}>
                  <i className="ri-image-edit-line" />
                  更换图片
                </button>
              </div>
            )}
          </div>

          <div className="control-strip">
            <div>
              <span>文案语气</span>
              <div className="segmented">
                {["专业可信", "种草口吻", "高端克制"].map((item) => (
                  <button className={tone === item ? "selected" : ""} key={item} onClick={() => setTone(item)}>{item}</button>
                ))}
              </div>
            </div>
            <div>
              <span>输出密度</span>
              <input type="range" min="1" max="3" value={form.density} onChange={(event) => update("density", event.target.value)} />
            </div>
          </div>
        </section>

        <section className="right-stack">
          <section className="panel status-panel" aria-label="生成状态">
            <section className="panel-head compact">
              <div>
                <p className="eyebrow">Generation</p>
                <h2>生成状态</h2>
              </div>
              <span className={`status-pill ${status === "Idle" ? "idle" : "live"}`}>{status}</span>
            </section>
            <div className="progress-box">
              <div className="progress-meta"><span>智能体工作进度</span><strong>{progress}%</strong></div>
              <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>
              <div className="stage-grid">
                {["识别", "洞察", "撰写", "检查", "出图"].map((item, index) => <span className={stageDone > index ? "done" : ""} key={item}>{item}</span>)}
              </div>
            </div>
            <div className="agent-workflow">
              {agentSteps.map((step) => (
                <button
                  className={`agent-step ${step.status}`}
                  key={step.key}
                  onClick={() => setActiveTab(step.key)}
                >
                  <i className={step.icon} />
                  <span>
                    <b>{step.label}</b>
                    <small>{step.task}</small>
                  </span>
                  <em>{step.status === "done" ? "已完成" : step.status === "running" ? "生成中" : "待处理"}</em>
                </button>
              ))}
            </div>
          </section>

          <section className="panel result-panel" aria-label="智能体工作成果">
            <section className="panel-head compact">
              <div>
                <p className="eyebrow">Agent Output</p>
                <h2>智能体工作成果</h2>
              </div>
              <button className="icon-button" aria-label="重置" onClick={resetApp}><i className="ri-refresh-line" /></button>
            </section>

            <section className={`image2-card ${generatedImage ? "ready" : image2Error ? "error" : ""}`}>
              <div>
                <p className="eyebrow">Image2 Output</p>
                <h3>Image2 高清主图</h3>
                <span>{image2Status}</span>
                {image2Error ? <small>{image2Error}</small> : null}
              </div>
              {generatedImageUrl ? (
                <a href={generatedImageUrl} target="_blank" rel="noreferrer">
                  <img src={generatedImageUrl} alt="Image2 生成商品主图" />
                </a>
              ) : (
                <div className="image2-placeholder"><i className="ri-image-2-line" /></div>
              )}
            </section>

            <nav className="tabs" aria-label="结果切换">
              {[
                ["sellpoint", "ri-search-eye-line", "卖点分析"],
                ["crowd", "ri-group-line", "人群分析"],
                ["copy", "ri-file-text-line", "完整文案"],
                ["score", "ri-fire-line", "爆款评分"],
                ["optimize", "ri-bar-chart-box-line", "转化优化"],
              ].map(([key, icon, label]) => (
                <button className={activeTab === key ? "active" : ""} key={key} onClick={() => setActiveTab(key)}><i className={icon} />{label}</button>
              ))}
            </nav>

            <div className="download-band">
              <button className="download-button" onClick={downloadCopy}><i className="ri-download-2-line" />下载文案</button>
              <button className="ghost-on-pink image-link-action" onClick={openTemporarySite}>
                <img src={generatedImageUrl || assetHref("generated/image2-1782386965106-wide.png")} alt="图片入口" />
                图片入口
              </button>
              <button className="ghost-on-pink" onClick={copyAll}><i className="ri-file-copy-line" />复制全文</button>
            </div>

            <article className="output-card">{renderResult()}</article>
          </section>
        </section>
      </main>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}

export function App() {
  const routePath = currentRoutePath();
  if (routePath === "/site") return <TemporarySite />;
  if (routePath === "/detail") return <DetailPage />;
  if (routePath === "/xhs") return <XhsPage />;
  return <Workbench />;
}
