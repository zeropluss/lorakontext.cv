'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Globe, ArrowLeft, Share2, BookOpen, PlayCircle, Settings, Volume2 } from 'lucide-react';
import Link from 'next/link';

export default function TextToSpeechGuide() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '文本转语音技术完整指南',
      subtitle: '全面指南，涵盖您需要了解的有关文本转语音技术及其应用的一切。',
      author: 'Voice Workshop团队',
      date: '2024年8月15日',
      readTime: '10分钟阅读',
      category: '指南',
      backToBlog: '返回博客',
      shareArticle: '分享文章',
      tableOfContents: '目录',
      introduction: '什么是文本转语音技术？',
      introText: '文本转语音（Text-to-Speech, TTS）技术是一种将书面文本自动转换为可听语音的技术。这项技术结合了语言学、声学和人工智能，能够读出任何文本内容，为视障人士、学习困难者以及各种商业应用提供重要服务。随着AI技术的发展，现代TTS系统能够产生越来越自然、富有表现力的语音。',
      howItWorks: '技术工作原理',
      howItWorksText: 'TTS系统通常包含以下几个关键组件：',
      component1Title: '文本预处理',
      component1Text: '系统首先分析输入的文本，识别标点符号、缩写、数字和特殊符号，将它们转换为适合语音合成的格式。',
      component2Title: '语言分析',
      component2Text: '进行语法分析、语义理解，确定正确的发音、重音和语调模式。',
      component3Title: '声学建模',
      component3Text: '使用深度学习模型将处理后的文本转换为声学特征，如频谱、音调和时长。',
      component4Title: '语音合成',
      component4Text: '最终将声学特征转换为可听的音频波形，输出自然流畅的语音。',
      types: 'TTS技术类型',
      typesText: '目前市场上主要有以下几种TTS技术：',
      type1Title: '拼接合成（Concatenative）',
      type1Text: '使用预录制的语音片段，通过智能拼接生成完整语音。优点是音质高，缺点是不够灵活。',
      type2Title: '参数合成（Parametric）',
      type2Text: '通过数学模型生成语音参数。虽然文件小但声音可能显得机械化。',
      type3Title: '神经网络合成',
      type3Text: '使用深度学习技术，如WaveNet、Tacotron等，能够生成极其自然的语音。',
      type4Title: '端到端合成',
      type4Text: '直接从文本生成音频，无需中间步骤，是目前最先进的技术。',
      applications: '应用场景',
      applicationsText: 'TTS技术在各个领域都有广泛应用：',
      app1Title: '无障碍服务',
      app1Text: '为视障人士提供屏幕阅读功能，让他们能够"听到"网页、文档和应用程序的内容。',
      app2Title: '教育学习',
      app2Text: '帮助阅读困难的学生，提供语音教材，支持多语言学习。',
      app3Title: '语音助手',
      app3Text: 'Siri、Alexa等智能助手使用TTS与用户进行自然对话。',
      app4Title: '内容创作',
      app4Text: '播客、有声书制作，新闻播报，营销视频配音等。',
      app5Title: '客户服务',
      app5Text: '自动电话系统、聊天机器人的语音反馈。',
      app6Title: '导航系统',
      app6Text: 'GPS导航中的语音指引和交通信息播报。',
      advantages: '技术优势',
      advantagesText: '现代TTS技术具有以下优势：',
      adv1: '24/7可用性，无需人工干预',
      adv2: '支持多种语言和方言',
      adv3: '成本效益高，一次开发多次使用',
      adv4: '语音质量不断提升',
      adv5: '可定制语音特征和风格',
      adv6: '快速处理大量文本',
      challenges: '面临挑战',
      challengesText: '尽管TTS技术不断进步，仍面临一些挑战：',
      challenge1: '复杂文本的理解（如诗歌、技术术语）',
      challenge2: '情感表达的准确性',
      challenge3: '不同口音和方言的支持',
      challenge4: '实时处理的延迟问题',
      challenge5: '专业术语的准确发音',
      bestPractices: '最佳实践',
      bestPracticesText: '要充分利用TTS技术，建议遵循以下最佳实践：',
      practice1Title: '优化文本格式',
      practice1Text: '使用标准标点符号，避免复杂缩写，为专业术语提供发音指导。',
      practice2Title: '选择合适的语音',
      practice2Text: '根据内容类型和目标受众选择最合适的语音风格和语调。',
      practice3Title: '测试和调优',
      practice3Text: '在不同设备和环境中测试语音输出效果，根据反馈进行调整。',
      practice4Title: '考虑用户体验',
      practice4Text: '提供语音控制选项，如播放速度、音量调节等。',
      future: '未来趋势',
      futureText: 'TTS技术的未来发展方向包括：',
      future1: '更自然的情感表达',
      future2: '个性化语音定制',
      future3: '实时多语言转换',
      future4: '更好的上下文理解',
      future5: '低延迟实时合成',
      future6: '边缘设备优化',
      gettingStarted: '如何开始',
      gettingStartedText: '如果您想开始使用TTS技术，可以考虑以下步骤：',
      step1: '确定您的具体需求和使用场景',
      step2: '评估不同TTS服务提供商',
      step3: '进行小规模测试和比较',
      step4: '考虑集成复杂性和成本',
      step5: '制定实施和维护计划',
      conclusion: '结论',
      conclusionText: '文本转语音技术正在快速发展，为各行各业带来新的可能性。从无障碍服务到智能助手，从教育培训到内容创作，TTS技术正在改变我们与数字内容交互的方式。随着AI技术的不断进步，我们可以期待看到更加自然、智能的语音合成系统，为用户提供更好的体验。选择合适的TTS解决方案，结合最佳实践，将帮助您充分发挥这项技术的潜力。'
    },
    en: {
      title: 'Complete Guide to Text-to-Speech Technology',
      subtitle: 'A comprehensive guide covering everything you need to know about text-to-speech technology and its applications.',
      author: 'Voice Workshop Team',
      date: 'August 15, 2024',
      readTime: '10 min read',
      category: 'Guide',
      backToBlog: 'Back to Blog',
      shareArticle: 'Share Article',
      tableOfContents: 'Table of Contents',
      introduction: 'What is Text-to-Speech Technology?',
      introText: 'Text-to-Speech (TTS) technology is a system that automatically converts written text into audible speech. This technology combines linguistics, acoustics, and artificial intelligence to read any text content aloud, providing essential services for visually impaired individuals, those with learning difficulties, and various commercial applications. With the advancement of AI technology, modern TTS systems can produce increasingly natural and expressive speech.',
      howItWorks: 'How the Technology Works',
      howItWorksText: 'TTS systems typically consist of several key components:',
      component1Title: 'Text Preprocessing',
      component1Text: 'The system first analyzes input text, identifying punctuation, abbreviations, numbers, and special symbols, converting them into formats suitable for speech synthesis.',
      component2Title: 'Linguistic Analysis',
      component2Text: 'Performs grammatical analysis and semantic understanding to determine correct pronunciation, stress, and intonation patterns.',
      component3Title: 'Acoustic Modeling',
      component3Text: 'Uses deep learning models to convert processed text into acoustic features such as spectrum, pitch, and duration.',
      component4Title: 'Speech Synthesis',
      component4Text: 'Finally converts acoustic features into audible audio waveforms, outputting natural and fluent speech.',
      types: 'Types of TTS Technology',
      typesText: 'Currently, there are several main types of TTS technology in the market:',
      type1Title: 'Concatenative Synthesis',
      type1Text: 'Uses pre-recorded speech segments, generating complete speech through intelligent concatenation. High audio quality but less flexible.',
      type2Title: 'Parametric Synthesis',
      type2Text: 'Generates speech parameters through mathematical models. Small file size but may sound mechanical.',
      type3Title: 'Neural Network Synthesis',
      type3Text: 'Uses deep learning technologies like WaveNet, Tacotron, etc., capable of generating extremely natural speech.',
      type4Title: 'End-to-End Synthesis',
      type4Text: 'Directly generates audio from text without intermediate steps, representing the most advanced technology.',
      applications: 'Application Scenarios',
      applicationsText: 'TTS technology has widespread applications across various fields:',
      app1Title: 'Accessibility Services',
      app1Text: 'Provides screen reading functionality for visually impaired individuals, allowing them to "hear" content from webpages, documents, and applications.',
      app2Title: 'Education and Learning',
      app2Text: 'Helps students with reading difficulties, provides audio textbooks, supports multilingual learning.',
      app3Title: 'Voice Assistants',
      app3Text: 'Smart assistants like Siri and Alexa use TTS for natural conversation with users.',
      app4Title: 'Content Creation',
      app4Text: 'Podcast production, audiobook creation, news broadcasting, marketing video voiceovers, etc.',
      app5Title: 'Customer Service',
      app5Text: 'Automated phone systems, voice feedback for chatbots.',
      app6Title: 'Navigation Systems',
      app6Text: 'Voice guidance in GPS navigation and traffic information broadcasting.',
      advantages: 'Technology Advantages',
      advantagesText: 'Modern TTS technology offers the following advantages:',
      adv1: '24/7 availability without human intervention',
      adv2: 'Support for multiple languages and dialects',
      adv3: 'Cost-effective - develop once, use many times',
      adv4: 'Continuously improving voice quality',
      adv5: 'Customizable voice characteristics and styles',
      adv6: 'Fast processing of large amounts of text',
      challenges: 'Challenges Faced',
      challengesText: 'Despite continuous progress in TTS technology, it still faces some challenges:',
      challenge1: 'Understanding complex texts (like poetry, technical terms)',
      challenge2: 'Accuracy of emotional expression',
      challenge3: 'Support for different accents and dialects',
      challenge4: 'Real-time processing latency issues',
      challenge5: 'Accurate pronunciation of specialized terminology',
      bestPractices: 'Best Practices',
      bestPracticesText: 'To fully utilize TTS technology, we recommend following these best practices:',
      practice1Title: 'Optimize Text Format',
      practice1Text: 'Use standard punctuation, avoid complex abbreviations, provide pronunciation guidance for technical terms.',
      practice2Title: 'Choose Appropriate Voice',
      practice2Text: 'Select the most suitable voice style and tone based on content type and target audience.',
      practice3Title: 'Test and Optimize',
      practice3Text: 'Test voice output effectiveness across different devices and environments, make adjustments based on feedback.',
      practice4Title: 'Consider User Experience',
      practice4Text: 'Provide voice control options such as playback speed, volume adjustment, etc.',
      future: 'Future Trends',
      futureText: 'Future development directions for TTS technology include:',
      future1: 'More natural emotional expression',
      future2: 'Personalized voice customization',
      future3: 'Real-time multilingual conversion',
      future4: 'Better contextual understanding',
      future5: 'Low-latency real-time synthesis',
      future6: 'Edge device optimization',
      gettingStarted: 'How to Get Started',
      gettingStartedText: 'If you want to start using TTS technology, consider the following steps:',
      step1: 'Identify your specific needs and use cases',
      step2: 'Evaluate different TTS service providers',
      step3: 'Conduct small-scale testing and comparison',
      step4: 'Consider integration complexity and costs',
      step5: 'Develop implementation and maintenance plans',
      conclusion: 'Conclusion',
      conclusionText: 'Text-to-speech technology is rapidly evolving, bringing new possibilities to various industries. From accessibility services to smart assistants, from educational training to content creation, TTS technology is changing how we interact with digital content. With continuous advancement in AI technology, we can expect to see more natural and intelligent speech synthesis systems that provide better user experiences. Choosing the right TTS solution and combining it with best practices will help you fully realize the potential of this technology.'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-center mb-8">
            <Link 
              href="/blog"
              className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">{t.backToBlog}</span>
            </Link>
            <button
              onClick={toggleLocale}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">
                {locale === 'zh' ? '中文' : 'English'}
              </span>
            </button>
          </div>
          
          <div className="text-center">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-green-500/30 rounded-full text-sm font-medium">
                {t.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{t.title}</h1>
            <p className="text-xl text-green-100 mb-6">{t.subtitle}</p>
            <div className="flex items-center justify-center gap-6 text-green-200">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{t.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{t.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{t.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Table of Contents */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t.tableOfContents}</h2>
          </div>
          <nav className="grid md:grid-cols-2 gap-2">
            <a href="#introduction" className="block text-green-600 dark:text-green-400 hover:underline">{t.introduction}</a>
            <a href="#how-it-works" className="block text-green-600 dark:text-green-400 hover:underline">{t.howItWorks}</a>
            <a href="#types" className="block text-green-600 dark:text-green-400 hover:underline">{t.types}</a>
            <a href="#applications" className="block text-green-600 dark:text-green-400 hover:underline">{t.applications}</a>
            <a href="#advantages" className="block text-green-600 dark:text-green-400 hover:underline">{t.advantages}</a>
            <a href="#challenges" className="block text-green-600 dark:text-green-400 hover:underline">{t.challenges}</a>
            <a href="#best-practices" className="block text-green-600 dark:text-green-400 hover:underline">{t.bestPractices}</a>
            <a href="#future" className="block text-green-600 dark:text-green-400 hover:underline">{t.future}</a>
            <a href="#getting-started" className="block text-green-600 dark:text-green-400 hover:underline">{t.gettingStarted}</a>
            <a href="#conclusion" className="block text-green-600 dark:text-green-400 hover:underline">{t.conclusion}</a>
          </nav>
        </div>

        {/* Article Content */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {/* Introduction */}
          <section id="introduction" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Volume2 className="w-8 h-8 text-green-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.introduction}</h2>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.introText}
            </p>
          </section>

          {/* How It Works */}
          <section id="how-it-works" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-8 h-8 text-blue-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.howItWorks}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.howItWorksText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">1. {t.component1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.component1Text}</p>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">2. {t.component2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.component2Text}</p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">3. {t.component3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.component3Text}</p>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">4. {t.component4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.component4Text}</p>
              </div>
            </div>
          </section>

          {/* Types */}
          <section id="types" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.types}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.typesText}</p>
            
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.type1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.type1Text}</p>
              </div>
              
              <div className="border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.type2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.type2Text}</p>
              </div>
              
              <div className="border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.type3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.type3Text}</p>
              </div>
              
              <div className="border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.type4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.type4Text}</p>
              </div>
            </div>
          </section>

          {/* Applications */}
          <section id="applications" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <PlayCircle className="w-8 h-8 text-purple-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.applications}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.applicationsText}</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl">
                <h3 className="text-lg font-semibold mb-3">{t.app1Title}</h3>
                <p className="text-blue-100 text-sm">{t.app1Text}</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl">
                <h3 className="text-lg font-semibold mb-3">{t.app2Title}</h3>
                <p className="text-green-100 text-sm">{t.app2Text}</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl">
                <h3 className="text-lg font-semibold mb-3">{t.app3Title}</h3>
                <p className="text-purple-100 text-sm">{t.app3Text}</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl">
                <h3 className="text-lg font-semibold mb-3">{t.app4Title}</h3>
                <p className="text-red-100 text-sm">{t.app4Text}</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-xl">
                <h3 className="text-lg font-semibold mb-3">{t.app5Title}</h3>
                <p className="text-indigo-100 text-sm">{t.app5Text}</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-xl">
                <h3 className="text-lg font-semibold mb-3">{t.app6Title}</h3>
                <p className="text-teal-100 text-sm">{t.app6Text}</p>
              </div>
            </div>
          </section>

          {/* Advantages */}
          <section id="advantages" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.advantages}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.advantagesText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.adv1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.adv2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.adv3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.adv4}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.adv5}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.adv6}</span>
              </li>
            </ul>
          </section>

          {/* Challenges */}
          <section id="challenges" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.challenges}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.challengesText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.challenge1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.challenge2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.challenge3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.challenge4}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.challenge5}</span>
              </li>
            </ul>
          </section>

          {/* Best Practices */}
          <section id="best-practices" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.bestPractices}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.bestPracticesText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice1Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice2Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice3Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice4Text}</p>
              </div>
            </div>
          </section>

          {/* Future */}
          <section id="future" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.future}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.futureText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.future1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.future2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.future3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.future4}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.future5}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.future6}</span>
              </li>
            </ul>
          </section>

          {/* Getting Started */}
          <section id="getting-started" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.gettingStarted}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.gettingStartedText}</p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                <span className="text-gray-600 dark:text-gray-300">{t.step1}</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                <span className="text-gray-600 dark:text-gray-300">{t.step2}</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                <span className="text-gray-600 dark:text-gray-300">{t.step3}</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                <span className="text-gray-600 dark:text-gray-300">{t.step4}</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">5</div>
                <span className="text-gray-600 dark:text-gray-300">{t.step5}</span>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section id="conclusion">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.conclusion}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.conclusionText}
            </p>
          </section>
        </article>

        {/* Share Section */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Share2 className="w-5 h-5" />
            <span className="font-medium">{t.shareArticle}</span>
          </div>
          <p className="text-green-100">
            {locale === 'zh' 
              ? '如果您觉得这篇文章有用，请与您的朋友分享！'
              : 'If you found this article helpful, please share it with your friends!'
            }
          </p>
        </div>
      </div>
    </div>
  );
}