// 권역 정보: 일본 8개 지방 · 한국 7개 권역
// - prefs: 포함된 도/현 (글은 도/현으로 쓰고 권역으로 묶어 본다)
// - metro: 팀 발표 자료의 관광 소비 집중 지역 (일본 간토 · 간사이 / 한국 수도권 · 부산권 · 제주)
// - map: 블록 지도 위치 (칸 단위 x, y, w, h)
const L = (ko, ja) => ({ ko, ja })

// 칸 지도: 글자 하나 = 칸 하나 (점은 바다). 같은 글자끼리 이어져 한 권역이 된다.
// label: 이름표 위치 (칸 좌표, 소수 가능)
// 테트리스 블록 모양(네모 · ㄴ · ㄱ · 막대)만 쓴다. 크기는 늘이거나 줄여도 됨
export const MAPS = {
  JP: {
    rows: [
      '.......HHH',
      '.......HHH',
      '.......HHH',
      '..........',
      '.......TT.',
      '.......TT.',
      '......BTT.',
      '......BTT.',
      '......BKK.',
      '.....BBKK.',
      '..CCSS....',
      '.QC.S.....',
      '.QRRS.....',
      '.QQ.......',
    ],
    keys: { H: 'hokkaido', T: 'tohoku', K: 'kanto', B: 'chubu', S: 'kansai', C: 'chugoku', R: 'shikoku', Q: 'kyushu' },
    label: { hokkaido: [8, 1], tohoku: [7.5, 5.5], kanto: [7.5, 8.5], chubu: [5.9, 7.2], kansai: [4.6, 10.2], chugoku: [2.5, 10.2], shikoku: [2.5, 12], kyushu: [1.2, 12.7] },
  },
  KR: {
    rows: [
      '..GGG.',
      'CCGGG.',
      'CCGGG.',
      'KKKKBB',
      'KKKKBB',
      'JJJJBB',
      'JJNNNN',
      'JJ....',
      '......',
      '.EE...',
    ],
    keys: { C: 'capital', G: 'gangwon', K: 'chungcheong', B: 'gyeongbuk', J: 'jeolla', N: 'gyeongnam', E: 'jeju' },
    label: { capital: [0.5, 1.5], gangwon: [3, 1], chungcheong: [1.5, 3.5], gyeongbuk: [4.5, 4], jeolla: [1, 6.2], gyeongnam: [3.6, 6], jeju: [1.5, 9] },
  },
}

export const AREAS = [
  // ── 일본 ──
  { key: 'hokkaido', country: 'JP', name: L('홋카이도', '北海道'), prefs: ['홋카이도'], illust: 'snowflake', tint: '#E4EEFA',
    intro: L('일본 최북단의 큰 섬. 해산물과 유제품, 한정 과자가 유명해요.', '日本最北の大きな島。海産物や乳製品、限定お菓子が有名です。') },
  { key: 'tohoku', country: 'JP', name: L('도호쿠', '東北'), prefs: ['아오모리', '이와테', '미야기', '아키타', '야마가타', '후쿠시마'], illust: 'sunrise', tint: '#E9F3E6' },
  { key: 'kanto', country: 'JP', name: L('간토', '関東'), prefs: ['이바라키', '도치기', '군마', '사이타마', '지바', '도쿄', '가나가와'], illust: 'bridge', tint: '#EEF0F3', metro: true },
  { key: 'chubu', country: 'JP', name: L('주부', '中部'), prefs: ['니가타', '도야마', '이시카와', '후쿠이', '야마나시', '나가노', '기후', '시즈오카', '아이치'], illust: 'mountain', tint: '#E6EEF8' },
  { key: 'kansai', country: 'JP', name: L('간사이', '関西'), prefs: ['미에', '시가', '교토', '오사카', '효고', '나라', '와카야마'], illust: 'castle', tint: '#EEF0F3', metro: true },
  { key: 'chugoku', country: 'JP', name: L('주고쿠', '中国'), prefs: ['돗토리', '시마네', '오카야마', '히로시마', '야마구치'], illust: 'desert', tint: '#FBEBD6',
    intro: L('돗토리 · 시마네 · 히로시마가 있는 혼슈 서쪽. 사구와 배, 조용한 옛 거리가 있어요.', '鳥取・島根・広島がある本州の西側。砂丘と梨、静かな古い町並みがあります。') },
  { key: 'shikoku', country: 'JP', name: L('시코쿠', '四国'), prefs: ['도쿠시마', '가가와', '에히메', '고치'], illust: 'shrine', tint: '#F3EAF6' },
  { key: 'kyushu', country: 'JP', name: L('규슈 · 오키나와', '九州・沖縄'), prefs: ['후쿠오카', '사가', '나가사키', '구마모토', '오이타', '미야자키', '가고시마', '오키나와'], illust: 'onsen', tint: '#FDECEA' },

  // ── 한국 ──
  { key: 'capital', country: 'KR', name: L('수도권', '首都圏'), prefs: ['서울', '경기', '인천'], illust: 'classical', tint: '#EEF0F3', metro: true },
  { key: 'gangwon', country: 'KR', name: L('강원', '江原'), prefs: ['강원'], illust: 'mountain', tint: '#E6EEF8' },
  { key: 'chungcheong', country: 'KR', name: L('충청', '忠清'), prefs: ['대전', '세종', '충북', '충남'], illust: 'sunrise', tint: '#E9F3E6' },
  { key: 'gyeongbuk', country: 'KR', name: L('대구 · 경북', '大邱・慶北'), prefs: ['대구', '경북'], illust: 'hut', tint: '#F1E9DC',
    intro: L('안동과 경주가 있는 한국 전통문화의 중심지예요.', '安東と慶州がある、韓国の伝統文化の中心地です。') },
  { key: 'jeolla', country: 'KR', name: L('전라', '全羅'), prefs: ['광주', '전북', '전남'], illust: 'food', tint: '#FDF3DA' },
  { key: 'gyeongnam', country: 'KR', name: L('부산 · 울산 · 경남', '釜山・蔚山・慶南'), prefs: ['부산', '울산', '경남'], illust: 'wave', tint: '#EEF0F3', metro: true },
  { key: 'jeju', country: 'KR', name: L('제주', '済州'), prefs: ['제주'], illust: 'wave', tint: '#EEF0F3', metro: true },
]

export const areaByKey = (key) => AREAS.find((a) => a.key === key)
export const areaOf = (country, region) => AREAS.find((a) => a.country === country && a.prefs.includes(region))
export const isLocal = (country, region) => !areaOf(country, region)?.metro

export const PICK_KINDS = { spot: 'camera', food: 'cookie', item: 'gift' }
