'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Globe, ArrowLeft, Share2, BookOpen, Shield, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function VoiceCloningEthics() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '语音克隆技术：伦理与最佳实践',
      subtitle: '了解现代应用中语音克隆技术的伦理考量和负责任使用。',
      author: 'Voice Workshop团队',
      date: '2024年8月18日',
      readTime: '7分钟阅读',
      category: '伦理',
      backToBlog: '返回博客',
      shareArticle: '分享文章',
      tableOfContents: '目录',
      introduction: '引言',
      introText: '语音克隆技术的快速发展为我们带来了前所未有的可能性，但同时也引发了重要的伦理问题。作为一项能够复制任何人声音的强大技术，语音克隆需要我们在追求创新的同时，认真考虑其对社会、隐私和安全的影响。本文将探讨语音克隆技术的伦理考量以及如何负责任地使用这项技术。',
      ethicalConcerns: '伦理关注点',
      ethicalConcernsText: '语音克隆技术引发了多个重要的伦理问题：',
      concern1Title: '身份盗用和欺诈',
      concern1Text: '恶意行为者可能使用语音克隆技术冒充他人，进行诈骗或传播虚假信息。这种技术滥用可能对个人和社会造成严重伤害。',
      concern2Title: '隐私和同意',
      concern2Text: '克隆某人的声音应该需要明确的同意。然而，在数字时代，获取某人的语音样本变得相对容易，这引发了关于隐私边界的问题。',
      concern3Title: '死者声音的使用',
      concern3Text: '使用已故人员的声音进行商业或其他目的是否道德？这个问题涉及遗产权利和家属同意等复杂法律问题。',
      concern4Title: '就业影响',
      concern4Text: 'AI语音技术可能取代配音演员、播音员等职业，这对相关从业者的生计产生影响。',
      bestPractices: '最佳实践',
      bestPracticesText: '为了负责任地使用语音克隆技术，我们建议遵循以下最佳实践：',
      practice1Title: '获得明确同意',
      practice1Text: '在克隆任何人的声音之前，必须获得该人的明确、知情的同意。这包括解释技术的用途和潜在风险。',
      practice2Title: '透明度和披露',
      practice2Text: '当使用AI生成的语音时，应该清楚地标识和披露，让听众知道这是合成语音而非真人语音。',
      practice3Title: '限制使用范围',
      practice3Text: '只在授权的范围内使用克隆语音，避免将技术用于可能造成伤害的目的。',
      practice4Title: '安全措施',
      practice4Text: '实施严格的安全措施来保护语音数据和生成的内容，防止未经授权的访问和滥用。',
      legalFramework: '法律框架',
      legalFrameworkText: '目前，各国政府和监管机构正在努力制定相关法律框架：',
      legal1: '个人数据保护法规的适用',
      legal2: '肖像权和声音权的保护',
      legal3: '虚假信息和欺诈的法律后果',
      legal4: '行业标准和认证要求',
      industryResponse: '行业响应',
      industryResponseText: '科技行业正在采取多项措施来应对这些挑战：',
      response1Title: '技术解决方案',
      response1Text: '开发语音真实性检测技术，帮助识别合成语音，以及实施数字水印和区块链认证。',
      response2Title: '行业自律',
      response2Text: '制定行业道德准则和最佳实践指南，建立专业协会和认证体系。',
      response3Title: '公众教育',
      response3Text: '提高公众对语音克隆技术的认识，教育用户如何识别和应对潜在威胁。',
      recommendations: '建议',
      recommendationsText: '为了促进语音克隆技术的负责任发展，我们建议：',
      recommendation1: '加强国际合作，制定统一的伦理标准',
      recommendation2: '投资于检测和防护技术的研发',
      recommendation3: '建立多方对话机制，包括技术专家、伦理学家、法律专家和公众',
      recommendation4: '制定明确的使用指南和违规后果',
      conclusion: '结论',
      conclusionText: '语音克隆技术具有巨大的潜力，可以为教育、娱乐、无障碍服务等领域带来积极变化。然而，我们必须在享受技术便利的同时，认真对待其伦理影响。通过建立合适的法律框架、技术标准和社会规范，我们可以确保这项技术为人类福祉服务，而不是成为伤害的工具。每个参与者——从开发者到用户——都有责任确保语音克隆技术的负责任使用。'
    },
    en: {
      title: 'Voice Cloning Technology: Ethics and Best Practices',
      subtitle: 'Understanding the ethical considerations and responsible use of voice cloning technology in modern applications.',
      author: 'Voice Workshop Team',
      date: 'August 18, 2024',
      readTime: '7 min read',
      category: 'Ethics',
      backToBlog: 'Back to Blog',
      shareArticle: 'Share Article',
      tableOfContents: 'Table of Contents',
      introduction: 'Introduction',
      introText: 'The rapid development of voice cloning technology has brought unprecedented possibilities, but it has also raised important ethical questions. As a powerful technology capable of replicating anyone\'s voice, voice cloning requires us to seriously consider its impact on society, privacy, and security while pursuing innovation. This article explores the ethical considerations of voice cloning technology and how to use this technology responsibly.',
      ethicalConcerns: 'Ethical Concerns',
      ethicalConcernsText: 'Voice cloning technology raises several important ethical issues:',
      concern1Title: 'Identity Theft and Fraud',
      concern1Text: 'Malicious actors could use voice cloning technology to impersonate others, conduct scams, or spread false information. Such misuse of technology could cause serious harm to individuals and society.',
      concern2Title: 'Privacy and Consent',
      concern2Text: 'Cloning someone\'s voice should require explicit consent. However, in the digital age, obtaining someone\'s voice samples has become relatively easy, raising questions about privacy boundaries.',
      concern3Title: 'Use of Deceased Persons\' Voices',
      concern3Text: 'Is it ethical to use the voices of deceased individuals for commercial or other purposes? This question involves complex legal issues including estate rights and family consent.',
      concern4Title: 'Employment Impact',
      concern4Text: 'AI voice technology may replace voice actors, broadcasters, and other professions, affecting the livelihoods of related practitioners.',
      bestPractices: 'Best Practices',
      bestPracticesText: 'To use voice cloning technology responsibly, we recommend following these best practices:',
      practice1Title: 'Obtain Clear Consent',
      practice1Text: 'Before cloning anyone\'s voice, explicit and informed consent must be obtained. This includes explaining the purpose of the technology and potential risks.',
      practice2Title: 'Transparency and Disclosure',
      practice2Text: 'When using AI-generated voices, they should be clearly identified and disclosed, letting listeners know this is synthetic voice rather than genuine human voice.',
      practice3Title: 'Limit Usage Scope',
      practice3Text: 'Only use cloned voices within authorized scope, avoiding using the technology for purposes that could cause harm.',
      practice4Title: 'Security Measures',
      practice4Text: 'Implement strict security measures to protect voice data and generated content, preventing unauthorized access and misuse.',
      legalFramework: 'Legal Framework',
      legalFrameworkText: 'Currently, governments and regulatory agencies worldwide are working to establish relevant legal frameworks:',
      legal1: 'Application of personal data protection regulations',
      legal2: 'Protection of image rights and voice rights',
      legal3: 'Legal consequences of false information and fraud',
      legal4: 'Industry standards and certification requirements',
      industryResponse: 'Industry Response',
      industryResponseText: 'The technology industry is taking several measures to address these challenges:',
      response1Title: 'Technical Solutions',
      response1Text: 'Developing voice authenticity detection technologies to help identify synthetic voices, and implementing digital watermarking and blockchain authentication.',
      response2Title: 'Industry Self-Regulation',
      response2Text: 'Establishing industry ethical guidelines and best practice guides, creating professional associations and certification systems.',
      response3Title: 'Public Education',
      response3Text: 'Raising public awareness of voice cloning technology, educating users on how to identify and respond to potential threats.',
      recommendations: 'Recommendations',
      recommendationsText: 'To promote responsible development of voice cloning technology, we recommend:',
      recommendation1: 'Strengthen international cooperation to establish unified ethical standards',
      recommendation2: 'Invest in research and development of detection and protection technologies',
      recommendation3: 'Establish multi-party dialogue mechanisms, including technical experts, ethicists, legal experts, and the public',
      recommendation4: 'Develop clear usage guidelines and consequences for violations',
      conclusion: 'Conclusion',
      conclusionText: 'Voice cloning technology has enormous potential to bring positive changes to fields such as education, entertainment, and accessibility services. However, we must seriously consider its ethical implications while enjoying the convenience of technology. By establishing appropriate legal frameworks, technical standards, and social norms, we can ensure that this technology serves human welfare rather than becoming a tool for harm. Every participant—from developers to users—has the responsibility to ensure responsible use of voice cloning technology.'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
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
              <span className="inline-block px-3 py-1 bg-red-500/30 rounded-full text-sm font-medium">
                {t.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{t.title}</h1>
            <p className="text-xl text-red-100 mb-6">{t.subtitle}</p>
            <div className="flex items-center justify-center gap-6 text-red-200">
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
            <BookOpen className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t.tableOfContents}</h2>
          </div>
          <nav className="space-y-2">
            <a href="#introduction" className="block text-red-600 dark:text-red-400 hover:underline">{t.introduction}</a>
            <a href="#ethical-concerns" className="block text-red-600 dark:text-red-400 hover:underline">{t.ethicalConcerns}</a>
            <a href="#best-practices" className="block text-red-600 dark:text-red-400 hover:underline">{t.bestPractices}</a>
            <a href="#legal-framework" className="block text-red-600 dark:text-red-400 hover:underline">{t.legalFramework}</a>
            <a href="#industry-response" className="block text-red-600 dark:text-red-400 hover:underline">{t.industryResponse}</a>
            <a href="#recommendations" className="block text-red-600 dark:text-red-400 hover:underline">{t.recommendations}</a>
            <a href="#conclusion" className="block text-red-600 dark:text-red-400 hover:underline">{t.conclusion}</a>
          </nav>
        </div>

        {/* Article Content */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {/* Introduction */}
          <section id="introduction" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.introduction}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.introText}
            </p>
          </section>

          {/* Ethical Concerns */}
          <section id="ethical-concerns" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.ethicalConcerns}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.ethicalConcernsText}</p>
            
            <div className="space-y-6">
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.concern1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.concern1Text}</p>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.concern2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.concern2Text}</p>
              </div>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.concern3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.concern3Text}</p>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{t.concern4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.concern4Text}</p>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section id="best-practices" className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-green-500" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.bestPractices}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.bestPracticesText}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice1Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice1Text}</p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice2Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice2Text}</p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice3Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice3Text}</p>
              </div>
              
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t.practice4Title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t.practice4Text}</p>
              </div>
            </div>
          </section>

          {/* Legal Framework */}
          <section id="legal-framework" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.legalFramework}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.legalFrameworkText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.legal1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.legal2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.legal3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.legal4}</span>
              </li>
            </ul>
          </section>

          {/* Industry Response */}
          <section id="industry-response" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.industryResponse}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.industryResponseText}</p>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">{t.response1Title}</h3>
                <p className="text-blue-100">{t.response1Text}</p>
              </div>
              
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">{t.response2Title}</h3>
                <p className="text-green-100">{t.response2Text}</p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">{t.response3Title}</h3>
                <p className="text-purple-100">{t.response3Text}</p>
              </div>
            </div>
          </section>

          {/* Recommendations */}
          <section id="recommendations" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.recommendations}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t.recommendationsText}</p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.recommendation1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.recommendation2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.recommendation3}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-600 dark:text-gray-300">{t.recommendation4}</span>
              </li>
            </ul>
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
        <div className="mt-8 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Share2 className="w-5 h-5" />
            <span className="font-medium">{t.shareArticle}</span>
          </div>
          <p className="text-red-100">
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