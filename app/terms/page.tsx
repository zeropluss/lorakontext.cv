'use client';

import { useState } from 'react';
import { FileText, Scale, AlertCircle, UserCheck, Globe, Clock } from 'lucide-react';

export default function TermsPage() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const content = {
    zh: {
      title: '服务条款',
      subtitle: '使用我们的服务即表示您同意遵守这些条款和条件',
      lastUpdated: '最后更新：2024年8月25日',
      acceptance: '接受条款',
      acceptanceText: '通过访问和使用语音工坊网站及其服务，您确认已阅读、理解并同意受这些服务条款的约束。如果您不同意这些条款，请不要使用我们的服务。',
      services: '服务描述',
      servicesText: '语音工坊提供AI语音生成服务，包括但不限于：',
      servicesList: [
        '文本到语音转换服务',
        '多种语音角色和语言选择',
        '语音文件生成和下载',
        '用户账户管理',
        '客户支持服务'
      ],
      userObligations: '用户义务',
      userObligationsText: '使用我们的服务时，您同意：',
      obligationsList: [
        '提供准确和完整的注册信息',
        '保护您的账户安全和密码',
        '不滥用或干扰我们的服务',
        '不上传非法、有害或侵权内容',
        '遵守所有适用的法律法规',
        '尊重他人的知识产权'
      ],
      prohibitedUse: '禁止使用',
      prohibitedText: '您不得将我们的服务用于：',
      prohibitedList: [
        '非法活动或违反法律法规',
        '侵犯他人知识产权',
        '传播恶意软件或病毒',
        '骚扰、威胁或伤害他人',
        '商业竞争或反向工程',
        '未经授权访问系统或数据'
      ],
      intellectualProperty: '知识产权',
      ipText: '本网站和服务的所有内容、功能和技术受以下保护：',
      ipList: [
        '版权、商标和其他知识产权法律',
        '我们拥有或授权使用的专有技术',
        '第三方许可的内容和技术',
        '用户生成的内容归用户所有，但我们有权使用以提供服务'
      ],
      privacy: '隐私和数据',
      privacyText: '您的隐私对我们很重要。我们根据隐私政策收集和使用您的信息。使用我们的服务即表示您同意我们的隐私做法。',
      payment: '付款条款',
      paymentText: '对于付费服务：',
      paymentList: [
        '所有费用均以显示的货币计价',
        '付款通过安全的第三方处理器处理',
        '订阅费用按月或按年收取',
        '退款政策适用于符合条件的取消',
        '价格可能会发生变化，但会提前通知'
      ],
      termination: '服务终止',
      terminationText: '我们保留以下权利：',
      terminationList: [
        '因违反条款而暂停或终止账户',
        '因技术或业务原因修改或停止服务',
        '在合理通知后终止服务',
        '删除违规内容或账户'
      ],
      disclaimer: '免责声明',
      disclaimerText: '我们的服务按"现状"提供，不提供任何明示或暗示的保证。我们不保证服务的不间断、无错误或安全性。',
      limitation: '责任限制',
      limitationText: '在法律允许的最大范围内，我们对因使用或无法使用我们的服务而产生的任何直接、间接、偶然或后果性损害不承担责任。',
      governing: '适用法律',
      governingText: '这些条款受中华人民共和国法律管辖。任何争议应通过友好协商解决，如无法解决，应提交有管辖权的法院审理。',
      modifications: '条款修改',
      modificationsText: '我们保留随时修改这些条款的权利。重大变更将在网站上公布。继续使用服务即表示接受修改后的条款。',
      contact: '联系信息',
      contactText: '如对这些条款有任何疑问，请联系我们：',
      contactEmail: 'legal@lorakontext.cv'
    },
    en: {
      title: 'Terms of Service',
      subtitle: 'By using our services, you agree to comply with these terms and conditions',
      lastUpdated: 'Last Updated: August 25, 2024',
      acceptance: 'Acceptance of Terms',
      acceptanceText: 'By accessing and using the Voice Workshop website and its services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.',
      services: 'Service Description',
      servicesText: 'Voice Workshop provides AI voice generation services, including but not limited to:',
      servicesList: [
        'Text-to-speech conversion services',
        'Multiple voice characters and language options',
        'Voice file generation and download',
        'User account management',
        'Customer support services'
      ],
      userObligations: 'User Obligations',
      userObligationsText: 'When using our services, you agree to:',
      obligationsList: [
        'Provide accurate and complete registration information',
        'Protect your account security and password',
        'Not abuse or interfere with our services',
        'Not upload illegal, harmful, or infringing content',
        'Comply with all applicable laws and regulations',
        'Respect others\' intellectual property rights'
      ],
      prohibitedUse: 'Prohibited Use',
      prohibitedText: 'You may not use our services for:',
      prohibitedList: [
        'Illegal activities or violating laws and regulations',
        'Infringing on others\' intellectual property',
        'Distributing malware or viruses',
        'Harassing, threatening, or harming others',
        'Commercial competition or reverse engineering',
        'Unauthorized access to systems or data'
      ],
      intellectualProperty: 'Intellectual Property',
      ipText: 'All content, functionality, and technology of this website and service are protected by:',
      ipList: [
        'Copyright, trademark, and other intellectual property laws',
        'Proprietary technology owned or licensed by us',
        'Third-party licensed content and technology',
        'User-generated content belongs to users, but we have rights to use it to provide services'
      ],
      privacy: 'Privacy and Data',
      privacyText: 'Your privacy is important to us. We collect and use your information according to our Privacy Policy. By using our services, you consent to our privacy practices.',
      payment: 'Payment Terms',
      paymentText: 'For paid services:',
      paymentList: [
        'All fees are priced in the displayed currency',
        'Payments are processed through secure third-party processors',
        'Subscription fees are charged monthly or annually',
        'Refund policies apply to eligible cancellations',
        'Prices may change but advance notice will be provided'
      ],
      termination: 'Service Termination',
      terminationText: 'We reserve the right to:',
      terminationList: [
        'Suspend or terminate accounts for terms violations',
        'Modify or discontinue services for technical or business reasons',
        'Terminate services after reasonable notice',
        'Remove violating content or accounts'
      ],
      disclaimer: 'Disclaimer',
      disclaimerText: 'Our services are provided "as is" without any express or implied warranties. We do not guarantee that the service will be uninterrupted, error-free, or secure.',
      limitation: 'Limitation of Liability',
      limitationText: 'To the maximum extent permitted by law, we shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use our services.',
      governing: 'Governing Law',
      governingText: 'These terms are governed by the laws of the People\'s Republic of China. Any disputes should be resolved through friendly negotiation, and if unresolved, should be submitted to a court of competent jurisdiction.',
      modifications: 'Terms Modifications',
      modificationsText: 'We reserve the right to modify these terms at any time. Significant changes will be posted on the website. Continued use of the service constitutes acceptance of the modified terms.',
      contact: 'Contact Information',
      contactText: 'If you have any questions about these terms, please contact us:',
      contactEmail: 'legal@lorakontext.cv'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-purple-600 text-white">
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
            <p className="text-xl text-red-100 max-w-3xl mx-auto">{t.subtitle}</p>
            <p className="text-sm text-red-200 mt-4">{t.lastUpdated}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Acceptance of Terms */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <UserCheck className="w-8 h-8 text-green-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.acceptance}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.acceptanceText}
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.services}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.servicesText}</p>
            <ul className="space-y-2">
              {t.servicesList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* User Obligations */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Scale className="w-8 h-8 text-purple-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.userObligations}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.userObligationsText}</p>
            <ul className="space-y-3">
              {t.obligationsList.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                  <UserCheck className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prohibited Use */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertCircle className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.prohibitedUse}</h2>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-8">
            <p className="text-gray-700 dark:text-gray-300 mb-4">{t.prohibitedText}</p>
            <ul className="space-y-3">
              {t.prohibitedList.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                  <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Intellectual Property */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.intellectualProperty}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.ipText}</p>
            <ul className="space-y-2">
              {t.ipList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Privacy and Data */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.privacy}</h2>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-8">
            <p className="text-gray-700 dark:text-gray-300">{t.privacyText}</p>
          </div>
        </section>

        {/* Payment Terms */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.payment}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.paymentText}</p>
            <ul className="space-y-2">
              {t.paymentList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Service Termination */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.termination}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t.terminationText}</p>
            <ul className="space-y-2">
              {t.terminationList.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.disclaimer}</h2>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-8">
            <p className="text-gray-700 dark:text-gray-300">{t.disclaimerText}</p>
          </div>
        </section>

        {/* Limitation of Liability */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.limitation}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300">{t.limitationText}</p>
          </div>
        </section>

        {/* Governing Law */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.governing}</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300">{t.governingText}</p>
          </div>
        </section>

        {/* Terms Modifications */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-8 h-8 text-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.modifications}</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
            <p className="text-gray-600 dark:text-gray-300">{t.modificationsText}</p>
          </div>
        </section>

        {/* Contact Information */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.contact}</h2>
          <div className="bg-gradient-to-r from-purple-500 to-red-500 text-white rounded-xl p-8">
            <p className="mb-4">{t.contactText}</p>
            <p className="font-semibold text-lg">{t.contactEmail}</p>
          </div>
        </section>
      </div>
    </div>
  );
}