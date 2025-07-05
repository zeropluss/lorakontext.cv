# 语音工坊 / Voice Workshop

一个基于 Next.js 的 AI 语音生成网站，支持多种语音角色和中英双语。

## 🚀 功能特色

- 🎭 **多种语音角色**: 萝莉音、御姐音、正太音、青年音等
- 🌍 **中英双语支持**: 完整的中英文界面和语音生成
- ⚡ **快速生成**: 基于 ElevenLabs API 的高质量语音合成
- 💎 **收藏功能**: 收藏喜欢的语音角色
- 🎨 **现代化UI**: 响应式设计，支持深色模式

## 📦 技术栈

- **前端**: Next.js 14, React 18, TypeScript
- **样式**: Tailwind CSS
- **语音合成**: ElevenLabs API
- **图标**: Lucide React

## 🛠️ 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd voice-shop
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `.env.example` 到 `.env.local` 并填入你的 API 密钥：

```bash
cp .env.example .env.local
```

在 `.env.local` 中配置：

```env
# ElevenLabs API (必需)
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here

# 其他可选配置
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. 获取 ElevenLabs API 密钥

1. 访问 [ElevenLabs](https://elevenlabs.io/)
2. 注册账户并登录
3. 前往 Profile & API Key 页面
4. 复制你的 API Key

### 5. 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

## 🎯 使用方法

1. **选择语音角色**: 点击左侧的语音角色卡片
2. **输入文本**: 在右侧文本框中输入要转换的文本（最多500字符）
3. **生成语音**: 点击"生成语音"按钮
4. **播放试听**: 生成完成后可以播放试听
5. **下载音频**: 免费角色可直接下载，付费角色需要解锁

## 🎭 语音角色

### 免费角色
- **萝小萌 (Loli Moe)**: 甜美可爱的萝莉音
- **青年志 (Youth Male)**: 阳光帅气的青年男声
- **机械核心 (Robot Core)**: 科技感十足的AI机械音

### 付费角色
- **御姐遥 (Lady Yuka)**: 成熟优雅的御姐音 - $9
- **正太君 (Shota Kun)**: 清澈可爱的正太音 - $7
- **熟女雅 (Mature Lady)**: 知性优雅的熟女音 - $12

## 🔧 开发说明

### 项目结构

```
voice-shop/
├── app/
│   ├── api/tts/          # TTS API 路由
│   └── page.tsx          # 主页面
├── components/
│   ├── VoiceCard.tsx     # 语音角色卡片
│   └── TTSGenerator.tsx  # 语音生成器
├── lib/
│   └── voices.ts         # 语音角色配置
└── ...
```

### 添加新的语音角色

在 `lib/voices.ts` 中添加新的语音角色：

```typescript
{
  id: 'new-voice',
  name_zh: '新角色',
  name_en: 'New Voice',
  gender: 'female',
  style_tag: '新风格',
  elevenlabs_voice_id: 'your_elevenlabs_voice_id',
  price_usd: 10,
  price_cny: 70,
  is_free: false,
  // ... 其他配置
}
```

## 🚀 部署

### Vercel 部署

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 添加环境变量
4. 部署

### 环境变量配置

确保在生产环境中配置以下环境变量：

```env
ELEVENLABS_API_KEY=your_production_api_key
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📝 待办事项

- [ ] 添加用户认证系统
- [ ] 集成支付系统 (Stripe)
- [ ] 添加语音历史记录
- [ ] 实现收藏功能后端
- [ ] 添加更多语音角色
- [ ] 优化移动端体验

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📞 联系方式

如有问题，请通过 GitHub Issues 联系我们。
