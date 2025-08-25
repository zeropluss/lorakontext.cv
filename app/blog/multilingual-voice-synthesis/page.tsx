'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Globe, ArrowLeft, Share2, BookOpen, Languages, Map, Users } from 'lucide-react';
import Link from 'next/link';

export default function MultilingualVoiceSynthesis() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '多语言语音合成：打破语言障碍',
      subtitle: '了解先进的多语言语音合成如何使全球交流更加便捷和包容。',
      author: 'Voice Workshop团队',
      date: '2024年8月10日',
      readTime: '8分钟阅读',
      category: '技术',
      backToBlog: '返回博客',
      shareArticle: '分享文章',
      tableOfContents: '目录',
      introduction: '语言不再是障碍',
      introText: '在全球化的今天，语言障碍仍然是阻碍有效沟通的主要因素之一。多语言语音合成技术的出现正在改变这一现状。这项技术不仅能够在不同语言间进行无缝转换，还能保持原有的语调、情感和说话风格。从国际商务会议到多语言教育平台，从全球媒体制作到跨文化交流，多语言语音合成正在为世界搭建沟通的桥梁。',
      technicalBreakthroughs: '技术突破',
      technicalText: '多语言语音合成技术的发展经历了重要突破：',
      tech1Title: '跨语言语音转换',
      tech1Text: '最新的神经网络模型能够理解语音的底层语义，在保持说话人特征的同时将语音转换为不同语言。',
      tech2Title: '零样本语言生成',
      tech2Text: '先进的模型可以在没有特定语言训练数据的情况下，生成该语言的自然语音。',
      tech3Title: '情感和风格保持',
      tech3Text: '技术能够识别并保持原语音的情感色彩、语调变化和个人说话风格。',
      tech4Title: '实时处理能力',
      tech4Text: '低延迟的处理算法使得实时多语言语音转换成为可能。',
      applications: '应用领域',
      applicationsText: '多语言语音合成技术在各个领域展现出巨大潜力：',
      app1Title: '国际商务交流',
      app1List: [
        '多语言会议实时翻译',
        '跨国团队协作平台',
        '国际客户服务热线',
        '全球营销内容本地化'
      ],
      app2Title: '教育和培训',
      app2List: [
        '多语言在线课程制作',
        '语言学习辅助工具',
        '国际学术会议同传',
        '跨文化教育资源开发'
      ],
      app3Title: '媒体和娱乐',
      app3List: [
        '影视作品多语言配音',
        '国际新闻播报',
        '播客多语言版本制作',
        '游戏角色多语言对话'
      ],
      app4Title: '公共服务',
      app4List: [
        '政府信息多语言发布',
        '紧急广播系统',
        '医疗服务语言支持',
        '旅游信息多语言导览'
      ],
      benefits: '核心优势',
      benefitsText: '多语言语音合成技术带来的主要优势：',
      benefit1: '消除语言障碍，促进全球交流',
      benefit2: '降低多语言内容制作成本',
      benefit3: '提高国际化产品的用户体验',
      benefit4: '支持少数民族语言的数字化保护',
      benefit5: '加速跨文化知识传播',
      benefit6: '增强包容性和可访问性',
      challenges: '技术挑战',
      challengesText: '尽管技术不断进步，多语言语音合成仍面临挑战：',
      challenge1Title: '语言复杂性',
      challenge1Text: '不同语言的语音结构、语调模式和发音规律存在显著差异，需要专门的技术处理。',
      challenge2Title: '文化适应性',
      challenge2Text: '语音合成需要考虑不同文化背景下的表达习惯和社交礼仪。',
      challenge3Title: '方言和口音',
      challenge3Text: '同一语言的不同方言和地区口音为技术实现增加了复杂性。',
      challenge4Title: '质量一致性',
      challenge4Text: '确保所有支持语言的语音质量达到统一的高标准仍是技术难点。',
      future: '未来发展',
      futureText: '多语言语音合成技术的发展趋势：',
      future1Title: '更多语言支持',
      future1Text: '扩展到更多语言，包括濒危语言的数字化保护。',
      future2Title: '个性化定制',
      future2Text: '为不同用户群体提供定制化的多语言语音解决方案。',
      future3Title: '实时交互',
      future3Text: '实现真正的实时多语言对话和交流。',
      future4Title: '情境感知',
      future4Text: '根据交流场景和文化背景自动调整语音风格。',
      impact: '社会影响',
      impactText: '多语言语音合成技术对社会的积极影响：',
      impact1: '促进全球化进程和国际合作',
      impact2: '保护和传承语言文化多样性',
      impact3: '增强残障人士的沟通能力',
      impact4: '推动教育资源的全球共享',
      impact5: '提升移民和难民的社会融入',
      bestPractices: '实施建议',
      practicesText: '成功实施多语言语音合成的建议：',
      practice1Title: '需求分析',
      practice1Text: '明确目标用户群体和主要使用场景，选择合适的语言组合。',
      practice2Title: '质量控制',
      practice2Text: '建立多语言语音质量评估体系，确保用户体验的一致性。',
      practice3Title: '文化适应',
      practice3Text: '与本地化专家合作，确保语音输出符合目标文化的表达习惯。',
      practice4Title: '持续优化',
      practice4Text: '收集用户反馈，不断改进多语言语音的准确性和自然度。',
      conclusion: '结论',
      conclusionText: '多语言语音合成技术正在重新定义全球交流的方式。它不仅是技术进步的体现，更是构建包容性数字世界的重要工具。随着技术的不断发展和完善，我们有理由相信，语言障碍将不再是阻碍人类交流和合作的因素。这项技术将帮助我们建设一个更加连接、理解和包容的全球社区，让每个人都能在数字时代中找到自己的声音。'
    },
    en: {
      title: 'Multilingual Voice Synthesis: Breaking Language Barriers',
      subtitle: 'Learn how advanced multilingual voice synthesis is making global communication more accessible and inclusive.',
      author: 'Voice Workshop Team',
      date: 'August 10, 2024',
      readTime: '8 min read',
      category: 'Technology',
      backToBlog: 'Back to Blog',
      shareArticle: 'Share Article',
      tableOfContents: 'Table of Contents',
      introduction: 'Language No Longer a Barrier',
      introText: 'In today\'s globalized world, language barriers remain one of the main factors hindering effective communication. The emergence of multilingual voice synthesis technology is changing this situation. This technology can not only seamlessly convert between different languages but also maintain the original tone, emotion, and speaking style. From international business meetings to multilingual educational platforms, from global media production to cross-cultural communication, multilingual voice synthesis is building bridges for global communication.',
      technicalBreakthroughs: 'Technical Breakthroughs',
      technicalText: 'The development of multilingual voice synthesis technology has experienced significant breakthroughs:',
      tech1Title: 'Cross-Language Voice Conversion',
      tech1Text: 'Latest neural network models can understand the underlying semantics of speech and convert voice to different languages while maintaining speaker characteristics.',
      tech2Title: 'Zero-Shot Language Generation',
      tech2Text: 'Advanced models can generate natural speech in a language without specific training data for that language.',
      tech3Title: 'Emotion and Style Preservation',
      tech3Text: 'Technology can identify and maintain the emotional coloring, tonal variations, and personal speaking style of the original voice.',
      tech4Title: 'Real-Time Processing Capability',
      tech4Text: 'Low-latency processing algorithms make real-time multilingual voice conversion possible.',
      applications: 'Application Areas',
      applicationsText: 'Multilingual voice synthesis technology shows great potential in various fields:',
      app1Title: 'International Business Communication',
      app1List: [
        'Real-time translation for multilingual meetings',
        'Cross-national team collaboration platforms',
        'International customer service hotlines',
        'Global marketing content localization'
      ],
      app2Title: 'Education and Training',
      app2List: [
        'Multilingual online course production',
        'Language learning assistance tools',
        'International academic conference interpretation',
        'Cross-cultural educational resource development'
      ],
      app3Title: 'Media and Entertainment',
      app3List: [
        'Multilingual dubbing for films and TV',
        'International news broadcasting',
        'Multilingual podcast version production',
        'Game character multilingual dialogue'
      ],
      app4Title: 'Public Services',
      app4List: [
        'Government information multilingual release',
        'Emergency broadcast systems',
        'Medical service language support',
        'Tourism information multilingual guidance'
      ],
      benefits: 'Core Advantages',
      benefitsText: 'Main advantages brought by multilingual voice synthesis technology:',
      benefit1: 'Eliminate language barriers and promote global communication',
      benefit2: 'Reduce costs of multilingual content production',
      benefit3: 'Improve user experience of internationalized products',
      benefit4: 'Support digital preservation of minority languages',
      benefit5: 'Accelerate cross-cultural knowledge dissemination',
      benefit6: 'Enhance inclusivity and accessibility',
      challenges: 'Technical Challenges',
      challengesText: 'Despite continuous technological progress, multilingual voice synthesis still faces challenges:',
      challenge1Title: 'Language Complexity',
      challenge1Text: 'Different languages have significant differences in phonetic structure, tonal patterns, and pronunciation rules, requiring specialized technical processing.',
      challenge2Title: 'Cultural Adaptability',
      challenge2Text: 'Voice synthesis needs to consider expression habits and social etiquette in different cultural backgrounds.',
      challenge3Title: 'Dialects and Accents',
      challenge3Text: 'Different dialects and regional accents within the same language add complexity to technical implementation.',
      challenge4Title: 'Quality Consistency',
      challenge4Text: 'Ensuring that voice quality for all supported languages meets unified high standards remains a technical challenge.',
      future: 'Future Development',
      futureText: 'Development trends of multilingual voice synthesis technology:',
      future1Title: 'More Language Support',
      future1Text: 'Expansion to more languages, including digital preservation of endangered languages.',
      future2Title: 'Personalized Customization',
      future2Text: 'Providing customized multilingual voice solutions for different user groups.',
      future3Title: 'Real-Time Interaction',
      future3Text: 'Achieving truly real-time multilingual dialogue and communication.',
      future4Title: 'Context Awareness',
      future4Text: 'Automatically adjusting voice style based on communication scenarios and cultural backgrounds.',
      impact: 'Social Impact',
      impactText: 'Positive impact of multilingual voice synthesis technology on society:',
      impact1: 'Promote globalization and international cooperation',
      impact2: 'Protect and inherit linguistic and cultural diversity',
      impact3: 'Enhance communication capabilities for people with disabilities',
      impact4: 'Promote global sharing of educational resources',
      impact5: 'Improve social integration for immigrants and refugees',
      bestPractices: 'Implementation Recommendations',
      practicesText: 'Recommendations for successful implementation of multilingual voice synthesis:',
      practice1Title: 'Needs Analysis',
      practice1Text: 'Clearly define target user groups and main use scenarios, select appropriate language combinations.',
      practice2Title: 'Quality Control',
      practice2Text: 'Establish multilingual voice quality assessment systems to ensure consistency of user experience.',
      practice3Title: 'Cultural Adaptation',
      practice3Text: 'Collaborate with localization experts to ensure voice output conforms to target culture expression habits.',
      practice4Title: 'Continuous Optimization',
      practice4Text: 'Collect user feedback and continuously improve accuracy and naturalness of multilingual voice.',
      conclusion: 'Conclusion',
      conclusionText: 'Multilingual voice synthesis technology is redefining how global communication works. It is not only a manifestation of technological progress but also an important tool for building an inclusive digital world. As technology continues to develop and improve, we have reason to believe that language barriers will no longer be factors hindering human communication and cooperation. This technology will help us build a more connected, understanding, and inclusive global community, allowing everyone to find their voice in the digital age.'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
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
              <span className="inline-block px-3 py-1 bg-cyan-500/30 rounded-full text-sm font-medium">
                {t.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{t.title}</h1>
            <p className="text-xl text-cyan-100 mb-6">{t.subtitle}</p>
            <div className="flex items-center justify-center gap-6 text-cyan-200">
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
            <BookOpen className="w-5 h-5 text-cyan-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t.tableOfContents}</h2>
          </div>
          <nav className="grid md:grid-cols-2 gap-2">
            <a href="#introduction" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.introduction}</a>
            <a href="#technical-breakthroughs" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.technicalBreakthroughs}</a>
            <a href="#applications" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.applications}</a>
            <a href="#benefits" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.benefits}</a>
            <a href="#challenges" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.challenges}</a>
            <a href="#future" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.future}</a>
            <a href="#impact" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.impact}</a>
            <a href="#best-practices" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.bestPractices}</a>
            <a href="#conclusion" className="block text-cyan-600 dark:text-cyan-400 hover:underline">{t.conclusion}</a>
          </nav>
        </div>

        {/* Article Content */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {/* Introduction */}
          <section id="introduction" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Languages className="w-8 h-8 text-cyan-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.introduction}</h2>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.introText}
            </p>
          </section>

          {/* Technical Breakthroughs */}
          <section id="technical-breakthroughs" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.technicalBreakthroughs}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.technicalText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.tech1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.tech1Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.tech2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.tech2Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.tech3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.tech3Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.tech4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.tech4Text}</p>
              </div>
            </div>
          </section>

          {/* Applications */}
          <section id="applications" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Map className="w-8 h-8 text-green-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.applications}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.applicationsText}</p>
            
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">{t.app1Title}</h3>
                <ul className="space-y-2">
                  {t.app1List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-200 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-blue-100">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">{t.app2Title}</h3>
                <ul className="space-y-2">
                  {t.app2List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-200 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-green-100">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">{t.app3Title}</h3>
                <ul className="space-y-2">
                  {t.app3List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-200 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-purple-100">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">{t.app4Title}</h3>
                <ul className="space-y-2">
                  {t.app4List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-orange-200 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-orange-100">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section id="benefits" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-purple-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.benefits}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.benefitsText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.benefit1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.benefit2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.benefit3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.benefit4}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.benefit5}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.benefit6}</span>
              </li>
            </ul>
          </section>

          {/* Challenges */}
          <section id="challenges" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.challenges}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.challengesText}</p>
            
            <div className="space-y-6">
              <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.challenge1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.challenge1Text}</p>
              </div>
              
              <div className="border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.challenge2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.challenge2Text}</p>
              </div>
              
              <div className="border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.challenge3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.challenge3Text}</p>
              </div>
              
              <div className="border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.challenge4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.challenge4Text}</p>
              </div>
            </div>
          </section>

          {/* Future */}
          <section id="future" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.future}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.futureText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.future1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.future1Text}</p>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.future2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.future2Text}</p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.future3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.future3Text}</p>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.future4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.future4Text}</p>
              </div>
            </div>
          </section>

          {/* Impact */}
          <section id="impact" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.impact}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.impactText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.impact1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.impact2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.impact3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.impact4}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.impact5}</span>
              </li>
            </ul>
          </section>

          {/* Best Practices */}
          <section id="best-practices" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.bestPractices}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.practicesText}</p>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">1. {t.practice1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice1Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. {t.practice2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice2Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. {t.practice3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice3Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">4. {t.practice4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice4Text}</p>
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
        <div className="mt-8 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Share2 className="w-5 h-5" />
            <span className="font-medium">{t.shareArticle}</span>
          </div>
          <p className="text-cyan-100">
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