import VoiceUpload from '@/components/voice-upload';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '语音管理 - 语音工坊',
  description: '上传和管理您的自定义语音角色',
};

export default function VoiceManagerPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            语音管理
          </h1>
          <p className="text-muted-foreground">
            上传您的音频文件，创建专属的语音角色
          </p>
        </div>
        
        <VoiceUpload />
      </div>
    </div>
  );
} 