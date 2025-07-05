# Vercel 环境变量配置指南

## 🎯 需要配置的环境变量

### 必需的环境变量

#### 1. Supabase 配置
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

#### 2. 站点配置
```
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
```

### 可选的环境变量

#### 3. Creem 支付配置（如需支付功能）
```
CREEM_API_KEY=your_creem_api_key
CREEM_WEBHOOK_SECRET=your_creem_webhook_secret
CREEM_API_URL=https://api.creem.io
CREEM_SUCCESS_URL=https://your-vercel-domain.vercel.app/dashboard
```

#### 4. ElevenLabs 配置（如需语音生成）
```
ELEVENLABS_API_KEY=your_elevenlabs_api_key
```

## 🚀 在 Vercel 中配置步骤

### 步骤 1：访问项目设置
1. 登录 [Vercel Dashboard](https://vercel.com/dashboard)
2. 选择您的项目
3. 点击 "Settings" 标签
4. 在左侧菜单中选择 "Environment Variables"

### 步骤 2：添加环境变量
对于每个环境变量：
1. 在 "Name" 字段输入变量名
2. 在 "Value" 字段输入变量值
3. 选择环境：
   - ✅ Production（生产环境）
   - ✅ Preview（预览环境）
   - ✅ Development（开发环境）
4. 点击 "Add" 按钮

### 步骤 3：获取必要的密钥

#### 获取 Supabase 配置
1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择您的项目（或创建新项目）
3. 进入 Settings > API
4. 复制以下值：
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - service_role secret → `SUPABASE_SERVICE_ROLE_KEY`

#### 获取 ElevenLabs API 密钥（可选）
1. 访问 [ElevenLabs](https://elevenlabs.io/app/settings)
2. 登录您的账户
3. 进入 Settings
4. 复制 API Key → `ELEVENLABS_API_KEY`

## 📋 配置检查清单

### 必需配置
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `NEXT_PUBLIC_SITE_URL`

### 可选配置
- [ ] `ELEVENLABS_API_KEY`（语音生成功能）
- [ ] `CREEM_API_KEY`（支付功能）
- [ ] `CREEM_WEBHOOK_SECRET`（支付功能）
- [ ] `CREEM_API_URL`（支付功能）
- [ ] `CREEM_SUCCESS_URL`（支付功能）

## 🔒 安全注意事项

### 公共变量 (NEXT_PUBLIC_*)
- ✅ 可以在客户端访问
- ⚠️ 会暴露在浏览器中
- 只用于非敏感信息（如 URL、公钥）

### 私有变量
- 🔒 只在服务器端可用
- ✅ 安全存储敏感信息
- 用于 API 密钥、数据库密码等

## 🎨 配置示例

### 最小配置（仅基本功能）
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
```

### 完整配置（所有功能）
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 站点配置
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app

# ElevenLabs（语音功能）
ELEVENLABS_API_KEY=sk-...

# Creem（支付功能）
CREEM_API_KEY=creem_...
CREEM_WEBHOOK_SECRET=whsec_...
CREEM_API_URL=https://api.creem.io
CREEM_SUCCESS_URL=https://your-app.vercel.app/dashboard
```

## 🔄 部署后操作

### 1. 重新部署
配置环境变量后：
1. 返回项目概览页面
2. 点击 "Redeploy" 按钮
3. 或推送新的代码触发自动部署

### 2. 验证配置
部署完成后验证：
- 访问您的网站
- 检查控制台是否有环境变量相关错误
- 测试需要环境变量的功能

## 🆘 故障排除

### 常见问题

**Q: 环境变量不生效？**
A: 确保已重新部署项目，环境变量只在新的构建中生效

**Q: Supabase 连接失败？**
A: 检查 URL 和密钥是否正确，确保没有多余的空格

**Q: 如何测试环境变量？**
A: 可以在代码中临时添加 `console.log(process.env.VARIABLE_NAME)` 来检查

**Q: 生产环境和预览环境需要不同配置？**
A: 可以为不同环境设置不同的值，特别是 URL 相关的配置

## 📞 获取帮助

如果遇到问题：
1. 检查 Vercel 构建日志
2. 查看浏览器控制台错误
3. 参考 [Vercel 环境变量文档](https://vercel.com/docs/projects/environment-variables)
4. 查看项目的 `SETUP.md` 文件

---

💡 **提示**：配置完环境变量后，记得重新部署项目以使更改生效！ 