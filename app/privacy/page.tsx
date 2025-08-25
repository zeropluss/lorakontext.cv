'use client';

import { useState } from 'react';
import { Shield, Eye, Cookie, Lock, Globe, FileText } from 'lucide-react';

export default function PrivacyPage() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '隐私政策',
      subtitle: '我们重视您的隐私，本政策详细说明我们如何收集、使用和保护您的个人信息',
      lastUpdated: '最后更新：2024年8月25日',
      overview: '概览',
      overviewText: '语音工坊（"我们"、"我们的"或"本网站"）尊重您的隐私权。本隐私政策解释了我们在您使用我们的网站和服务时收集、使用、披露和保护信息的做法。',
      infoCollected: '我们收集的信息',
      personalInfo: '个人信息',
      personalInfoText: '当您使用我们的服务时，我们可能会收集以下个人信息：',
      personalInfoList: [
        '姓名和联系方式（电子邮件地址、电话号码）',
        '账户信息（用户名、密码）',
        '使用偏好和设置',
        '您上传的语音文件和文本内容',
        '支付信息（通过第三方支付处理器处理）'
      ],
      techInfo: '技术信息',
      techInfoText: '我们自动收集某些技术信息：',
      techInfoList: [
        'IP地址和设备信息',
        '浏览器类型和版本',
        '操作系统信息',
        'Cookie和类似技术数据',
        '网站使用统计和分析数据'
      ],
      howWeUse: '我们如何使用您的信息',
      useList: [
        '提供和改进我们的语音生成服务',
        '处理您的请求和交易',
        '发送服务相关通知和更新',
        '提供客户支持',
        '进行安全监控和欺诈防护',
        '遵守法律义务'
      ],
      thirdParty: '第三方服务',
      thirdPartyText: '我们使用以下第三方服务，这些服务有自己的隐私政策：',
      thirdPartyList: [
        'Google AdSense - 用于展示广告',
        'Google Analytics - 用于网站分析',
        '支付处理器 - 用于处理付款',
        '云服务提供商 - 用于数据存储和处理'
      ],
      cookies: 'Cookie政策',
      cookiesText: '我们使用Cookie和类似技术来：',
      cookiesList: [
        '记住您的偏好设置',
        '分析网站流量和使用模式',
        '提供个性化的用户体验',
        '展示相关的广告内容',
        '确保网站安全和防止滥用'
      ],
      dataSecurity: '数据安全',
      dataSecurityText: '我们采用行业标准的安全措施来保护您的个人信息：',
      securityList: [
        'SSL/TLS加密传输',
        '安全的数据存储和备份',
        '定期安全审计和监控',
        '员工数据处理培训',
        '访问控制和身份验证'
      ],
      yourRights: '您的权利',
      rightsText: '根据适用的数据保护法律，您拥有以下权利：',
      rightsList: [
        '访问您的个人数据',
        '更正不准确的信息',
        '删除您的数据（在某些情况下）',
        '限制数据处理',
        '数据可携带性',
        '反对某些处理活动'
      ],
      contact: '联系我们',
      contactText: '如果您对本隐私政策有任何问题或疑虑，或希望行使您的权利，请通过以下方式联系我们：',
      contactEmail: 'privacy@lorakontext.cv',
      updates: '政策更新',
      updatesText: '我们可能会不时更新本隐私政策。任何重大更改都会在网站上显著公布，并在适用法律要求时征得您的同意。'
    },
    en: {
      title: 'Privacy Policy',
      subtitle: 'We value your privacy. This policy explains how we collect, use, and protect your personal information',
      lastUpdated: 'Last Updated: August 25, 2024',
      overview: 'Overview',
      overviewText: 'Voice Workshop ("we," "our," or "the website") respects your privacy rights. This Privacy Policy explains our practices regarding the collection, use, disclosure, and protection of information when you use our website and services.',
      infoCollected: 'Information We Collect',
      personalInfo: 'Personal Information',
      personalInfoText: 'When you use our services, we may collect the following personal information:',
      personalInfoList: [
        'Name and contact details (email address, phone number)',
        'Account information (username, password)',
        'Usage preferences and settings',
        'Voice files and text content you upload',
        'Payment information (processed through third-party payment processors)'
      ],
      techInfo: 'Technical Information',
      techInfoText: 'We automatically collect certain technical information:',
      techInfoList: [
        'IP address and device information',
        'Browser type and version',
        'Operating system information',
        'Cookie and similar technology data',
        'Website usage statistics and analytics data'
      ],
      howWeUse: 'How We Use Your Information',
      useList: [
        'Provide and improve our voice generation services',
        'Process your requests and transactions',
        'Send service-related notifications and updates',
        'Provide customer support',
        'Conduct security monitoring and fraud protection',
        'Comply with legal obligations'
      ],
      thirdParty: 'Third-Party Services',
      thirdPartyText: 'We use the following third-party services, which have their own privacy policies:',
      thirdPartyList: [
        'Google AdSense - for displaying advertisements',
        'Google Analytics - for website analytics',
        'Payment processors - for handling payments',
        'Cloud service providers - for data storage and processing'
      ],
      cookies: 'Cookie Policy',
      cookiesText: 'We use cookies and similar technologies to:',
      cookiesList: [
        'Remember your preference settings',
        'Analyze website traffic and usage patterns',
        'Provide personalized user experience',
        'Display relevant advertising content',
        'Ensure website security and prevent abuse'
      ],
      dataSecurity: 'Data Security',
      dataSecurityText: 'We employ industry-standard security measures to protect your personal information:',
      securityList: [
        'SSL/TLS encrypted transmission',
        'Secure data storage and backup',
        'Regular security audits and monitoring',
        'Employee data handling training',
        'Access control and authentication'
      ],
      yourRights: 'Your Rights',
      rightsText: 'Under applicable data protection laws, you have the following rights:',
      rightsList: [
        'Access your personal data',
        'Correct inaccurate information',
        'Delete your data (in certain circumstances)',
        'Restrict data processing',
        'Data portability',
        'Object to certain processing activities'
      ],
      contact: 'Contact Us',
      contactText: 'If you have any questions or concerns about this Privacy Policy, or wish to exercise your rights, please contact us:',
      contactEmail: 'privacy@lorakontext.cv',
      updates: 'Policy Updates',
      updatesText: 'We may update this Privacy Policy from time to time. Any significant changes will be prominently posted on the website and, where required by applicable law, your consent will be obtained.'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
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
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t.subtitle}</p>
            <p className="text-sm text-purple-200 mt-4">{t.lastUpdated}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Eye className="w-8 h-8 text-purple-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.overview}</h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {t.overviewText}
          </p>
        </section>

        {/* Information We Collect */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.infoCollected}</h2>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t.personalInfo}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.personalInfoText}</p>
            <ul className="space-y-2">
              {t.personalInfoList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t.techInfo}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.techInfoText}</p>
            <ul className="space-y-2">
              {t.techInfoList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How We Use Your Information */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-green-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.howWeUse}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <ul className="space-y-3">
              {t.useList.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                  <Shield className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Third-Party Services */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.thirdParty}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.thirdPartyText}</p>
            <ul className="space-y-2">
              {t.thirdPartyList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cookies Policy */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Cookie className="w-8 h-8 text-orange-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.cookies}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.cookiesText}</p>
            <ul className="space-y-2">
              {t.cookiesList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <Cookie className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Data Security */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.dataSecurity}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.dataSecurityText}</p>
            <ul className="space-y-2">
              {t.securityList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <Lock className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Your Rights */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.yourRights}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.rightsText}</p>
            <ul className="space-y-2">
              {t.rightsList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.contact}</h2>
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl p-8">
            <p className="mb-4">{t.contactText}</p>
            <p className="font-semibold text-lg">{t.contactEmail}</p>
          </div>
        </section>

        {/* Updates */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.updates}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300">{t.updatesText}</p>
          </div>
        </section>
      </div>
    </div>
  );
}