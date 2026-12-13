// 어니스트카펜터 홈페이지 기본 정보
// 가장 자주 고치는 파일입니다. 도메인을 연결하면 url 한 줄만 바꾸세요.

const SITE = {
  name: '어니스트카펜터',
  nameEn: 'Honest Carpenter',
  alternateNames: ['Honest Carpenter', '어니스트 카펜터', '어니스트카펜터 목수팀'],
  tagline: '반셀프 인테리어 전문 목수팀',

  // 사이트 주소는 배포할 때 GitHub가 자동으로 넣어 줍니다(도메인을 연결하면 그 도메인으로 바뀝니다).
  // 내 컴퓨터에서 확인할 때만 아래 기본값이 쓰입니다.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',

  description:
    '어니스트카펜터는 서울·경기에서 주거·상업공간 반셀프 인테리어를 하는 목수팀입니다. 자재비 실비 정산, 투명한 인건비 청구, 무료 현장 실측과 가견적, 디자인 시안 제안, 철거·전기·페인트·도배·설비·바닥 연계 시공을 제공합니다.',

  phone: '010-6326-0717',
  phoneIntl: '+82-10-6326-0717',

  // 사업장 주소가 있으면 채워 주세요. 비워 두면 주소 없이 출장형(서비스 지역) 업체로 표시됩니다.
  address: null,
  // 예) { postalCode: '12345', region: '경기도', locality: '시흥시', street: '○○로 12' }

  areaServed: ['서울특별시', '경기도'],
  areaNote: '서울·경기 남부·경기 북부 (숙식 제공 시 지방 출장 가능)',

  sns: {
    instagram: 'https://www.instagram.com/honest__carpenter',
    instagramHandle: '@honest__carpenter',
    blog: 'https://m.blog.naver.com/bbikkaclean',
    youtube: 'https://youtube.com/@honest__carpenter',
  },

  // 구글 서치콘솔, 네이버 서치어드바이저에서 받은 소유확인 코드를 붙여 넣는 곳
  // content="..." 안에 있는 값만 넣으면 됩니다.
  verification: {
    google: '',
    naver: '',
  },

  // 문의 문자 양식 (문의 페이지의 '복사' 버튼에 쓰입니다)
  inquiryTemplate: '지역:\n원하시는 시공:\n공간 유형:\n공사 예정일:',
};

export default SITE;
