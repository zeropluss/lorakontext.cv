# 项目设置说明

## 🚀 快速开始

项目已经配置了基本的占位符环境变量，可以正常启动。服务器现在应该正在 http://localhost:3000 运行。

## 🔧 环境变量配置

### 当前状态
- ✅ 项目可以正常启动
- ⚠️ 使用占位符配置，认证功能暂时不可用
- ✅ 基本界面和功能正常

### 完整配置步骤

要启用完整功能，请按以下步骤配置：

#### 1. Supabase 配置
1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 创建新项目或选择现有项目
3. 在项目设置中找到 API 配置：`Settings > API`
4. 复制以下值到 `.env.local` 文件：

```env
NEXT_PUBLIC_SUPABASE_URL=你的_supabase_项目_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的_supabase_匿名_密钥
SUPABASE_SERVICE_ROLE_KEY=你的_supabase_服务角色_密钥
```

#### 2. Creem 支付配置（可选）
1. 访问 [Creem Dashboard](https://creem.io)
2. 获取 API 密钥和 Webhook 密钥
3. 添加到 `.env.local`：

```env
CREEM_API_KEY=你的_creem_api_密钥
CREEM_WEBHOOK_SECRET=你的_creem_webhook_密钥
CREEM_API_URL=https://api.creem.io
CREEM_SUCCESS_URL=http://localhost:3000/dashboard
```

#### 3. ElevenLabs 配置（语音功能）
1. 访问 [ElevenLabs](https://elevenlabs.io/app/settings)
2. 获取 API 密钥
3. 添加到 `.env.local`：

```env
ELEVENLABS_API_KEY=你的_elevenlabs_api_密钥
```

## 📁 当前 .env.local 文件内容

```env
# 临时配置 - 请根据需要替换为真实值

NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🎯 功能状态

### ✅ 当前可用功能
- 主页界面
- 主题切换
- 响应式设计
- 基本路由

### ⚠️ 需要配置后可用
- 用户认证和注册
- 用户仪表板
- 支付和订阅
- 语音生成功能

## 🔄 重启服务器

配置环境变量后，需要重启开发服务器：

```bash
# 停止当前服务器 (Ctrl+C)
# 然后重新启动
npm run dev
```

## 🆘 常见问题

### Q: 看到 Supabase 错误怎么办？
A: 这是正常的，因为使用了占位符配置。按照上述步骤配置真实的 Supabase 项目即可。

### Q: 项目无法启动怎么办？
A: 确保已安装依赖：`npm install`

### Q: 如何获取 Supabase 配置？
A: 访问 https://supabase.com/dashboard/project/_/settings/api

---

🎉 **项目已成功运行！** 访问 http://localhost:3000 查看效果。 