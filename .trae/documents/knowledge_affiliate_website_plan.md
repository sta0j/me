# 知识分享与交易所返佣网站实施计划

## Summary

本计划用于从零建设一个“知识分享引流 + 多交易所返佣变现”的内容官网。首版聚焦内容官网、学习路径、交易所返佣入口、交易所对比、风险提示与返佣披露，不在首版实现实时快讯、Telegram Bot、用户体系和后台管理，但会在信息架构、数据模型、路由、组件和事件命名上预留扩展空间。

用户已确认的关键要求：

- 目标用户：新手和进阶用户兼顾。
- 首版范围：内容官网。
- 返佣范围：多交易所返佣。
- 品牌素材：先使用占位品牌、占位 Logo 和中性视觉系统。
- 扩展要求：保留后续增加内容和功能的空间，包括实时快讯、Telegram Bot 推送、用户体系、内容后台等。
- 首页风格：简洁大气、有动效，参考大牌网站的极简首屏和人性化交互。
- 首页结构：打开后不展示传统“很多按钮”的标题栏，而是用最少按钮、极简宣传语和清晰分流引导用户找到内容。

研究依据：

- NN/g 的可用性启发式强调界面应减少无关信息、使用用户真实语言、让用户识别而不是记忆，并提供必要帮助信息。
- NN/g 关于链接扫描的研究指出，用户常通过链接或列表前两个词判断信息气味，因此导航、卡片和 CTA 文案应避免空泛表达。
- Apple、Stripe、Coinbase 等大牌网站常用单一核心价值主张、少量 CTA、强信任模块和渐进式信息披露来降低认知负担。
- Kraken Learn 与 Coinbase Learn 等加密教育页面通常按主题、路径和风险提示组织内容。
- SEC、FTC、Google Ads 等公开规则说明，加密内容、联盟推广、背书披露、广告投放和风险提示都需要清楚、显著、可核验。

参考来源：

- https://www.nngroup.com/articles/ten-usability-heuristics/
- https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/
- https://www.apple.com/
- https://stripe.com/
- https://www.coinbase.com/
- https://www.kraken.com/learn
- https://www.coinbase.com/learn/crypto-basics
- https://www.sec.gov/resources-for-investors/investor-alerts-bulletins/exercise-caution-crypto-asset-securities-investor-alert
- https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers
- https://support.google.com/adspolicy/answer/7648803

## Current State Analysis

所选文件夹当前没有可识别的现有网站项目结构，也没有 `.trae` 计划目录。因此本计划按新项目建设处理，不依赖已有代码、路由、组件、样式系统或内容模型。

当前最重要的产品约束是：网站既要做知识分享，又要做交易所返佣变现。如果首屏或导航过度突出交易所注册链接，用户容易把网站理解为低质量导流站；如果只做教育内容而缺少清晰返佣入口，则变现路径不明确。因此首版需要把“教育可信度”和“返佣转化”分层处理：首屏先建立价值主张和用户分流，交易所返佣作为被解释、被披露、可比较的功能模块出现。

目标用户同时包含零基础用户和进阶用户。新手需要低门槛路径、术语解释、安全提示和少量按钮；进阶用户需要交易所对比、费率/返佣结构、产品支持、风险边界和快速跳转。因此信息架构必须同时支持“路径式学习”和“主题式检索”。

首版是内容官网，不应过早建设复杂用户体系、后台、实时快讯或 Telegram Bot。为了避免后续重构，首版仍需要采用结构化内容、可配置返佣链接、可扩展事件类型、可复用卡片组件和明确内容状态字段。

## Proposed Changes

### 1. 项目技术栈

建议从零创建一个静态优先、内容驱动的网站项目。

推荐技术选择：

- 框架：`Next.js` App Router。
- 语言：`TypeScript`。
- 样式：`Tailwind CSS` 加设计 token。
- 内容：`MDX` 用于文章，`JSON` 或 `YAML` 用于交易所、返佣、术语、FAQ 等结构化数据。
- 动效：轻量 CSS 动效和必要的 `Framer Motion`，只用于首屏进入、卡片浮现、分流切换、对比表展开等低干扰交互。
- 搜索：首版使用本地静态索引，后续可替换为 Algolia、Meilisearch 或数据库搜索。
- 埋点：先封装统一事件函数，不绑定具体供应商；后续可接 Google Analytics、Plausible、PostHog 或自建数据管道。

选择原因：

- 内容官网需要 SEO、加载速度和良好的移动端体验。
- 多交易所返佣信息会频繁变更，必须配置化，不能硬编码在页面组件里。
- 后续快讯、Telegram Bot、用户体系和后台都可以围绕同一批结构化内容模型扩展。

### 2. 建议目录结构

如果执行阶段从零创建项目，建议使用以下目录结构：

```text
app/
  page.tsx
  layout.tsx
  globals.css
  learn/page.tsx
  beginners/page.tsx
  advanced/page.tsx
  exchanges/page.tsx
  exchanges/[slug]/page.tsx
  compare/page.tsx
  glossary/page.tsx
  glossary/[slug]/page.tsx
  articles/[slug]/page.tsx
  risk-disclosure/page.tsx
  affiliate-disclosure/page.tsx
  about/page.tsx
  contact/page.tsx
  not-found.tsx

components/
  site/Header.tsx
  site/Footer.tsx
  home/Hero.tsx
  home/UserIntentSwitch.tsx
  home/FeaturedExchanges.tsx
  home/LearningPathPreview.tsx
  home/TrustAndDisclosure.tsx
  learn/LearningPathCard.tsx
  learn/TopicCard.tsx
  exchanges/ExchangeCard.tsx
  exchanges/ExchangeCompareTable.tsx
  exchanges/AffiliateCta.tsx
  disclosures/AffiliateDisclosure.tsx
  disclosures/RiskNotice.tsx
  common/Button.tsx
  common/Card.tsx
  common/Tag.tsx
  common/Section.tsx

content/
  articles/
    example-beginner.mdx
    example-advanced.mdx
  exchanges/exchanges.json
  affiliate-links/affiliate-links.json
  glossary/glossary.json
  faqs/faqs.json
  news/news-placeholder.json

lib/
  content.ts
  exchanges.ts
  affiliate-links.ts
  disclosures.ts
  analytics.ts
  seo.ts
  routes.ts

types/
  content.ts
  exchange.ts
  affiliate.ts
  analytics.ts
  news.ts
```

### 3. 首页

文件：

- `app/page.tsx`
- `components/home/Hero.tsx`
- `components/home/UserIntentSwitch.tsx`
- `components/home/FeaturedExchanges.tsx`
- `components/home/LearningPathPreview.tsx`
- `components/home/TrustAndDisclosure.tsx`

做什么：

- 构建极简首屏，不使用传统密集导航。
- 首屏只展示一句核心宣传语、一个简短副标题、两个主要按钮和一个短披露文案。
- 使用用户分流模块帮助新手、进阶用户和只想对比交易所的用户快速进入对应路径。
- 在首屏下方展示学习路径、精选交易所、信任说明和 FAQ。

为什么：

- 用户希望打开网站后看到的是最少按钮和极简宣传语，而不是复杂标题栏。
- 新手需要降低认知负担，进阶用户需要快速进入对比和返佣信息。
- 返佣网站需要先建立信任，再进行转化。

怎么做：

- Hero 标题建议使用占位文案：`先学懂加密交易，再选择适合你的交易所返佣入口`。
- 副标题建议：`面向新手和进阶用户，提供加密基础、交易所对比、返佣说明与风险提示。`
- 主 CTA：`新手从这里开始`，跳转 `app/beginners/page.tsx`。
- 次 CTA：`比较交易所返佣`，跳转 `app/compare/page.tsx`。
- 首屏短披露：`部分链接可能为合作返佣链接，内容不构成投资建议。`
- 动效只用于首屏文字渐入、CTA 轻微 hover、卡片进入视口时浮现，避免复杂背景干扰阅读。

### 4. 顶部导航与移动端导航

文件：

- `components/site/Header.tsx`
- `components/site/Footer.tsx`
- `lib/routes.ts`

做什么：

- 桌面端导航保持少量入口。
- 移动端底部或折叠菜单保持路径清晰。
- 页脚承载合规、披露、风险、联系和关于页面入口。

为什么：

- 用户明确不希望首页一打开就是传统“很多按钮”的标题栏。
- 极简导航可以减少新手的选择压力。
- 合规和信任页面仍需全站可访问。

怎么做：

- 桌面端顶部只保留：`新手入门`、`交易所返佣`、`交易所对比`、`学习中心`。
- 桌面端右侧只保留一个重点按钮：`从零开始` 或 `比较返佣`，根据页面上下文切换。
- 移动端导航建议为：`学习`、`返佣`、`对比`、`风险`、`菜单`。
- 页脚包含：`风险提示`、`返佣披露`、`隐私政策`、`关于我们`、`联系合作`。

### 5. 学习中心

文件：

- `app/learn/page.tsx`
- `app/beginners/page.tsx`
- `app/advanced/page.tsx`
- `components/learn/LearningPathCard.tsx`
- `components/learn/TopicCard.tsx`
- `content/articles/*.mdx`
- `lib/content.ts`
- `types/content.ts`

做什么：

- 建立“路径 + 主题”的双入口内容结构。
- 新手路径从概念、安全、交易所选择、现货/合约基础、常见骗局开始。
- 进阶路径从交易成本、返佣机制、Maker/Taker、稳定币、储备证明、资金费率等内容开始。

为什么：

- 新手用户需要一步步学习，而不是一开始面对文章列表。
- 进阶用户需要快速按主题定位内容。
- 这种结构便于后续添加更多内容，不会破坏首版导航。

怎么做：

- `app/learn/page.tsx` 展示路径入口和主题入口。
- `app/beginners/page.tsx` 展示有顺序的新手学习路径。
- `app/advanced/page.tsx` 展示进阶专题索引。
- 每篇文章使用 MDX frontmatter 标注 `title`、`slug`、`audience`、`category`、`tags`、`summary`、`affiliateLinks`、`riskLevel`、`lastReviewed`。

### 6. 文章详情页

文件：

- `app/articles/[slug]/page.tsx`
- `content/articles/*.mdx`
- `components/disclosures/AffiliateDisclosure.tsx`
- `components/disclosures/RiskNotice.tsx`
- `lib/seo.ts`

做什么：

- 渲染教程文章、风险提示、返佣披露和延伸阅读。
- 每篇文章生成唯一 SEO 标题、描述、Open Graph 信息和结构化数据。

为什么：

- 内容文章是 SEO 获客的主要入口。
- 如果文章中出现交易所链接，必须清晰展示返佣披露。
- 高风险主题需要比普通文章更明显的风险说明。

怎么做：

- 根据 frontmatter 中的 `affiliateLinks` 决定是否自动插入 `AffiliateDisclosure`。
- 根据 `riskLevel` 决定是否展示 `RiskNotice`。
- 文章底部展示同主题延伸阅读和相关术语。
- 文章标题和卡片标题前两个词要承载主题，例如 `交易所选择`、`合约风险`、`钱包安全`。

### 7. 交易所返佣列表页

文件：

- `app/exchanges/page.tsx`
- `components/exchanges/ExchangeCard.tsx`
- `components/exchanges/AffiliateCta.tsx`
- `content/exchanges/exchanges.json`
- `content/affiliate-links/affiliate-links.json`
- `lib/exchanges.ts`
- `lib/affiliate-links.ts`
- `types/exchange.ts`
- `types/affiliate.ts`

做什么：

- 展示多个交易所返佣入口、适合人群、产品支持、KYC、地区限制、风险说明和最后核验状态。
- 每个交易所卡片提供 `注册领取返佣` 和 `查看教程` 两个按钮。

为什么：

- 用户确认首版要支持多交易所返佣。
- 交易所信息变化频繁，需要结构化配置。
- 用户在点击返佣链接前需要看到披露和风险提示。

怎么做：

- `ExchangeCard` 从 `exchanges.json` 读取交易所基础资料。
- `AffiliateCta` 从 `affiliate-links.json` 读取链接、启停状态和追踪参数。
- 每个 CTA 附近显示短披露：`合作/返佣链接，内容不构成投资建议。`
- 如果链接禁用，则按钮显示 `暂不可用`，并引导用户查看官方信息或稍后再试。

### 8. 交易所详情页

文件：

- `app/exchanges/[slug]/page.tsx`
- `components/exchanges/AffiliateCta.tsx`
- `components/disclosures/AffiliateDisclosure.tsx`
- `components/disclosures/RiskNotice.tsx`
- `lib/exchanges.ts`

做什么：

- 为每个交易所生成详情页。
- 页面包含概览、返佣说明、注册步骤、费率与交易成本、适合人群、不适合人群、支持产品、安全与风控信息、FAQ、风险提示和替代交易所推荐。

为什么：

- 详情页比列表页更适合承接 SEO 和转化。
- “不适合哪些用户”可以显著提升可信度，避免纯推广感。
- 每个交易所的地区、KYC、活动和费率变化较大，需要独立说明。

怎么做：

- 通过 `slug` 读取交易所数据。
- 页面顶部展示返佣披露。
- 注册步骤使用清单式结构，避免诱导性收益表达。
- 所有费用字段标注 `以交易所官方页面为准` 和 `最后核验状态`。

### 9. 交易所对比页

文件：

- `app/compare/page.tsx`
- `components/exchanges/ExchangeCompareTable.tsx`
- `content/exchanges/exchanges.json`

做什么：

- 提供多交易所横向比较。
- 默认新手模式显示简化字段，进阶模式展示更多字段。

为什么：

- 新手和进阶用户对信息密度的需求不同。
- 对比页是返佣转化的重要页面，但必须避免只堆注册链接。

怎么做：

- 默认字段：`是否适合新手`、`是否支持中文`、`是否需要 KYC`、`现货支持`、`合约支持`、`返佣入口`、`风险提醒`。
- 进阶字段：`Maker/Taker 费率`、`合约费率`、`返佣类型`、`API 支持`、`资产范围`、`出入金方式`、`地区限制`、`活动有效期`。
- 使用切换按钮在 `新手模式` 和 `进阶模式` 之间切换。
- 表格在移动端使用卡片化布局，避免横向滚动过重。

### 10. 术语表

文件：

- `app/glossary/page.tsx`
- `app/glossary/[slug]/page.tsx`
- `content/glossary/glossary.json`

做什么：

- 提供加密货币、交易、链上、Web3 和风险相关术语解释。
- 支持按首字母、主题、难度筛选。

为什么：

- 零基础用户需要频繁查词。
- 术语表有利于 SEO 和站内互链。
- 后续 Telegram Bot 可以复用术语数据做查询回复。

怎么做：

- 每个术语包含 `term`、`slug`、`shortDefinition`、`plainLanguageExplanation`、`category`、`difficulty`、`relatedTerms`。
- 文章中出现关键术语时链接到对应术语页。

### 11. 风险提示页与返佣披露页

文件：

- `app/risk-disclosure/page.tsx`
- `app/affiliate-disclosure/page.tsx`
- `components/disclosures/AffiliateDisclosure.tsx`
- `components/disclosures/RiskNotice.tsx`
- `lib/disclosures.ts`

做什么：

- 建立独立风险提示页面和返佣披露页面。
- 提供全站复用的披露组件和风险提示组件。

为什么：

- 返佣变现必须清楚、显著地披露合作关系。
- 加密资产波动大，用户可能误解内容为投资建议。
- 合规和信任页面可以降低用户疑虑。

怎么做：

- 全站统一披露文案：

```text
本站部分交易所链接可能为合作或返佣链接。用户通过这些链接注册或交易时，本站可能获得佣金。佣金不会改变本站对风险、费用和适用场景的披露。本站内容仅用于知识分享，不构成投资建议、交易建议或收益承诺。加密资产价格波动剧烈，可能导致本金损失。
```

- 高风险内容额外展示：

```text
合约、杠杆、借贷、质押等产品具有更高风险，可能导致快速亏损。请在理解规则和风险后再做决定。
```

- 执行阶段应由法律或合规专业人士最终审查披露、隐私、Cookie、广告和地区限制文案。

### 12. 返佣链接配置与埋点

文件：

- `content/affiliate-links/affiliate-links.json`
- `lib/affiliate-links.ts`
- `lib/analytics.ts`
- `types/affiliate.ts`
- `types/analytics.ts`

做什么：

- 将返佣链接从组件中抽离为配置。
- 统一外链点击事件。
- 支持链接启停、活动参数、页面来源和模块来源。

为什么：

- 多交易所返佣链接会变更。
- 后续需要识别哪个页面、哪个模块带来点击。
- 链接失效时需要安全降级。

怎么做：

- 每条链接包含 `id`、`exchangeSlug`、`url`、`campaign`、`enabled`、`disclosure`、`regionNotes`。
- `AffiliateCta` 点击时调用 `trackAffiliateClick`。
- 事件字段建议包含：`eventName`、`exchangeSlug`、`linkId`、`pagePath`、`placement`、`audience`。
- 首版只实现函数封装和控制台/轻量记录，后续再接具体分析平台。

### 13. 内容数据模型

文件：

- `types/content.ts`
- `types/exchange.ts`
- `types/affiliate.ts`
- `types/news.ts`
- `content/articles/*.mdx`
- `content/exchanges/exchanges.json`
- `content/glossary/glossary.json`
- `content/faqs/faqs.json`
- `content/news/news-placeholder.json`

做什么：

- 定义文章、交易所、返佣链接、术语、FAQ、快讯占位的数据结构。

为什么：

- 首版虽然是内容官网，但必须为后续快讯、Telegram Bot、用户体系和后台管理预留空间。
- 结构化数据可以降低后续迁移到 CMS 或数据库的成本。

怎么做：

- 文章字段包含：`title`、`slug`、`audience`、`category`、`tags`、`summary`、`affiliateLinks`、`riskLevel`、`status`、`lastReviewed`。
- 交易所字段包含：`slug`、`name`、`logo`、`status`、`suitableFor`、`products`、`affiliate`、`fees`、`kyc`、`regions`、`riskNotes`、`officialLinks`。
- 快讯占位字段包含：`id`、`title`、`source`、`sourceUrl`、`category`、`severity`、`publishedAt`、`summary`、`relatedAssets`、`status`。
- 所有内容实体预留 `status`，可取 `draft`、`review`、`published`、`archived`。

### 14. Telegram Bot 与快讯扩展预留

文件：

- `types/news.ts`
- `types/analytics.ts`
- `content/news/news-placeholder.json`
- `lib/analytics.ts`

做什么：

- 首版不实现 Bot 和实时快讯，但预留数据类型和事件名称。

为什么：

- 用户明确希望后续支持实时快讯和 Telegram Bot 推送。
- 如果首版不预留事件和内容模型，后续会重构学习内容、用户偏好和通知逻辑。

怎么做：

- 预留通知事件名称：
  - `new_article_published`
  - `exchange_offer_updated`
  - `breaking_news_published`
  - `risk_alert_published`
  - `user_watchlist_triggered`
- 首版页面中可以不展示快讯栏目，或只在学习中心底部放一个低调占位：`快讯与 Bot 推送功能规划中`。
- 不要在首版首页放空快讯列表，避免影响可信度。

### 15. 视觉系统

文件：

- `app/globals.css`
- `tailwind.config.ts`
- `components/common/Button.tsx`
- `components/common/Card.tsx`
- `components/common/Section.tsx`
- `components/common/Tag.tsx`

做什么：

- 建立简洁大气的占位视觉系统。
- 使用深色或浅色极简背景、高对比文字、单一强调色和统一卡片。

为什么：

- 用户尚未提供品牌名、Logo 和视觉资产。
- 占位视觉不能影响后续品牌替换。
- 简洁视觉更适合新手教育和可信转化。

怎么做：

- Logo 使用文字占位，例如 `Crypto Compass` 或 `Web3 Guide`，执行阶段可替换。
- 使用设计 token 定义颜色、圆角、阴影、间距、字体大小。
- 动效使用统一 easing 和 duration。
- 不使用“暴富”“内幕”“稳赚”等高风险视觉和文案。
- 交易所 Logo 首版使用占位块，只有在获得授权或确认可用后再替换真实素材。

## Assumptions & Decisions

1. 默认从零创建项目，因为当前所选文件夹没有现有项目结构。
2. 首版采用 `Next.js + TypeScript + Tailwind CSS + MDX/JSON`，除非用户后续指定其他技术栈。
3. 首版是内容官网，不做登录、个人中心、后台、实时快讯抓取和 Telegram Bot 实现。
4. 首版仍必须预留快讯、Bot、用户体系、后台、审核状态和通知事件。
5. 多交易所返佣链接必须配置化，不能硬编码在组件中。
6. 所有返佣 CTA 附近必须展示返佣披露。
7. 所有高风险内容必须展示风险提示。
8. 首页必须优先展示极简价值主张和用户分流，而不是密集导航或交易所广告墙。
9. 品牌名、Logo、域名和主视觉暂用占位，后续可替换。
10. 交易所名单、返佣比例、开户链接、地区限制、素材授权和活动有效期在实施前仍需由用户或运营方提供并核验。
11. 法律、合规、广告投放和地区限制内容需要专业人士最终审查，本计划只做产品和技术层面的预留。

## Verification steps

### 产品与信息架构验证

- 打开首页后，首屏只出现极简宣传语、简短副标题、两个主要 CTA 和短披露文案。
- 用户从首页一次点击即可进入 `新手入门`。
- 用户从首页一次点击即可进入 `交易所对比`。
- 用户可以从学习中心按“新手路径”和“进阶专题”进入内容。
- 用户可以从交易所列表进入单个交易所详情页。
- 用户可以从对比页进入交易所详情页或返佣 CTA。

### 返佣与披露验证

- 每个返佣 CTA 附近都有合作/返佣披露。
- `app/affiliate-disclosure/page.tsx` 可从页脚访问。
- `app/risk-disclosure/page.tsx` 可从页脚访问。
- 每个交易所详情页顶部显示返佣披露。
- 含交易所推荐链接的文章自动显示返佣披露。
- 禁用的返佣链接不会跳转到空地址或错误地址。

### 内容验证

- 每篇 MDX 文章都有 `title`、`slug`、`audience`、`category`、`tags`、`summary`、`riskLevel`、`status` 和 `lastReviewed`。
- 文章标题和卡片标题前两个词能表达主题，避免 `了解更多`、`重磅福利` 等空泛表达。
- 新手内容避免堆砌术语，并链接到术语表。
- 高风险内容不出现收益承诺、稳赚暗示或夸大表达。

### SEO 与可访问性验证

- 所有核心页面都有唯一 `title` 和 `description`。
- 文章页、交易所详情页、术语页有可索引 URL。
- 页面存在面包屑或清晰返回路径。
- CTA 按钮有明确可访问名称。
- 颜色对比满足基本可读性。
- 移动端无关键内容溢出或按钮难以点击的问题。

### 技术验证

- 项目可以完成类型检查。
- 项目可以完成生产构建。
- 所有核心路由可访问。
- `exchanges.json` 中新增交易所后，不需要修改组件代码即可显示。
- `affiliate-links.json` 中替换链接后，不需要修改组件代码即可生效。
- `trackAffiliateClick` 可记录外链点击事件字段。
- 快讯、Bot 和用户体系相关类型存在，但首版不会暴露未完成的空功能。

### 扩展验证

- 新增 `NewsItem` 数据后，可以在未来快讯页面复用卡片和标签系统。
- Telegram Bot 可以复用文章、术语、交易所和快讯数据。
- 后台系统可以围绕 `Article`、`Exchange`、`AffiliateLink`、`GlossaryTerm`、`FAQ`、`NewsItem` 等实体扩展。
- 用户体系可以在不影响公开内容访问的前提下增加收藏、订阅、偏好和 Telegram 绑定。
