'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowRight, Globe, Search } from 'lucide-react';

export default function BlogPage() {
  const [locale, setLocale] = useState<'zh' | 'en'>('en');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  const blogPosts = [
    {
      id: 1,
      slug: 'ai-voice-technology-2024',
      title: {
        en: 'The Future of AI Voice Technology in 2024',
        zh: '2024年AI语音技术的未来'
      },
      excerpt: {
        en: 'Discover the latest advancements in AI voice synthesis and how they\'re transforming content creation across industries.',
        zh: '探索AI语音合成的最新进展，以及它们如何改变各行业的内容创作。'
      },
      category: {
        en: 'Technology',
        zh: '技术'
      },
      readTime: '5 min read',
      date: '2024-08-20',
      author: 'Voice Workshop Team',
      featured: true
    },
    {
      id: 2,
      slug: 'voice-cloning-ethics',
      title: {
        en: 'Voice Cloning Technology: Ethics and Best Practices',
        zh: '语音克隆技术：伦理与最佳实践'
      },
      excerpt: {
        en: 'Understanding the ethical considerations and responsible use of voice cloning technology in modern applications.',
        zh: '了解现代应用中语音克隆技术的伦理考量和负责任使用。'
      },
      category: {
        en: 'Ethics',
        zh: '伦理'
      },
      readTime: '7 min read',
      date: '2024-08-18',
      author: 'Voice Workshop Team',
      featured: true
    },
    {
      id: 3,
      slug: 'text-to-speech-guide',
      title: {
        en: 'Complete Guide to Text-to-Speech Technology',
        zh: '文本转语音技术完整指南'
      },
      excerpt: {
        en: 'A comprehensive guide covering everything you need to know about text-to-speech technology and its applications.',
        zh: '全面指南，涵盖您需要了解的有关文本转语音技术及其应用的一切。'
      },
      category: {
        en: 'Guide',
        zh: '指南'
      },
      readTime: '10 min read',
      date: '2024-08-15',
      author: 'Voice Workshop Team',
      featured: false
    },
    {
      id: 4,
      slug: 'voice-ai-content-creation',
      title: {
        en: 'How AI Voices Are Revolutionizing Content Creation',
        zh: 'AI语音如何革命化内容创作'
      },
      excerpt: {
        en: 'Explore how content creators are leveraging AI voice technology to produce engaging multimedia content faster than ever.',
        zh: '探索内容创作者如何利用AI语音技术比以往更快地制作引人入胜的多媒体内容。'
      },
      category: {
        en: 'Content Creation',
        zh: '内容创作'
      },
      readTime: '6 min read',
      date: '2024-08-12',
      author: 'Voice Workshop Team',
      featured: false
    },
    {
      id: 5,
      slug: 'multilingual-voice-synthesis',
      title: {
        en: 'Multilingual Voice Synthesis: Breaking Language Barriers',
        zh: '多语言语音合成：打破语言障碍'
      },
      excerpt: {
        en: 'Learn how advanced multilingual voice synthesis is making global communication more accessible and inclusive.',
        zh: '了解先进的多语言语音合成如何使全球交流更加便捷和包容。'
      },
      category: {
        en: 'Technology',
        zh: '技术'
      },
      readTime: '8 min read',
      date: '2024-08-10',
      author: 'Voice Workshop Team',
      featured: false
    },
    {
      id: 6,
      slug: 'voice-ai-accessibility',
      title: {
        en: 'Voice AI: Enhancing Digital Accessibility',
        zh: '语音AI：增强数字无障碍'
      },
      excerpt: {
        en: 'Discover how voice AI technology is creating more inclusive digital experiences for people with disabilities.',
        zh: '探索语音AI技术如何为残障人士创造更具包容性的数字体验。'
      },
      category: {
        en: 'Accessibility',
        zh: '无障碍'
      },
      readTime: '5 min read',
      date: '2024-08-08',
      author: 'Voice Workshop Team',
      featured: false
    },
    {
      id: 7,
      slug: 'voice-ai-content-creation',
      title: {
        en: 'How AI Voices Are Revolutionizing Content Creation',
        zh: 'AI语音如何革命化内容创作'
      },
      excerpt: {
        en: 'Explore how content creators are leveraging AI voice technology to produce engaging multimedia content faster than ever.',
        zh: '探索内容创作者如何利用AI语音技术比以往更快地制作引人入胜的多媒体内容。'
      },
      category: {
        en: 'Content Creation',
        zh: '内容创作'
      },
      readTime: '6 min read',
      date: '2024-08-12',
      author: 'Voice Workshop Team',
      featured: false
    },
    {
      id: 8,
      slug: 'multilingual-voice-synthesis',
      title: {
        en: 'Multilingual Voice Synthesis: Breaking Language Barriers',
        zh: '多语言语音合成：打破语言障碍'
      },
      excerpt: {
        en: 'Learn how advanced multilingual voice synthesis is making global communication more accessible and inclusive.',
        zh: '了解先进的多语言语音合成如何使全球交流更加便捷和包容。'
      },
      category: {
        en: 'Technology',
        zh: '技术'
      },
      readTime: '8 min read',
      date: '2024-08-10',
      author: 'Voice Workshop Team',
      featured: false
    }
  ];

  const categories = [
    { en: 'All', zh: '全部' },
    { en: 'Technology', zh: '技术' },
    { en: 'Guide', zh: '指南' },
    { en: 'Content Creation', zh: '内容创作' },
    { en: 'Ethics', zh: '伦理' },
    { en: 'Accessibility', zh: '无障碍' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category.en === selectedCategory;
    const matchesSearch = post.title[locale].toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt[locale].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  const content = {
    zh: {
      title: '博客',
      subtitle: '最新的AI语音技术见解、指南和行业趋势',
      searchPlaceholder: '搜索文章...',
      featured: '精选文章',
      latestPosts: '最新文章',
      readMore: '阅读更多',
      by: '作者',
      categories: '分类'
    },
    en: {
      title: 'Blog',
      subtitle: 'Latest insights, guides, and industry trends in AI voice technology',
      searchPlaceholder: 'Search articles...',
      featured: 'Featured Articles',
      latestPosts: 'Latest Posts',
      readMore: 'Read More',
      by: 'By',
      categories: 'Categories'
    }
  };

  const t = content[locale];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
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
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t.categories}</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.en}
                  onClick={() => setSelectedCategory(category.en)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.en
                      ? 'bg-purple-500 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-700'
                  }`}
                >
                  {category[locale]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">{t.featured}</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article key={post.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                        {post.category[locale]}
                      </span>
                      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
                      {post.title[locale]}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {post.excerpt[locale]}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                          <User className="w-4 h-4" />
                          <span>{t.by} {post.author}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 font-medium hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                      >
                        {t.readMore}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* All Posts */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">{t.latestPosts}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                      {post.category[locale]}
                    </span>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
                    {post.title[locale]}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {post.excerpt[locale]}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-purple-600 dark:text-purple-400 font-medium hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                    >
                      {t.readMore}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}