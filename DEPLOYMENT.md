# 部署说明

## 推荐上线方式

第一版建议采用 GitHub 加部署平台的方式：

1. 本地维护代码和内容。
2. 推送到 GitHub 私有仓库。
3. 部署平台连接 GitHub。
4. 每次推送后自动重新发布。

这种方式最稳妥，因为当前 CMS 保存的是项目里的 JSON 文件。很多 Serverless 平台不适合长期在线上直接写文件。

## 环境变量

上线前配置：

```text
CMS_ADMIN_PASSWORD=你的强密码
```

不要把真实密码写进代码仓库。

## Vercel 部署

适合快速发布 Next.js 网站。

流程：

```text
GitHub 新建私有仓库
推送当前项目
Vercel 导入该仓库
Framework 选择 Next.js
Build Command 使用 npm run build
添加 CMS_ADMIN_PASSWORD 环境变量
绑定域名
部署
```

注意：

- Vercel 上的文件写入不适合作为长期 CMS 存储。
- 如果要用线上后台直接发布内容，建议后续接数据库或正式 CMS。

## 云服务器部署

适合想保留当前文件型 CMS 的线上写入能力。

基本流程：

```bash
npm install
npm run build
npm run start
```

服务器还需要：

- Node.js 运行环境
- 域名解析
- HTTPS 证书
- 进程守护，例如 PM2
- 定期备份项目文件和 content 目录

## GitHub 上传

如果本地已经初始化 Git：

```bash
git status
git add .
git commit -m "Initial Freedom Ascent website"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

如果已经添加过远程仓库：

```bash
git push
```

## 域名上线

域名绑定通常在部署平台完成。

你需要准备：

- 域名
- 部署平台给出的 DNS 记录
- 在域名服务商处添加 CNAME 或 A 记录
- 等待 DNS 生效

## 上线前检查

发布前运行：

```bash
npm run typecheck
npm run build
```

页面需要检查：

```text
/
/admin
/learn
/exchanges
/compare
/risk-disclosure
/affiliate-disclosure
/privacy
```

后台需要检查：

- 密码是否已经改成强密码
- 文章是否能加载
- 文章是否能保存
- 返佣链接是否没有误填真实敏感信息
- 风险披露是否可见

## 后续升级路线

当前版本适合先上线展示。

当你开始频繁发布内容时，建议升级为：

- 数据库存储内容
- 正式登录系统
- 图片上传
- 操作记录
- 内容草稿和发布审核
