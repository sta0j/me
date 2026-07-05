# Freedom Ascent 自由跃迁

Freedom Ascent 是一个围绕财富自由、人生选择权、加密机会入口和风险边界构建的内容网站。项目使用 Next.js，包含动态首页、内容页面、交易所返佣入口、风险披露页和轻量 CMS 后台。

## 本地启动

安装依赖：

```bash
npm install
```

启动开发服务：

```bash
npm run dev
```

访问网站：

```text
http://127.0.0.1:3000
```

访问后台：

```text
http://127.0.0.1:3000/admin
```

## 后台密码

本地开发如果没有配置环境变量，会临时使用测试密码：

```text
freedom-admin-2026
```

生产环境不会使用这个默认密码。正式上线前必须在部署平台设置环境变量：

```text
CMS_ADMIN_PASSWORD=你的强密码
```

如果生产环境没有设置 `CMS_ADMIN_PASSWORD`，后台 API 会拒绝访问。不要把真实 `.env` 文件提交到 GitHub。

## 常用命令

类型检查：

```bash
npm run typecheck
```

生产构建：

```bash
npm run build
```

启动生产服务：

```bash
npm run start
```

## 目录说明

```text
app/                    页面、后台和 API
components/             页面组件
content/                文章、交易所、返佣链接、术语、FAQ 等内容数据
lib/                    内容读取、路由、SEO、披露和埋点工具
types/                  内容类型定义
docs/                   设计规格和项目文档
```

## 当前 CMS 能力

`/admin` 支持：

- 文章表单编辑
- 交易所 JSON 编辑
- 返佣链接 JSON 编辑
- 术语 JSON 编辑
- FAQ JSON 编辑
- 快讯占位 JSON 编辑

当前 CMS 是文件型后台，会把内容保存到项目里的 JSON 文件。上线到无持久文件系统的平台时，不建议直接在线上修改内容；更稳妥的方式是在本地修改内容，提交到 GitHub 后重新部署。

## 后续维护建议

短期维护：

- 本地打开 `/admin` 修改内容。
- 保存后运行 `npm run build`。
- 提交到 Git。
- 推送到 GitHub。
- 部署平台自动重新发布。

长期维护：

- 接入数据库或 Headless CMS。
- 给后台增加更完整的登录、权限和操作记录。
- 给图片和媒体增加上传管理。
