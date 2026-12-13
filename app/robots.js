import { abs } from '@/lib/utils';

export const dynamic = 'force-static';

// 검색엔진과 AI 검색 로봇의 접근을 허용합니다.
// 특정 로봇을 막고 싶으면 아래 목록에서 그 줄을 지우세요(주석 참고).
const SEARCH_AND_AI_BOTS = [
  'Googlebot',
  'Bingbot',
  'Yeti', // 네이버
  'Daumoa', // 다음
  'OAI-SearchBot', // ChatGPT 검색에 노출되려면 허용 (필수)
  'ChatGPT-User', // ChatGPT 사용자가 링크를 열 때
  'GPTBot', // OpenAI 학습용 (원치 않으면 지워도 ChatGPT 검색 노출에는 영향 없음)
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot', // Anthropic 학습용
  'Google-Extended', // 구글 Gemini 학습용
  'Applebot-Extended',
];

const BLOCKED = ['/admin/'];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: BLOCKED },
      ...SEARCH_AND_AI_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: BLOCKED })),
    ],
    sitemap: abs('/sitemap.xml'),
  };
}
