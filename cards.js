/* ============================================================
   AI 日报 · 卡牌 —— 每日卡池数据
   ------------------------------------------------------------
   每天只需要改这个文件：
   1. date      当天日期（YYYY-MM-DD）
   2. edition   当期标题，例如「第 012 期 · 模型混战」
   3. today     今天卡包里要开的卡 id（建议 5-6 张）
   4. cards     卡牌库（历史卡一直保留，图鉴会越攒越厚）

   卡牌字段：
     id        唯一编号，建议「日期-序号」，如 "20261208-01"
     title     事件标题
     faction   公司 / 机构 / 阵营
     category  模型发布 / 开源 / 应用 / 硬件 / 政策 / 事件 / 具身智能 / 多模态 / 研究 / 融资
     rarity    稀有度：N / R / SR / SSR
     date      事件日期
     number    一张卡只放一个最有冲击力的数字
     why       一句话「为什么重要」（30 字以内最好）
   ============================================================ */

window.AI_DAILY_DECK = {
  date: "2026-12-08",
  edition: "第 001 期 · Agent 互联日",
  note: "每日更新：date / edition / today 换成当天，cards 只增不删。",

  today: ["20261208-01", "20261208-02", "20261208-03", "20261208-04", "20261208-05", "20261208-06", "20261208-07", "20261208-08"],

  cards: [
    {
      id: "h01",
      title: "ChatGPT 发布",
      faction: "OpenAI",
      category: "应用",
      rarity: "SSR",
      date: "2022-11-30",
      number: "60 天 1 亿用户",
      why: "大模型第一次以产品形态走进大众生活。"
    },
    {
      id: "h02",
      title: "GPT-4 发布",
      faction: "OpenAI",
      category: "模型发布",
      rarity: "SSR",
      date: "2023-03-14",
      number: "多模态 + 考试前 10%",
      why: "大模型从聊天工具升级为通用推理引擎。"
    },
    {
      id: "h03",
      title: "DeepSeek-R1 开源",
      faction: "深度求索",
      category: "开源",
      rarity: "SSR",
      date: "2025-01-20",
      number: "推理成本降一个数量级",
      why: "开源推理模型把「思考」的价格打了下来。"
    },
    {
      id: "h04",
      title: "EU AI Act 通过",
      faction: "欧盟",
      category: "政策",
      rarity: "SSR",
      date: "2024-03-13",
      number: "全球首部全面 AI 法案",
      why: "监管框架开始真正落地。"
    },
    {
      id: "h05",
      title: "Claude 3.5 Sonnet 发布",
      faction: "Anthropic",
      category: "模型发布",
      rarity: "SR",
      date: "2024-06-20",
      number: "编程榜登顶",
      why: "代码与长文场景的标杆模型。"
    },
    {
      id: "h06",
      title: "Llama 3 开源",
      faction: "Meta",
      category: "开源",
      rarity: "SR",
      date: "2024-04-18",
      number: "8B / 70B 双版本",
      why: "开源生态最重要的底座之一。"
    },
    {
      id: "h07",
      title: "Sora 亮相",
      faction: "OpenAI",
      category: "多模态",
      rarity: "SR",
      date: "2024-02-15",
      number: "60 秒文生视频",
      why: "视频生成进入「世界模型」叙事。"
    },
    {
      id: "h08",
      title: "Gemini 1.5 Pro 发布",
      faction: "Google",
      category: "模型发布",
      rarity: "SR",
      date: "2024-02-15",
      number: "100 万 token 上下文",
      why: "长上下文竞赛正式开跑。"
    },
    {
      id: "h09",
      title: "英伟达市值破 3 万亿",
      faction: "英伟达",
      category: "硬件",
      rarity: "SR",
      date: "2024-06-05",
      number: "$3,000,000,000,000",
      why: "算力成为 AI 时代的石油。"
    },
    {
      id: "h10",
      title: "Stable Diffusion 开源",
      faction: "Stability AI",
      category: "开源",
      rarity: "SR",
      date: "2022-08-22",
      number: "消费级显卡可跑",
      why: "文生图从实验室走进个人电脑。"
    },
    {
      id: "h11",
      title: "通义千问 Qwen 开源",
      faction: "阿里",
      category: "开源",
      rarity: "SR",
      date: "2023-08-03",
      number: "全尺寸开源",
      why: "国产开源模型进入第一梯队。"
    },
    {
      id: "h12",
      title: "文心一言发布",
      faction: "百度",
      category: "模型发布",
      rarity: "R",
      date: "2023-03-16",
      number: "国内首个大厂对话模型",
      why: "国产大模型竞赛正式开场。"
    },
    {
      id: "h13",
      title: "智谱 GLM-4 发布",
      faction: "智谱 AI",
      category: "模型发布",
      rarity: "R",
      date: "2024-01-16",
      number: "中文能力对标 GPT-4",
      why: "国产基座模型持续追赶。"
    },
    {
      id: "h14",
      title: "OpenAI「宫斗」",
      faction: "OpenAI",
      category: "事件",
      rarity: "SR",
      date: "2023-11-17",
      number: "5 天 3 任 CEO",
      why: "AI 公司治理第一次进入公众视野。"
    },
    {
      id: "h15",
      title: "Figure 01 接入 GPT",
      faction: "Figure",
      category: "具身智能",
      rarity: "R",
      date: "2024-03-13",
      number: "端到端对话操作",
      why: "大模型第一次「住进」机器人身体。"
    },
    {
      id: "h16",
      title: "Apple Intelligence 发布",
      faction: "苹果",
      category: "应用",
      rarity: "R",
      date: "2024-06-10",
      number: "端侧 + 私有云",
      why: "手机厂商的 AI 入口之战开打。"
    },
    {
      id: "h17",
      title: "Blackwell 架构发布",
      faction: "英伟达",
      category: "硬件",
      rarity: "SR",
      date: "2024-03-18",
      number: "GB200",
      why: "下一代算力平台定调。"
    },
    {
      id: "h18",
      title: "Midjourney V6 发布",
      faction: "Midjourney",
      category: "应用",
      rarity: "R",
      date: "2023-12-21",
      number: "照片级质感",
      why: "图像生成的审美标杆。"
    },
    {
      id: "20261208-01",
      title: "雷可扬：从多智能体到企业现场",
      faction: "大衍千机",
      category: "事件",
      rarity: "N",
      date: "2026-12-08",
      number: "50 个 AI 买家 · 9 轮改稿",
      why: "成都 OPC 样本：技术之外还有市场关。"
    },
    {
      id: "20261208-02",
      title: "讯飞医疗 XONE 登顶哈佛 ReXrank",
      faction: "科大讯飞",
      category: "研究",
      rarity: "SR",
      date: "2026-12-08",
      number: "1 万例盲测 · 四项第一",
      why: "国产医疗影像模型在国际盲测中登顶。"
    },
    {
      id: "20261208-03",
      title: "四大厂联手打通 AI Agent 互操作",
      faction: "英伟达 · 微软 · OpenAI · Notion",
      category: "事件",
      rarity: "SSR",
      date: "2026-12-08",
      number: "4 家联手 · 1 套标准",
      why: "Agent 的技能与插件可跨平台复用。"
    },
    {
      id: "20261208-04",
      title: "DoorDash 联手 Instinct：AI 代下单",
      faction: "DoorDash · Instinct",
      category: "应用",
      rarity: "R",
      date: "2026-12-08",
      number: "一条短信即可下单",
      why: "Agent 从聊天界面走进真实履约。"
    },
    {
      id: "20261208-05",
      title: "中国电信发布 285B 模型 Xing4.1",
      faction: "中国电信",
      category: "模型发布",
      rarity: "SR",
      date: "2026-12-08",
      number: "2850 亿参数 · 170 亿激活",
      why: "运营商级大模型杀入百万上下文赛道。"
    },
    {
      id: "20261208-06",
      title: "Suno 拟推 AI 音乐「人类参与」标签",
      faction: "Suno",
      category: "政策",
      rarity: "R",
      date: "2026-12-08",
      number: "「人类参与」标签",
      why: "平台开始标注 AI 音乐的创作含量。"
    },
    {
      id: "20261208-07",
      title: "WorkBuddy 日活破 1000 万",
      faction: "腾讯云 · WorkBuddy",
      category: "应用",
      rarity: "SR",
      date: "2026-12-08",
      number: "日均 100 万亿 token",
      why: "Agent 办公产品跑通企业核心流程。"
    },
    {
      id: "20261208-08",
      title: "capibala160：腾讯云 AI 校园大使",
      faction: "腾讯云",
      category: "事件",
      rarity: "N",
      date: "2026-12-08",
      number: "11/27 正式入选",
      why: "以校园大使身份连接腾讯云 AI 与同学。"
    }
  ]
};
