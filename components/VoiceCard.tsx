'use client';

import { useState } from 'react';
import { Play, Pause, Heart, Lock } from 'lucide-react';
import { Voice } from '@/lib/voices';

interface VoiceCardProps {
  voice: Voice;
  locale: 'zh' | 'en';
  onSelect: (voice: Voice) => void;
  isSelected: boolean;
}

export default function VoiceCard({ voice, locale, onSelect, isSelected }: VoiceCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const name = locale === 'zh' ? voice.name_zh : voice.name_en;
  const description = locale === 'zh' ? voice.description_zh : voice.description_en;
  const sampleText = locale === 'zh' ? voice.sample_text_zh : voice.sample_text_en;

  const handlePlaySample = async () => {
    if (isPlaying && audio) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: sampleText,
          voiceId: voice.elevenlabs_voice_id
        })
      });

      if (response.ok) {
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const newAudio = new Audio(audioUrl);
        
        newAudio.addEventListener('ended', () => {
          setIsPlaying(false);
          URL.revokeObjectURL(audioUrl);
        });
        
        setAudio(newAudio);
        setIsPlaying(true);
        newAudio.play();
      }
    } catch (error) {
      console.error('Error playing sample:', error);
    }
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    // TODO: 实现收藏功能的API调用
  };

  return (
    <div 
      className={`relative bg-white dark:bg-gray-800 rounded-xl border-2 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg ${
        isSelected ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'
      }`}
      onClick={() => onSelect(voice)}
    >
      {/* 收藏按钮 */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite();
        }}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <Heart 
          className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
        />
      </button>

      {/* 付费标识 */}
      {!voice.is_free && (
        <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
          <Lock className="w-3 h-3" />
          {locale === 'zh' ? '付费' : 'Premium'}
        </div>
      )}

      {/* 角色头像/封面 */}
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
        {name.charAt(0)}
      </div>

      {/* 角色信息 */}
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{voice.style_tag}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{description}</p>
      </div>

      {/* 试听按钮 */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePlaySample();
        }}
        disabled={isPlaying}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors mb-3"
      >
        {isPlaying ? (
          <>
            <Pause className="w-4 h-4" />
            {locale === 'zh' ? '播放中...' : 'Playing...'}
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            {locale === 'zh' ? '试听' : 'Preview'}
          </>
        )}
      </button>

      {/* 价格信息 */}
      <div className="text-center">
        {voice.is_free ? (
          <span className="text-green-600 font-semibold">
            {locale === 'zh' ? '免费' : 'Free'}
          </span>
        ) : (
          <span className="text-gray-700 dark:text-gray-300">
            {locale === 'zh' ? `¥${voice.price_cny}` : `$${voice.price_usd}`}
          </span>
        )}
      </div>
    </div>
  );
} 