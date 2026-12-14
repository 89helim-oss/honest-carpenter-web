import SITE from '@/site.config';
import { abs } from '@/lib/utils';
import { SERVICES, EXTRA_WORKS } from '@/lib/content';
import { getAllProjects } from '@/lib/projects';

export const dynamic = 'force-static';

// AI가 사이트를 요약해서 읽을 수 있게 돕는 안내 파일(/llms.txt). 시공사례가 늘면 자동으로 갱신됩니다.
export function GET() {
  const works = getAllProjects();
  const lines = [
    `# ${SITE.name} (${SITE.nameEn})`,
    '',
    `> ${SITE.description}`,
    '',
    `- 업종: 주거·상업공간 반셀프 인테리어 목수팀`,
    `- 작업 지역: ${SITE.areaNote}`,
    `- 문의: 문자 접수, 대표번호 ${SITE.phone}`,
    `- 특징: 자재비 실비 정산, 투명한 인건비 청구, 무료 현장 실측과 가견적, 디자인 시안 제안, 철거·전기·페인트·도배·설비·바닥 연계 시공`,
    '',
    '## 주요 페이지',
    `- [브랜드 소개](${abs('/about/')}): 반셀프 방식과 운영 기준`,
    `- [진행과정](${abs('/process/')}): 문의부터 실비 정산까지 순서`,
    `- [자주 묻는 질문](${abs('/faq/')}): 반셀프, 가견적, 지역, 방음 등`,
    `- [문의](${abs('/contact/')}): 문자 문의 양식`,
    '',
    '## 시공 분야',
    ...SERVICES.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.short}`),
    ...EXTRA_WORKS.map((e) => `- ${e.name}: ${e.text}`),
    '',
    '## 시공사례',
    ...works.map((w) => `- [${w.title}](${abs(`/works/${w.slug}/`)}): ${w.summary}`),
    '',
    '## 채널',
    `- 인스타그램: ${SITE.sns.instagram}`,
    `- 블로그: ${SITE.sns.blog}`,
    `- 유튜브: ${SITE.sns.youtube}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
