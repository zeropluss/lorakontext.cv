# 🚀 快速环境变量配置

## 立即配置 - 复制粘贴版本

### 第一步：在 Vercel 中添加以下环境变量

访问：`https://vercel.com/dashboard/[your-project]/settings/environment-variables`

### 必需配置（复制下面的配置）

#### 1. NEXT_PUBLIC_SUPABASE_URL
```
Name: NEXT_PUBLIC_SUPABASE_URL
Value: [从 Supabase 项目获取]
Environments: ✅ Production ✅ Preview ✅ Development
```

#### 2. NEXT_PUBLIC_SUPABASE_ANON_KEY
```
Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: [从 Supabase 项目获取]
Environments: ✅ Production ✅ Preview ✅ Development
```

#### 3. SUPABASE_SERVICE_ROLE_KEY
```
Name: SUPABASE_SERVICE_ROLE_KEY
Value: [从 Supabase 项目获取]
Environments: ✅ Production ✅ Preview ✅ Development
```

#### 4. NEXT_PUBLIC_SITE_URL
```
Name: NEXT_PUBLIC_SITE_URL
Value: https://[your-vercel-app].vercel.app
Environments: ✅ Production ✅ Preview ✅ Development
```

### 可选配置（如需相应功能）

#### 5. ELEVENLABS_API_KEY（语音生成功能）
```
Name: ELEVENLABS_API_KEY
Value: [从 ElevenLabs 获取]
Environments: ✅ Production ✅ Preview ✅ Development
```

#### 6. CREEM_API_URL（支付功能）
```
Name: CREEM_API_URL
Value: https://api.creem.io
Environments: ✅ Production ✅ Preview ✅ Development
```

## 🔑 如何获取密钥

### Supabase 密钥获取
1. 访问：https://supabase.com/dashboard
2. 选择您的项目（或创建新项目）
3. 点击左侧 "Settings" → "API"
4. 复制以下值：
   - **Project URL** → 用于 `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → 用于 `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** → 用于 `SUPABASE_SERVICE_ROLE_KEY`

### ElevenLabs API 密钥获取（可选）
1. 访问：https://elevenlabs.io/app/settings
2. 登录账户
3. 复制 API Key → 用于 `ELEVENLABS_API_KEY`

## ⚡ 快速创建 Supabase 项目

如果您还没有 Supabase 项目：

1. 访问 https://supabase.com/dashboard
2. 点击 "New project"
3. 选择组织（或创建新组织）
4. 填写项目信息：
   - **Name**: voice-workshop
   - **Database Password**: [设置强密码]
   - **Region**: 选择离您最近的区域
5. 点击 "Create new project"
6. 等待项目创建完成（约2分钟）
7. 按照上面的步骤获取 API 密钥

## 📝 配置模板

复制以下模板，替换相应的值：

```
NEXT_PUBLIC_SUPABASE_URL=https://[your-project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.[your-anon-key]
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.[your-service-role-key]
NEXT_PUBLIC_SITE_URL=https://[your-vercel-app].vercel.app
ELEVENLABS_API_KEY=sk-[your-elevenlabs-key]
CREEM_API_URL=https://api.creem.io
```

## ✅ 配置完成检查

配置完所有环境变量后：

1. **保存配置** - 点击每个环境变量的 "Add" 按钮
2. **重新部署** - 在 Vercel 项目页面点击 "Redeploy"
3. **验证部署** - 等待部署完成，访问您的网站
4. **测试功能** - 检查认证和其他功能是否正常

## 🎯 最小可用配置

如果您只想让网站基本运行，只需配置这4个：

```
✅ NEXT_PUBLIC_SUPABASE_URL
✅ NEXT_PUBLIC_SUPABASE_ANON_KEY  
✅ SUPABASE_SERVICE_ROLE_KEY
✅ NEXT_PUBLIC_SITE_URL
```

其他功能可以后续添加。

## 🆘 需要帮助？

如果在配置过程中遇到问题：

1. 检查是否有拼写错误
2. 确保没有多余的空格
3. 验证密钥是否正确复制
4. 查看 Vercel 构建日志获取错误信息

---

💡 **重要提醒**：配置完环境变量后，必须重新部署项目才能生效！ 