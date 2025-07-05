'use client';

import { useState } from 'react';
import { Globe, Mic, Upload } from 'lucide-react';
import { VOICES, Voice } from '@/lib/voices';
import VoiceCard from '@/components/VoiceCard';
import TTSGenerator from '@/components/TTSGenerator';
import Hero from "@/components/home/hero";
import Features from "@/components/home/features";
import Stats from "@/components/home/stats";
import Pricing from "@/components/home/pricing";
import FAQ from "@/components/home/faq";
import Contact from "@/components/home/contact";
import LogoCloud from "@/components/home/logocloud";
import Link from 'next/link';

export default function Home() {
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null);
  const [locale, setLocale] = useState<'zh' | 'en'>('zh');

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 头部导航 */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Mic className="w-8 h-8 text-blue-500" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {locale === 'zh' ? '语音工坊' : 'Voice Workshop'}
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Link
                href="/voice-manager"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {locale === 'zh' ? '上传语音' : 'Upload Voice'}
                </span>
              </Link>
              
              <button
                onClick={toggleLocale}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {locale === 'zh' ? '中文' : 'English'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 标题和描述 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {locale === 'zh' ? '选择你喜欢的语音角色' : 'Choose Your Favorite Voice Character'}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {locale === 'zh' 
              ? '从多种独特的语音角色中选择，为你的内容创作添加专业的配音效果'
              : 'Choose from various unique voice characters to add professional voiceover effects to your content creation'
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 左侧：语音角色选择 */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {locale === 'zh' ? '语音角色' : 'Voice Characters'}
            </h3>
            
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {VOICES.map((voice) => (
                <VoiceCard
                  key={voice.id}
                  voice={voice}
                  locale={locale}
                  onSelect={setSelectedVoice}
                  isSelected={selectedVoice?.id === voice.id}
                />
              ))}
            </div>
          </div>

          {/* 右侧：语音生成器 */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <TTSGenerator selectedVoice={selectedVoice} locale={locale} />
            </div>
          </div>
        </div>

        {/* 功能介绍 */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            {locale === 'zh' ? '产品特色' : 'Product Features'}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-6 h-6 text-blue-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {locale === 'zh' ? '多样化角色' : 'Diverse Characters'}
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                {locale === 'zh' 
                  ? '萝莉音、御姐音、正太音等多种角色，满足不同内容需求'
                  : 'Various characters like loli, oneesan, shota voices to meet different content needs'
                }
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-green-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {locale === 'zh' ? '中英双语' : 'Bilingual Support'}
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                {locale === 'zh' 
                  ? '完整的中英文双语支持，面向全球用户'
                  : 'Complete Chinese-English bilingual support for global users'
                }
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-6 h-6 text-purple-500">⚡</div>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {locale === 'zh' ? '快速生成' : 'Fast Generation'}
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                {locale === 'zh' 
                  ? '基于先进AI技术，快速生成高质量语音'
                  : 'Based on advanced AI technology for fast high-quality voice generation'
                }
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
