# 内容维护说明

## 后台入口

本地后台地址：

```text
http://127.0.0.1:3000/admin
```

本地开发如果没有配置环境变量，会临时使用测试密码：

```text
freedom-admin-2026
```

上线后必须使用部署环境里的 `CMS_ADMIN_PASSWORD`。生产环境没有设置该变量时，后台 API 会拒绝访问。

## 文章维护

文章模块已经支持表单编辑，不需要手写 JSON。

可以编辑：

- 文章标题
- URL Slug
- 文章摘要
- 受众
- 分类
- 阅读分钟
- 风险等级
- 发布状态
- 最后核验
- 是否包含返佣或合作链接
- 标签
- 正文段落

正文段落按行填写，每一行会显示为一个段落。

如果修改 `slug`，文章地址会变化，例如：

```text
/articles/how-to-choose-crypto-exchange
```

改动后旧链接可能失效。

## 交易所维护

交易所数据位于：

```text
content/exchanges/exchanges.json
```

后台目前使用 JSON 编辑。

重点字段：

- `slug`：交易所地址标识
- `name`：交易所名称
- `status`：发布状态
- `suitableFor`：适合人群
- `products`：产品类型
- `affiliate`：返佣相关信息
- `fees`：费率说明
- `kyc`：KYC 说明
- `regions`：地区限制
- `riskNotes`：风险提示
- `officialLinks`：官方链接

## 返佣链接维护

返佣链接数据位于：

```text
content/affiliate-links/affiliate-links.json
```

重点字段：

- `id`：链接 ID
- `exchangeSlug`：对应交易所
- `url`：开户链接
- `campaign`：活动标识
- `enabled`：是否启用
- `disclosure`：披露说明
- `regionNotes`：地区限制说明

上线前不要把未核验的开户链接设为启用。

## 术语维护

术语数据位于：

```text
content/glossary/glossary.json
```

重点字段：

- `term`：术语名称
- `slug`：术语地址
- `shortDefinition`：一句话解释
- `plainLanguageExplanation`：普通语言解释
- `category`：分类
- `difficulty`：入门或进阶
- `relatedTerms`：关联术语

## FAQ 维护

FAQ 数据位于：

```text
content/faqs/faqs.json
```

重点字段：

- `question`：问题
- `answer`：答案
- `category`：分类

## 快讯维护

当前快讯仍是占位能力，数据位于：

```text
content/news/news-placeholder.json
```

后续可以扩展为：

- 手动发布快讯
- 接 Telegram Bot
- 接行情或新闻源
- 做订阅推送

## 保存后的发布流程

本地修改内容后：

```bash
npm run build
git status
git add .
git commit -m "Update content"
git push
```

如果部署平台连接了 GitHub，推送后会自动发布。

## 内容风险原则

涉及交易所、返佣、合约、收益、资产波动时，页面必须保留风险提示。

不要使用：

- 稳赚
- 保本
- 内幕
- 一夜暴富
- 保证收益
- 无风险套利

推荐表达：

- 信息仅供参考
- 不构成投资建议
- 活动规则以官方页面为准
- 加密资产价格波动剧烈
- 请根据自身风险承受能力判断
