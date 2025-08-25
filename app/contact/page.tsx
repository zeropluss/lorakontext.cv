'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Globe, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert(locale === 'zh' ? '感谢您的留言！我们会尽快回复您。' : 'Thank you for your message! We will get back to you soon.');
  };

  const content = {
    zh: {
      title: '联系我们',
      subtitle: '有任何问题或建议？我们很乐意为您提供帮助',
      formTitle: '发送消息',
      name: '姓名',
      namePlaceholder: '请输入您的姓名',
      email: '邮箱',
      emailPlaceholder: '请输入您的邮箱地址',
      subject: '主题',
      subjectPlaceholder: '请输入消息主题',
      message: '消息内容',
      messagePlaceholder: '请详细描述您的问题或建议...',
      send: '发送消息',
      contactInfo: '联系信息',
      emailLabel: '邮箱地址',
      phoneLabel: '联系电话',
      addressLabel: '办公地址',
      businessHours: '工作时间',
      businessHoursText: '周一至周五: 9:00 - 18:00 (CST)',
      socialMedia: '社交媒体',
      supportEmail: 'support@lorakontext.cv',
      businessEmail: 'business@lorakontext.cv',
      phone: '+86 400-123-4567',
      address: '中国北京市朝阳区科技园区创新大厦A座',
      responseTime: '回复时间',
      responseTimeText: '我们通常在24小时内回复您的邮件'
    },
    en: {
      title: 'Contact Us',
      subtitle: 'Have any questions or suggestions? We\'d love to help you',
      formTitle: 'Send Message',
      name: 'Name',
      namePlaceholder: 'Enter your name',
      email: 'Email',
      emailPlaceholder: 'Enter your email address',
      subject: 'Subject',
      subjectPlaceholder: 'Enter message subject',
      message: 'Message',
      messagePlaceholder: 'Please describe your question or suggestion in detail...',
      send: 'Send Message',
      contactInfo: 'Contact Information',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      addressLabel: 'Office Address',
      businessHours: 'Business Hours',
      businessHoursText: 'Monday - Friday: 9:00 AM - 6:00 PM (CST)',
      socialMedia: 'Social Media',
      supportEmail: 'support@lorakontext.cv',
      businessEmail: 'business@lorakontext.cv',
      phone: '+86 400-123-4567',
      address: 'Innovation Building A, Tech Park, Chaoyang District, Beijing, China',
      responseTime: 'Response Time',
      responseTimeText: 'We typically respond to emails within 24 hours'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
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
            <p className="text-xl text-green-100 max-w-2xl mx-auto">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.formTitle}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t.name} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t.email} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t.subject} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder={t.subjectPlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {t.send}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.contactInfo}</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t.emailLabel}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{t.supportEmail}</p>
                    <p className="text-gray-600 dark:text-gray-300">{t.businessEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t.phoneLabel}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{t.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t.addressLabel}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{t.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t.businessHours}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">{t.businessHoursText}</p>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t.responseTime}</h3>
              <p className="text-gray-600 dark:text-gray-300">{t.responseTimeText}</p>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-6 h-6" />
                <h3 className="text-xl font-bold">{t.socialMedia}</h3>
              </div>
              <p className="text-blue-100 mb-4">
                {locale === 'zh' 
                  ? '关注我们的社交媒体获取最新动态和产品更新'
                  : 'Follow our social media for the latest updates and product news'
                }
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                  <span className="text-sm font-bold">X</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                  <span className="text-sm font-bold">Li</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                  <span className="text-sm font-bold">Fb</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}