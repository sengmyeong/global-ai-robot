// =============================================
// AI 상담 API 라우트 (Next.js App Router)
// POST /api/chat
// Anthropic SDK를 사용하여 AI 응답 생성
// =============================================

import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

// Anthropic 클라이언트 초기화
// API 키는 .env.local의 ANTHROPIC_API_KEY에서 자동으로 읽어옴
const anthropic = new Anthropic();

// 메시지 타입 정의
interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    // 요청 본문 파싱
    const { messages, systemPrompt }: { messages: Message[]; systemPrompt: string } = await req.json();

    // 입력 검증
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Invalid messages' }, { status: 400 });
    }

    // Anthropic API 호출
    const response = await anthropic.messages.create({
      model: 'claude-opus-4-5',         // 사용할 모델 (변경 가능)
      max_tokens: 1024,                  // 최대 응답 토큰 수
      system: systemPrompt,             // 언어별 시스템 프롬프트
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
    });

    // 응답 텍스트 추출
    const text = response.content
      .filter(block => block.type === 'text')
      .map(block => (block as { type: 'text'; text: string }).text)
      .join('');

    return NextResponse.json({ message: text });

  } catch (error) {
    console.error('AI Chat API Error:', error);

    // API 키 미설정 오류 처리
    if (error instanceof Error && error.message.includes('API key')) {
      return NextResponse.json(
        { error: 'API key not configured. Please set ANTHROPIC_API_KEY in .env.local' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
