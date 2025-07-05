'use client';

import { useState } from 'react';
import { Play, Pause, Download, Volume2 } from 'lucide-react';
import { Voice } from '@/lib/voices';

interface TTSGeneratorProps {
  selectedVoice: Voice | null;
  locale: 'zh' | 'en';
}

export default function TTSGenerator({ selectedVoice, locale }: TTSGeneratorProps) {
  const [text, setText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const maxLength = 500;
  const isTextValid = text.trim().length > 0 && text.length <= maxLength;

  const generateSpeech = async () => {
    if (!selectedVoice || !isTextValid) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: text.trim(),
          voiceId: selectedVoice.elevenlabs_voice_id
        })
      });

      if (response.ok) {
        const audioBlob = await response.blob();
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      } else {
        const error = await response.json();
        alert(locale === 'zh' ? `生成失败: ${error.error}` : `Generation failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Error generating speech:', error);
      alert(locale === 'zh' ? '生成失败，请重试' : 'Generation failed, please try again');
    } finally {
      setIsGenerating(false);
    }
  };

  const playAudio = () => {
    if (!audioUrl) return;

    if (isPlaying && audio) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const newAudio = new Audio(audioUrl);
    newAudio.addEventListener('ended', () => {
      setIsPlaying(false);
    });
    
    setAudio(newAudio);
    setIsPlaying(true);
    newAudio.play();
  };

  const downloadAudio = () => {
    if (!audioUrl || !selectedVoice) return;

    // 检查是否为付费角色且未解锁
    if (!selectedVoice.is_free) {
      alert(locale === 'zh' ? '请先解锁此角色才能下载' : 'Please unlock this voice to download');
      return;
    }

    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = `${selectedVoice.name_en}-${Date.now()}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const placeholderText = locale === 'zh' 
    ? '请输入要转换为语音的文本内容...\n\n示例：\n大家好，欢迎来到我的频道！今天我要为大家介绍一个非常有趣的话题。'
    : 'Please enter the text you want to convert to speech...\n\nExample:\nHello everyone, welcome to my channel! Today I want to introduce a very interesting topic.';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Volume2 className="w-5 h-5 text-blue-500" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {locale === 'zh' ? '语音生成器' : 'Voice Generator'}
        </h2>
      </div>

      {/* 选中的角色显示 */}
      {selectedVoice && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
              {(locale === 'zh' ? selectedVoice.name_zh : selectedVoice.name_en).charAt(0)}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {locale === 'zh' ? selectedVoice.name_zh : selectedVoice.name_en}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {selectedVoice.style_tag}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 文本输入区域 */}
      <div className="mb-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholderText}
          className="w-full h-32 p-4 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          maxLength={maxLength}
        />
        <div className="flex justify-between items-center mt-2">
          <span className={`text-sm ${text.length > maxLength * 0.9 ? 'text-red-500' : 'text-gray-500'}`}>
            {text.length}/{maxLength}
          </span>
          {!isTextValid && text.length > 0 && (
            <span className="text-sm text-red-500">
              {locale === 'zh' ? '文本长度超出限制' : 'Text length exceeds limit'}
            </span>
          )}
        </div>
      </div>

      {/* 生成按钮 */}
      <button
        onClick={generateSpeech}
        disabled={!selectedVoice || !isTextValid || isGenerating}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 px-4 rounded-lg font-medium transition-colors mb-4"
      >
        {isGenerating ? (
          locale === 'zh' ? '生成中...' : 'Generating...'
        ) : (
          locale === 'zh' ? '生成语音' : 'Generate Speech'
        )}
      </button>

      {/* 播放和下载控制 */}
      {audioUrl && (
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={playAudio}
              className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            
            <div className="flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {locale === 'zh' ? '语音已生成' : 'Speech generated'}
              </p>
            </div>

            <button
              onClick={downloadAudio}
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors"
              title={locale === 'zh' ? '下载音频' : 'Download audio'}
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 提示信息 */}
      {!selectedVoice && (
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          {locale === 'zh' ? '请先选择一个语音角色' : 'Please select a voice character first'}
        </div>
      )}
    </div>
  );
} 