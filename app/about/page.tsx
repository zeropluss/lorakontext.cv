'use client';

import { useState } from 'react';
import { Mic, Users, Globe, Award, Target, Heart } from 'lucide-react';

export default function AboutPage() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '关于语音工坊',
      subtitle: '专业AI语音生成平台，为全球用户提供高质量语音合成服务',
      mission: '我们的使命',
      missionText: '语音工坊致力于为内容创作者、教育工作者、企业用户和个人用户提供最先进的AI语音生成技术。我们相信每个人都应该能够轻松创建专业质量的语音内容，无论是用于教学、商业展示还是个人项目。',
      vision: '我们的愿景',
      visionText: '成为全球领先的AI语音合成平台，通过不断创新的技术和用户体验，帮助用户突破语言和技术障碍，释放创意潜能。我们致力于构建一个包容性的平台，让每个人都能享受到AI技术带来的便利。',
      team: '我们的团队',
      teamIntro: '语音工坊由一支充满激情的技术团队创建，团队成员来自人工智能、语音技术和用户体验设计等各个领域。我们深知优质用户体验的重要性，始终以用户需求为核心，持续改进我们的产品和服务。',
      values: '核心价值观',
      innovation: '创新',
      innovationDesc: '持续探索最新的AI技术，为用户带来更好的语音生成体验',
      quality: '品质',
      qualityDesc: '严格的质量标准，确保每一个生成的语音都达到专业水准',
      accessibility: '便民',
      accessibilityDesc: '简化复杂技术，让每个用户都能轻松使用我们的服务',
      contact: '联系我们',
      contactText: '如果您有任何问题、建议或合作意向，欢迎通过以下方式联系我们：'
    },
    en: {
      title: 'About Voice Workshop',
      subtitle: 'Professional AI voice generation platform providing high-quality voice synthesis services for global users',
      mission: 'Our Mission',
      missionText: 'Voice Workshop is dedicated to providing the most advanced AI voice generation technology for content creators, educators, business users, and individual users. We believe that everyone should be able to easily create professional-quality voice content, whether for teaching, business presentations, or personal projects.',
      vision: 'Our Vision',
      visionText: 'To become the world\'s leading AI voice synthesis platform, helping users break through language and technical barriers and unleash creative potential through continuously innovative technology and user experience. We are committed to building an inclusive platform where everyone can enjoy the convenience brought by AI technology.',
      team: 'Our Team',
      teamIntro: 'Voice Workshop was created by a passionate technology team with members from various fields including artificial intelligence, voice technology, and user experience design. We understand the importance of excellent user experience and always focus on user needs, continuously improving our products and services.',
      values: 'Core Values',
      innovation: 'Innovation',
      innovationDesc: 'Continuously exploring the latest AI technologies to bring users better voice generation experiences',
      quality: 'Quality',
      qualityDesc: 'Strict quality standards ensuring every generated voice meets professional standards',
      accessibility: 'Accessibility',
      accessibilityDesc: 'Simplifying complex technology so every user can easily use our services',
      contact: 'Contact Us',
      contactText: 'If you have any questions, suggestions, or cooperation intentions, please feel free to contact us through the following methods:'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-center mb-8">
            <div></div>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.mission}</h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {t.missionText}
          </p>
        </section>

        {/* Vision */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-8 h-8 text-purple-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.vision}</h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {t.visionText}
          </p>
        </section>

        {/* Team */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-green-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.team}</h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
            {t.teamIntro}
          </p>
          
          {/* Team Stats */}
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500 mb-2">5+</div>
              <div className="text-gray-600 dark:text-gray-300">
                {locale === 'zh' ? '年技术经验' : 'Years of Experience'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-500 mb-2">10k+</div>
              <div className="text-gray-600 dark:text-gray-300">
                {locale === 'zh' ? '满意用户' : 'Satisfied Users'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-500 mb-2">20+</div>
              <div className="text-gray-600 dark:text-gray-300">
                {locale === 'zh' ? '语音角色' : 'Voice Characters'}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.values}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t.innovation}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t.innovationDesc}</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t.quality}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t.qualityDesc}</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t.accessibility}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t.accessibilityDesc}</p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t.contact}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">{t.contactText}</p>
          <div className="flex justify-center">
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors"
            >
              {locale === 'zh' ? '联系我们' : 'Contact Us'}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}