'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Play, Pause, Trash2, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CustomVoice {
  id: string;
  name: string;
  description: string;
  gender: 'female' | 'male' | 'neutral';
  style_tag: string;
  audio_url: string;
  created_at: string;
}

export default function VoiceUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [customVoices, setCustomVoices] = useState<CustomVoice[]>([]);
  const [currentVoice, setCurrentVoice] = useState<Partial<CustomVoice>>({});
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioPreview, setAudioPreview] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.type.startsWith('audio/')) {
      toast({
        title: "文件类型错误",
        description: "请选择音频文件 (MP3, WAV, M4A 等)",
        variant: "destructive",
      });
      return;
    }

    // 验证文件大小 (最大 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "文件过大",
        description: "音频文件大小不能超过 10MB",
        variant: "destructive",
      });
      return;
    }

    setAudioFile(file);
    
    // 创建预览URL
    const previewUrl = URL.createObjectURL(file);
    setAudioPreview(previewUrl);
    
    // 自动填充文件名作为语音名称
    const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
    setCurrentVoice(prev => ({
      ...prev,
      name: nameWithoutExt
    }));
  };

  const handlePlayPause = (audioUrl: string, voiceId: string) => {
    if (!audioRef.current) return;

    if (isPlaying === voiceId) {
      audioRef.current.pause();
      setIsPlaying(null);
    } else {
      audioRef.current.src = audioUrl;
      audioRef.current.play();
      setIsPlaying(voiceId);
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(null);
  };

  const handleSaveVoice = async () => {
    if (!audioFile || !currentVoice.name || !currentVoice.description || !currentVoice.gender || !currentVoice.style_tag) {
      toast({
        title: "信息不完整",
        description: "请填写完整的语音信息",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      // 上传音频文件到服务器
      const formData = new FormData();
      formData.append('audio', audioFile);

      const uploadResponse = await fetch('/api/upload-voice', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || '上传失败');
      }

      const uploadResult = await uploadResponse.json();
      
      // 创建新的语音记录
      const newVoice: CustomVoice = {
        id: Date.now().toString(),
        name: currentVoice.name,
        description: currentVoice.description,
        gender: currentVoice.gender,
        style_tag: currentVoice.style_tag,
        audio_url: uploadResult.url, // 使用服务器返回的URL
        created_at: new Date().toISOString(),
      };

      // 保存到本地存储
      const existingVoices = JSON.parse(localStorage.getItem('customVoices') || '[]');
      const updatedVoices = [...existingVoices, newVoice];
      localStorage.setItem('customVoices', JSON.stringify(updatedVoices));
      
      setCustomVoices(updatedVoices);
      
      // 重置表单
      setCurrentVoice({});
      setAudioFile(null);
      setAudioPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      toast({
        title: "上传成功",
        description: "您的语音已成功添加到音色库",
      });
    } catch (error) {
      console.error('上传错误:', error);
      toast({
        title: "上传失败",
        description: error instanceof Error ? error.message : "请稍后重试",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteVoice = (voiceId: string) => {
    const updatedVoices = customVoices.filter(voice => voice.id !== voiceId);
    setCustomVoices(updatedVoices);
    localStorage.setItem('customVoices', JSON.stringify(updatedVoices));
    
    toast({
      title: "删除成功",
      description: "语音已从音色库中删除",
    });
  };

  // 组件加载时读取本地存储的语音
  useEffect(() => {
    const savedVoices = JSON.parse(localStorage.getItem('customVoices') || '[]');
    setCustomVoices(savedVoices);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <audio ref={audioRef} onEnded={handleAudioEnd} />
      
      {/* 上传区域 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            上传自定义语音
          </CardTitle>
          <CardDescription>
            上传您的音频文件，创建专属的语音角色
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 文件上传 */}
          <div>
            <Label htmlFor="audio-file">选择音频文件</Label>
            <Input
              id="audio-file"
              type="file"
              accept="audio/*"
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="mt-1"
            />
            <p className="text-sm text-muted-foreground mt-1">
              支持 MP3, WAV, M4A 等格式，最大 10MB
            </p>
          </div>

          {/* 音频预览 */}
          {audioPreview && (
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePlayPause(audioPreview, 'preview')}
                >
                  {isPlaying === 'preview' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <span className="text-sm">音频预览</span>
              </div>
            </div>
          )}

          {/* 语音信息表单 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="voice-name">语音名称</Label>
              <Input
                id="voice-name"
                value={currentVoice.name || ''}
                onChange={(e) => setCurrentVoice(prev => ({ ...prev, name: e.target.value }))}
                placeholder="例如：我的专属语音"
              />
            </div>
            
            <div>
              <Label htmlFor="voice-style">语音风格</Label>
              <Input
                id="voice-style"
                value={currentVoice.style_tag || ''}
                onChange={(e) => setCurrentVoice(prev => ({ ...prev, style_tag: e.target.value }))}
                placeholder="例如：温柔音、活泼音"
              />
            </div>
            
            <div>
              <Label htmlFor="voice-gender">性别</Label>
              <select
                id="voice-gender"
                value={currentVoice.gender || ''}
                onChange={(e) => setCurrentVoice(prev => ({ ...prev, gender: e.target.value as 'female' | 'male' | 'neutral' }))}
                className="w-full px-3 py-2 border border-input rounded-md"
              >
                <option value="">请选择</option>
                <option value="female">女性</option>
                <option value="male">男性</option>
                <option value="neutral">中性</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <Label htmlFor="voice-description">语音描述</Label>
              <Input
                id="voice-description"
                value={currentVoice.description || ''}
                onChange={(e) => setCurrentVoice(prev => ({ ...prev, description: e.target.value }))}
                placeholder="描述这个语音的特点和适用场景"
              />
            </div>
          </div>

          <Button 
            onClick={handleSaveVoice} 
            disabled={isUploading || !audioFile}
            className="w-full"
          >
            <Save className="h-4 w-4 mr-2" />
            {isUploading ? '上传中...' : '保存到音色库'}
          </Button>
        </CardContent>
      </Card>

      {/* 自定义语音列表 */}
      {customVoices.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>我的音色库</CardTitle>
            <CardDescription>
              您上传的自定义语音角色
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {customVoices.map((voice) => (
                <div key={voice.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{voice.name}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteVoice(voice.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="text-sm text-muted-foreground mb-2">
                    <p>{voice.style_tag} • {voice.gender === 'female' ? '女性' : voice.gender === 'male' ? '男性' : '中性'}</p>
                    <p>{voice.description}</p>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePlayPause(voice.audio_url, voice.id)}
                    className="w-full"
                  >
                    {isPlaying === voice.id ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {isPlaying === voice.id ? '暂停' : '试听'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 