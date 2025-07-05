export interface Voice {
  id: string;
  name_zh: string;
  name_en: string;
  gender: 'female' | 'male' | 'neutral';
  style_tag: string;
  elevenlabs_voice_id: string;
  price_usd: number;
  price_cny: number;
  is_free: boolean;
  cover_url: string;
  description_zh: string;
  description_en: string;
  sample_text_zh: string;
  sample_text_en: string;
}

export const VOICES: Voice[] = [
  {
    id: 'loli-moe',
    name_zh: '萝小萌',
    name_en: 'Loli Moe',
    gender: 'female',
    style_tag: '萝莉音',
    elevenlabs_voice_id: 'EXAVITQu4vr4xnSDxMaL', // 使用ElevenLabs的Bella
    price_usd: 0,
    price_cny: 0,
    is_free: true,
    cover_url: '/images/voices/loli-moe.jpg',
    description_zh: '甜美可爱的萝莉音，适合二次元内容配音',
    description_en: 'Sweet and cute loli voice, perfect for anime content',
    sample_text_zh: '大家好！我是萝小萌，很高兴为大家配音呢！',
    sample_text_en: 'Hello everyone! I\'m Loli Moe, nice to voice for you!'
  },
  {
    id: 'oneesan-yuka',
    name_zh: '御姐遥',
    name_en: 'Lady Yuka',
    gender: 'female',
    style_tag: '御姐音',
    elevenlabs_voice_id: 'ErXwobaYiN019PkySvjV', // 使用ElevenLabs的Antoni
    price_usd: 9,
    price_cny: 65,
    is_free: false,
    cover_url: '/images/voices/oneesan-yuka.jpg',
    description_zh: '成熟优雅的御姐音，充满魅力和自信',
    description_en: 'Mature and elegant lady voice, full of charm and confidence',
    sample_text_zh: '呵呵，小弟弟，想听姐姐的声音吗？',
    sample_text_en: 'Hehe, little one, want to hear my voice?'
  },
  {
    id: 'shota-kun',
    name_zh: '正太君',
    name_en: 'Shota Kun',
    gender: 'male',
    style_tag: '正太音',
    elevenlabs_voice_id: 'VR6AewLTigWG4xSOukaG', // 使用ElevenLabs的Josh
    price_usd: 7,
    price_cny: 50,
    is_free: false,
    cover_url: '/images/voices/shota-kun.jpg',
    description_zh: '清澈可爱的正太音，纯真无邪',
    description_en: 'Clear and cute shota voice, pure and innocent',
    sample_text_zh: '哥哥姐姐们好！我是正太君！',
    sample_text_en: 'Hello everyone! I\'m Shota Kun!'
  },
  {
    id: 'youth-male',
    name_zh: '青年志',
    name_en: 'Youth Male',
    gender: 'male',
    style_tag: '青年音',
    elevenlabs_voice_id: 'pNInz6obpgDQGcFmaJgB', // 使用ElevenLabs的Adam
    price_usd: 0,
    price_cny: 0,
    is_free: true,
    cover_url: '/images/voices/youth-male.jpg',
    description_zh: '阳光帅气的青年男声，充满活力',
    description_en: 'Sunny and handsome young male voice, full of vitality',
    sample_text_zh: '大家好，我是青年志，让我为你们带来最棒的配音！',
    sample_text_en: 'Hello everyone, I\'m Youth Male, let me bring you the best voice!'
  },
  {
    id: 'robot-core',
    name_zh: '机械核心',
    name_en: 'Robot Core',
    gender: 'neutral',
    style_tag: 'AI音',
    elevenlabs_voice_id: 'TxGEqnHWrfWFTfGW9XjX', // 使用ElevenLabs的Josh变调
    price_usd: 0,
    price_cny: 0,
    is_free: true,
    cover_url: '/images/voices/robot-core.jpg',
    description_zh: '科技感十足的AI机械音，适合科幻内容',
    description_en: 'Futuristic AI robot voice, perfect for sci-fi content',
    sample_text_zh: '系统启动完成，机械核心为您服务。',
    sample_text_en: 'System initialization complete. Robot Core at your service.'
  },
  {
    id: 'mature-lady',
    name_zh: '熟女雅',
    name_en: 'Mature Lady',
    gender: 'female',
    style_tag: '熟女音',
    elevenlabs_voice_id: 'AZnzlk1XvdvUeBnXmlld', // 使用ElevenLabs的Domi
    price_usd: 12,
    price_cny: 85,
    is_free: false,
    cover_url: '/images/voices/mature-lady.jpg',
    description_zh: '知性优雅的熟女音，温柔而有魅力',
    description_en: 'Intellectual and elegant mature lady voice, gentle and charming',
    sample_text_zh: '小朋友，让阿姨来为你讲故事吧。',
    sample_text_en: 'Dear, let me tell you a story.'
  }
];

export function getVoiceById(id: string): Voice | undefined {
  return VOICES.find(voice => voice.id === id);
}

export function getFreeVoices(): Voice[] {
  return VOICES.filter(voice => voice.is_free);
}

export function getPaidVoices(): Voice[] {
  return VOICES.filter(voice => !voice.is_free);
} 