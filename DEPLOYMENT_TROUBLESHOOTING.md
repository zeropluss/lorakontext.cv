# 部署故障排除指南

## 🚨 当前问题

部署时出现错误：`Couldn't find any 'pages' or 'app' directory`

## 🔧 已采取的修复措施

### 1. 配置文件优化
- ✅ 简化了 `vercel.json` 配置
- ✅ 更新了 `tsconfig.json` 的 `moduleResolution`
- ✅ 移除了 `next.config.js` 中的 `experimental.appDir`
- ✅ 添加了 `.nvmrc` 文件指定 Node.js 版本

### 2. 项目结构验证
- ✅ 确认 `app/` 目录存在
- ✅ 确认 `app/layout.tsx` 存在
- ✅ 确认 `app/page.tsx` 存在
- ✅ 确认所有组件文件存在

### 3. 构建配置
- ✅ 验证了 `package.json` 构建脚本
- ✅ 检查了依赖项版本
- ✅ 确认了 TypeScript 配置

## 🎯 可能的解决方案

### 方案 1：GitHub 仓库问题
如果是 GitHub 仓库同步问题：
1. 确保所有文件都已推送到 GitHub
2. 检查 `.gitignore` 是否意外排除了重要文件
3. 重新推送代码

### 方案 2：Vercel 缓存问题
1. 在 Vercel 仪表板中清除构建缓存
2. 重新部署项目

### 方案 3：Next.js 版本兼容性
当前使用 Next.js 14.0.0，可能需要：
1. 更新到最新版本
2. 或降级到稳定版本

### 方案 4：环境变量问题
1. 在 Vercel 中配置必要的环境变量
2. 确保 Supabase 相关配置正确

## 🔍 调试步骤

### 1. 本地构建测试
```bash
npm run build
```

### 2. 检查构建输出
```bash
ls -la .next/
```

### 3. 验证文件结构
```bash
find app -name "*.tsx" -o -name "*.ts"
```

## 📋 检查清单

- [ ] 所有文件已推送到 GitHub
- [ ] `.gitignore` 没有排除重要文件
- [ ] 本地构建成功
- [ ] 环境变量配置正确
- [ ] Vercel 项目设置正确

## 🚀 部署命令

如果需要手动部署：
```bash
# 本地构建
npm run build

# 使用 Vercel CLI
vercel --prod
```

## 📞 联系支持

如果问题持续存在：
1. 检查 Vercel 构建日志
2. 查看 Next.js 官方文档
3. 联系 Vercel 支持团队

---

💡 **提示**：大多数部署问题都与文件结构或配置有关。确保所有必需的文件都存在并且格式正确。 