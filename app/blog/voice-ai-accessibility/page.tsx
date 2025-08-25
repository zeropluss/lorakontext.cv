'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Globe, ArrowLeft, Share2, BookOpen, Heart, Accessibility, Eye } from 'lucide-react';
import Link from 'next/link';

export default function VoiceAIAccessibility() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '语音AI：增强数字无障碍',
      subtitle: '探索语音AI技术如何为残障人士创造更具包容性的数字体验。',
      author: 'Voice Workshop团队',
      date: '2024年8月8日',
      readTime: '5分钟阅读',
      category: '无障碍',
      backToBlog: '返回博客',
      shareArticle: '分享文章',
      tableOfContents: '目录',
      introduction: '技术的人文关怀',
      introText: '数字无障碍不仅是技术进步的体现，更是社会包容性的重要标志。语音AI技术正在成为连接残障人士与数字世界的重要桥梁。从屏幕阅读器到语音控制界面，从实时字幕到智能翻译，这项技术正在消除数字鸿沟，让每个人都能平等地享受数字时代的便利。本文将探讨语音AI如何改善残障人士的数字体验，以及我们如何进一步推进这一领域的发展。',
      barriers: '数字障碍的现状',
      barriersText: '残障人士在数字世界中面临的主要挑战：',
      barrier1Title: '视觉障碍',
      barrier1Text: '无法看到屏幕内容，需要依赖屏幕阅读器和语音反馈来操作设备。',
      barrier2Title: '听觉障碍',
      barrier2Text: '无法听到音频内容，需要视觉替代方案如字幕和手语翻译。',
      barrier3Title: '运动障碍',
      barrier3Text: '难以使用传统输入设备，需要语音控制和替代输入方式。',
      barrier4Title: '认知障碍',
      barrier4Text: '需要简化的界面和更直观的交互方式来理解和使用数字产品。',
      solutions: '语音AI解决方案',
      solutionsText: '语音AI技术为这些挑战提供了创新解决方案：',
      solution1Title: '智能屏幕阅读',
      solution1Text: '先进的语音合成技术可以更自然地朗读屏幕内容，包括复杂的网页结构、表格数据和图像描述。',
      solution2Title: '实时语音转文本',
      solution2Text: '为听障人士提供高精度的实时字幕服务，支持多人对话和噪音环境下的语音识别。',
      solution3Title: '语音控制界面',
      solution3Text: '允许用户通过语音命令控制设备和应用程序，无需物理交互。',
      solution4Title: '个性化语音助手',
      solution4Text: '根据用户的特定需求提供定制化的语音交互体验。',
      applications: '具体应用实例',
      applicationsText: '语音AI在无障碍领域的实际应用：',
      app1Title: '教育领域',
      app1Desc: '为不同能力的学生提供平等的学习机会：',
      app1List: [
        '视障学生的教材语音朗读',
        '听障学生的实时字幕服务',
        '学习困难学生的语音笔记功能',
        '多语言学习支持'
      ],
      app2Title: '工作场所',
      app2Desc: '创造包容性的工作环境：',
      app2List: [
        '会议实时字幕和语音记录',
        '语音控制的办公软件操作',
        '邮件和文档的语音读取',
        '残障员工的定制化工具'
      ],
      app3Title: '日常生活',
      app3Desc: '提升日常生活的便利性：',
      app3List: [
        '智能家居的语音控制',
        '购物和导航的语音助手',
        '社交媒体的无障碍访问',
        '紧急情况的语音求助'
      ],
      app4Title: '医疗健康',
      app4Desc: '改善医疗服务的可及性：',
      app4List: [
        '病历和处方的语音阅读',
        '医疗咨询的实时翻译',
        '康复训练的语音指导',
        '用药提醒的智能语音'
      ],
      benefits: '带来的益处',
      benefitsText: '语音AI为残障人士带来的主要好处：',
      benefit1: '独立性：减少对他人的依赖，提高生活自主性',
      benefit2: '效率：加快信息获取和处理速度',
      benefit3: '包容性：融入主流数字生活，减少社会隔离',
      benefit4: '机会：获得更多教育和就业机会',
      benefit5: '尊严：平等地使用技术，维护个人尊严',
      benefit6: '创新：推动更多无障碍创新的发展',
      challenges: '面临的挑战',
      challengesText: '语音AI无障碍应用仍面临的挑战：',
      challenge1Title: '技术精度',
      challenge1Text: '语音识别和合成的准确性需要进一步提高，特别是在复杂环境和特殊语音模式下。',
      challenge2Title: '个性化需求',
      challenge2Text: '不同类型和程度的残障需要高度定制化的解决方案。',
      challenge3Title: '成本问题',
      challenge3Text: '高质量的无障碍技术往往成本较高，限制了普及范围。',
      challenge4Title: '标准化缺失',
      challenge4Text: '缺乏统一的无障碍技术标准和评估体系。',
      progress: '发展进展',
      progressText: '近年来语音AI无障碍领域的重要进展：',
      progress1Title: '技术突破',
      progress1Text: '语音识别精度显著提高，支持更多语言和方言，能够处理复杂的语音环境。',
      progress2Title: '产品普及',
      progress2Text: '越来越多的主流产品集成了无障碍功能，降低了使用门槛。',
      progress3Title: '政策支持',
      progress3Text: '各国政府出台相关法律法规，推动无障碍技术的发展和应用。',
      progress4Title: '社区参与',
      progress4Text: '残障人士社区积极参与产品设计和测试，提供宝贵的反馈意见。',
      future: '未来展望',
      futureText: '语音AI无障碍技术的发展方向：',
      future1: '更智能的上下文理解和个性化适应',
      future2: '跨设备无缝的无障碍体验',
      future3: 'AI驱动的实时辅助和预测功能',
      future4: '更广泛的语言和文化支持',
      future5: '与其他辅助技术的深度整合',
      recommendations: '行动建议',
      recommendationsText: '推进语音AI无障碍发展的建议：',
      rec1Title: '开发者责任',
      rec1Text: '在产品设计初期就考虑无障碍需求，采用通用设计原则。',
      rec2Title: '用户参与',
      rec2Text: '让残障人士参与整个开发过程，从需求分析到产品测试。',
      rec3Title: '政策支持',
      rec3Text: '制定和完善相关法律法规，建立无障碍技术标准和认证体系。',
      rec4Title: '社会意识',
      rec4Text: '提高公众对数字无障碍的认识和重视程度。',
      conclusion: '结论',
      conclusionText: '语音AI技术正在为构建一个更加包容的数字社会贡献力量。它不仅是技术创新的体现，更是人文关怀的实践。随着技术的不断发展和社会意识的提高，我们有理由相信，未来的数字世界将真正实现"无障碍"，让每个人都能平等地享受科技进步带来的便利。这需要技术人员、政策制定者、残障人士群体以及整个社会的共同努力，让科技的发展真正服务于所有人。'
    },
    en: {
      title: 'Voice AI: Enhancing Digital Accessibility',
      subtitle: 'Discover how voice AI technology is creating more inclusive digital experiences for people with disabilities.',
      author: 'Voice Workshop Team',
      date: 'August 8, 2024',
      readTime: '5 min read',
      category: 'Accessibility',
      backToBlog: 'Back to Blog',
      shareArticle: 'Share Article',
      tableOfContents: 'Table of Contents',
      introduction: 'Technology with Human Care',
      introText: 'Digital accessibility is not only a manifestation of technological progress but also an important sign of social inclusivity. Voice AI technology is becoming an important bridge connecting people with disabilities to the digital world. From screen readers to voice control interfaces, from real-time subtitles to intelligent translation, this technology is eliminating the digital divide and allowing everyone to equally enjoy the conveniences of the digital age. This article explores how voice AI improves the digital experience for people with disabilities and how we can further advance development in this field.',
      barriers: 'Current State of Digital Barriers',
      barriersText: 'Main challenges faced by people with disabilities in the digital world:',
      barrier1Title: 'Visual Impairments',
      barrier1Text: 'Unable to see screen content, need to rely on screen readers and voice feedback to operate devices.',
      barrier2Title: 'Hearing Impairments',
      barrier2Text: 'Unable to hear audio content, need visual alternatives like subtitles and sign language translation.',
      barrier3Title: 'Motor Impairments',
      barrier3Text: 'Difficulty using traditional input devices, need voice control and alternative input methods.',
      barrier4Title: 'Cognitive Impairments',
      barrier4Text: 'Need simplified interfaces and more intuitive interaction methods to understand and use digital products.',
      solutions: 'Voice AI Solutions',
      solutionsText: 'Voice AI technology provides innovative solutions to these challenges:',
      solution1Title: 'Intelligent Screen Reading',
      solution1Text: 'Advanced voice synthesis technology can more naturally read screen content, including complex web structures, table data, and image descriptions.',
      solution2Title: 'Real-time Speech-to-Text',
      solution2Text: 'Provides high-precision real-time subtitle services for hearing-impaired individuals, supporting multi-person conversations and speech recognition in noisy environments.',
      solution3Title: 'Voice Control Interfaces',
      solution3Text: 'Allows users to control devices and applications through voice commands without physical interaction.',
      solution4Title: 'Personalized Voice Assistants',
      solution4Text: 'Provides customized voice interaction experiences based on users\' specific needs.',
      applications: 'Specific Application Examples',
      applicationsText: 'Practical applications of voice AI in the accessibility field:',
      app1Title: 'Education',
      app1Desc: 'Providing equal learning opportunities for students with different abilities:',
      app1List: [
        'Voice reading of textbooks for visually impaired students',
        'Real-time subtitle services for hearing-impaired students',
        'Voice note functions for students with learning difficulties',
        'Multilingual learning support'
      ],
      app2Title: 'Workplace',
      app2Desc: 'Creating inclusive work environments:',
      app2List: [
        'Real-time meeting subtitles and voice recording',
        'Voice-controlled office software operations',
        'Voice reading of emails and documents',
        'Customized tools for employees with disabilities'
      ],
      app3Title: 'Daily Life',
      app3Desc: 'Enhancing convenience in daily life:',
      app3List: [
        'Voice control of smart homes',
        'Voice assistants for shopping and navigation',
        'Accessible access to social media',
        'Voice help in emergency situations'
      ],
      app4Title: 'Healthcare',
      app4Desc: 'Improving accessibility of medical services:',
      app4List: [
        'Voice reading of medical records and prescriptions',
        'Real-time translation for medical consultations',
        'Voice guidance for rehabilitation training',
        'Intelligent voice medication reminders'
      ],
      benefits: 'Benefits Provided',
      benefitsText: 'Main benefits voice AI brings to people with disabilities:',
      benefit1: 'Independence: Reducing dependence on others, improving life autonomy',
      benefit2: 'Efficiency: Accelerating information acquisition and processing speed',
      benefit3: 'Inclusivity: Integrating into mainstream digital life, reducing social isolation',
      benefit4: 'Opportunities: Gaining more educational and employment opportunities',
      benefit5: 'Dignity: Using technology equally, maintaining personal dignity',
      benefit6: 'Innovation: Driving development of more accessible innovations',
      challenges: 'Challenges Faced',
      challengesText: 'Challenges still faced by voice AI accessibility applications:',
      challenge1Title: 'Technical Precision',
      challenge1Text: 'The accuracy of speech recognition and synthesis needs further improvement, especially in complex environments and special speech patterns.',
      challenge2Title: 'Personalized Needs',
      challenge2Text: 'Different types and degrees of disabilities require highly customized solutions.',
      challenge3Title: 'Cost Issues',
      challenge3Text: 'High-quality accessibility technology often has high costs, limiting widespread adoption.',
      challenge4Title: 'Lack of Standardization',
      challenge4Text: 'Lack of unified accessibility technology standards and evaluation systems.',
      progress: 'Development Progress',
      progressText: 'Important progress in the voice AI accessibility field in recent years:',
      progress1Title: 'Technical Breakthroughs',
      progress1Text: 'Speech recognition accuracy has significantly improved, supporting more languages and dialects, capable of handling complex speech environments.',
      progress2Title: 'Product Popularization',
      progress2Text: 'More mainstream products integrate accessibility features, lowering usage barriers.',
      progress3Title: 'Policy Support',
      progress3Text: 'Governments worldwide have introduced relevant laws and regulations to promote development and application of accessibility technology.',
      progress4Title: 'Community Participation',
      progress4Text: 'Communities of people with disabilities actively participate in product design and testing, providing valuable feedback.',
      future: 'Future Outlook',
      futureText: 'Development directions for voice AI accessibility technology:',
      future1: 'More intelligent contextual understanding and personalized adaptation',
      future2: 'Seamless cross-device accessibility experiences',
      future3: 'AI-driven real-time assistance and predictive functions',
      future4: 'Broader language and cultural support',
      future5: 'Deep integration with other assistive technologies',
      recommendations: 'Action Recommendations',
      recommendationsText: 'Recommendations for advancing voice AI accessibility development:',
      rec1Title: 'Developer Responsibility',
      rec1Text: 'Consider accessibility needs from the initial product design phase, adopt universal design principles.',
      rec2Title: 'User Participation',
      rec2Text: 'Involve people with disabilities throughout the development process, from needs analysis to product testing.',
      rec3Title: 'Policy Support',
      rec3Text: 'Formulate and improve relevant laws and regulations, establish accessibility technology standards and certification systems.',
      rec4Title: 'Social Awareness',
      rec4Text: 'Raise public awareness and attention to digital accessibility.',
      conclusion: 'Conclusion',
      conclusionText: 'Voice AI technology is contributing to building a more inclusive digital society. It is not only a manifestation of technological innovation but also a practice of humanistic care. With continuous technological development and increasing social awareness, we have reason to believe that the future digital world will truly achieve "accessibility," allowing everyone to equally enjoy the conveniences brought by technological progress. This requires joint efforts from technologists, policymakers, communities of people with disabilities, and society as a whole, to make technological development truly serve everyone.'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white">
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
              <span className="inline-block px-3 py-1 bg-emerald-500/30 rounded-full text-sm font-medium">
                {t.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{t.title}</h1>
            <p className="text-xl text-emerald-100 mb-6">{t.subtitle}</p>
            <div className="flex items-center justify-center gap-6 text-emerald-200">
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
            <BookOpen className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t.tableOfContents}</h2>
          </div>
          <nav className="grid md:grid-cols-2 gap-2">
            <a href="#introduction" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.introduction}</a>
            <a href="#barriers" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.barriers}</a>
            <a href="#solutions" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.solutions}</a>
            <a href="#applications" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.applications}</a>
            <a href="#benefits" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.benefits}</a>
            <a href="#challenges" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.challenges}</a>
            <a href="#progress" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.progress}</a>
            <a href="#future" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.future}</a>
            <a href="#recommendations" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.recommendations}</a>
            <a href="#conclusion" className="block text-emerald-600 dark:text-emerald-400 hover:underline">{t.conclusion}</a>
          </nav>
        </div>

        {/* Article Content */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {/* Introduction */}
          <section id="introduction" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-8 h-8 text-emerald-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.introduction}</h2>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.introText}
            </p>
          </section>

          {/* Barriers */}
          <section id="barriers" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-8 h-8 text-red-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.barriers}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.barriersText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.barrier1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.barrier1Text}</p>
              </div>
              
              <div className="border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.barrier2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.barrier2Text}</p>
              </div>
              
              <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.barrier3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.barrier3Text}</p>
              </div>
              
              <div className="border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.barrier4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.barrier4Text}</p>
              </div>
            </div>
          </section>

          {/* Solutions */}
          <section id="solutions" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Accessibility className="w-8 h-8 text-green-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.solutions}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.solutionsText}</p>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-8">
                <h3 className="text-xl font-bold mb-3">{t.solution1Title}</h3>
                <p className="text-blue-100">{t.solution1Text}</p>
              </div>
              
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-8">
                <h3 className="text-xl font-bold mb-3">{t.solution2Title}</h3>
                <p className="text-green-100">{t.solution2Text}</p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-8">
                <h3 className="text-xl font-bold mb-3">{t.solution3Title}</h3>
                <p className="text-purple-100">{t.solution3Text}</p>
              </div>
              
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-8">
                <h3 className="text-xl font-bold mb-3">{t.solution4Title}</h3>
                <p className="text-orange-100">{t.solution4Text}</p>
              </div>
            </div>
          </section>

          {/* Applications */}
          <section id="applications" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.applications}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.applicationsText}</p>
            
            <div className="space-y-8">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.app1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{t.app1Desc}</p>
                <ul className="space-y-2">
                  {t.app1List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-600 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.app2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{t.app2Desc}</p>
                <ul className="space-y-2">
                  {t.app2List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-600 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.app3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{t.app3Desc}</p>
                <ul className="space-y-2">
                  {t.app3List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-600 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.app4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{t.app4Desc}</p>
                <ul className="space-y-2">
                  {t.app4List.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-600 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section id="benefits" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.benefits}</h2>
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

          {/* Progress */}
          <section id="progress" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.progress}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.progressText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.progress1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.progress1Text}</p>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.progress2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.progress2Text}</p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.progress3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.progress3Text}</p>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.progress4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.progress4Text}</p>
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
            </ul>
          </section>

          {/* Recommendations */}
          <section id="recommendations" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.recommendations}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">{t.recommendationsText}</p>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.rec1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.rec1Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.rec2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.rec2Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.rec3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.rec3Text}</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.rec4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.rec4Text}</p>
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
        <div className="mt-8 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Share2 className="w-5 h-5" />
            <span className="font-medium">{t.shareArticle}</span>
          </div>
          <p className="text-emerald-100">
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