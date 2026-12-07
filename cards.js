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
  date: "2026-12-07",
  edition: "示例特辑 · AI 历史名场面",
  note: "这是演示卡池。正式使用时把 date 改成当天，today 换成当日 5-6 条要闻的 id。",

  today: ["h01", "h03", "h05", "h09", "h12", "h16"],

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
    }
  ]
};
