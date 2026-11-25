export const KR_REGIONS = [
  '서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기',
  '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
]

export const JP_REGIONS = [
  '홋카이도', '아오모리', '이와테', '미야기', '아키타', '야마가타', '후쿠시마',
  '이바라키', '도치기', '군마', '사이타마', '지바', '도쿄', '가나가와',
  '니가타', '도야마', '이시카와', '후쿠이', '야마나시', '나가노', '기후',
  '시즈오카', '아이치', '미에', '시가', '교토', '오사카', '효고', '나라',
  '와카야마', '돗토리', '시마네', '오카야마', '히로시마', '야마구치',
  '도쿠시마', '가가와', '에히메', '고치', '후쿠오카', '사가', '나가사키',
  '구마모토', '오이타', '미야자키', '가고시마', '오키나와',
]

export const COUNTRIES = {
  KR: { currency: 'KRW', regions: KR_REGIONS },
  JP: { currency: 'JPY', regions: JP_REGIONS },
}

export const CATEGORIES = [
  { key: '굿즈', illust: 'teddy', tint: '#FFF1E6' },
  { key: '앨범', illust: 'disk', tint: '#EEF1FF' },
  { key: '화장품', illust: 'lipstick', tint: '#FFEEF1' },
  { key: '문구', illust: 'memo', tint: '#EAF7EE' },
  { key: '가공식품', illust: 'cookie', tint: '#FFF6DB' },
  { key: '기타', illust: 'package', tint: '#F2F4F6' },
]

export const categoryOf = (key) => CATEGORIES.find((c) => c.key === key) || CATEGORIES[5]

export const CARRIERS = ['우체국 EMS', '우체국 K-Packet', '일본우편 EMS', '일본우편 국제소포', '기타']

export const TRADE_STEPS = ['MATCHED', 'PAID', 'PURCHASED', 'SHIPPED', 'DONE']
