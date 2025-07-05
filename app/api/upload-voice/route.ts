import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('audio') as File;
    
    if (!file) {
      return NextResponse.json({ error: '没有找到音频文件' }, { status: 400 });
    }

    // 验证文件类型
    if (!file.type.startsWith('audio/')) {
      return NextResponse.json({ error: '文件类型必须是音频格式' }, { status: 400 });
    }

    // 验证文件大小 (最大 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: '文件大小不能超过 10MB' }, { status: 400 });
    }

    // 创建上传目录
    const uploadDir = path.join(process.cwd(), 'public/uploads/voices');
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (error) {
      // 目录已存在，忽略错误
    }

    // 生成唯一文件名
    const timestamp = Date.now();
    const extension = path.extname(file.name);
    const filename = `voice_${timestamp}${extension}`;
    const filepath = path.join(uploadDir, filename);

    // 保存文件
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filepath, buffer);

    // 返回文件URL
    const fileUrl = `/uploads/voices/${filename}`;
    
    return NextResponse.json({ 
      success: true, 
      url: fileUrl,
      filename: filename
    });

  } catch (error) {
    console.error('上传文件时出错:', error);
    return NextResponse.json({ error: '上传失败' }, { status: 500 });
  }
} 