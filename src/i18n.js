// 화면 언어 = 현재 사용자 나라 (한국 → 한국어, 일본 → 일본어)
import { computed } from 'vue'
import { me, userById } from './store.js'
import { KR_REGIONS, JP_REGIONS } from './data/constants.js'

export const lang = computed(() => (me.value?.country === 'JP' ? 'ja' : 'ko'))

const REGION_JA = {}
const KR_JA = ['ソウル', '釜山', '大邱', '仁川', '光州', '大田', '蔚山', '世宗', '京畿', '江原', '忠清北道', '忠清南道', '全羅北道', '全羅南道', '慶尚北道', '慶尚南道', '済州']
const JP_JA = ['北海道', '青森', '岩手', '宮城', '秋田', '山形', '福島', '茨城', '栃木', '群馬', '埼玉', '千葉', '東京', '神奈川', '新潟', '富山', '石川', '福井', '山梨', '長野', '岐阜', '静岡', '愛知', '三重', '滋賀', '京都', '大阪', '兵庫', '奈良', '和歌山', '鳥取', '島根', '岡山', '広島', '山口', '徳島', '香川', '愛媛', '高知', '福岡', '佐賀', '長崎', '熊本', '大分', '宮崎', '鹿児島', '沖縄']
KR_REGIONS.forEach((r, i) => { REGION_JA[r] = KR_JA[i] })
JP_REGIONS.forEach((r, i) => { REGION_JA[r] = JP_JA[i] })

const dict = {
  ko: {
    'app.title': 'DOSI TOSHI · 한일 현지 구매대행 마켓',
    'app.logo': 'DOSI TOSHI',
    'demo.strip': '시연 모드 · 오른쪽 위에서 사용자를 바꿔 가며 양쪽 입장을 체험해 보세요',
    'switcher.title': '시연용 사용자 바꾸기',
    'tab.home': '홈', 'tab.new': '글쓰기', 'tab.chats': '거래 · 채팅', 'tab.me': '내 정보',
    'back': '← 뒤로', 'toHome': '홈으로',

    'country.KR': '한국', 'country.JP': '일본',
    'cat.굿즈': '굿즈', 'cat.앨범': '앨범', 'cat.화장품': '화장품', 'cat.문구': '문구', 'cat.가공식품': '가공식품', 'cat.기타': '기타',
    'grade.sprout': '새싹', 'grade.neighbor': '이웃', 'grade.regular': '단골', 'grade.master': '마스터',
    'gdesc.sprout': '가입 후 7일 이내', 'gdesc.neighbor': '기본 등급',
    'gdesc.regular': '보낸 거래 10건 + 평점 4.5 이상', 'gdesc.master': '보낸 거래 30건 + 평점 4.7 이상',
    'post.OPEN': '모집 중', 'post.MATCHED': '거래 중', 'post.DONE': '거래 완료', 'post.CLOSED': '마감',
    'trade.MATCHED': '결제 대기', 'trade.PAID': '결제 완료', 'trade.PURCHASED': '구매 완료', 'trade.SHIPPED': '배송 중', 'trade.DONE': '거래 완료', 'trade.DISPUTE': '분쟁 접수',
    'step.MATCHED': '결제 대기', 'step.PAID': '결제 완료', 'step.PURCHASED': '구매 완료', 'step.SHIPPED': '발송 완료', 'step.DONE': '거래 완료',
    'carrier.우체국 EMS': '우체국 EMS', 'carrier.우체국 K-Packet': '우체국 K-Packet', 'carrier.일본우편 EMS': '일본우편 EMS', 'carrier.일본우편 국제소포': '일본우편 국제소포', 'carrier.기타': '기타',
    'type.REQUEST': '구해요', 'type.OFFER': '사다드려요',
    'limited': '지역 한정', 'verified': '현지 인증',
    'chip.stats': '보낸 거래 {n}건',

    'hero.title': '현지 사람에게 직접 부탁하는<br />한 · 일 구매대행',
    'hero.desc': '쇼핑몰엔 없는 <b>팝업 · 매장 · 지역 한정</b> 상품, 그 동네 사는 사람이 대신 사서 보내드려요.',
    'hint.REQUEST': '사고 싶은 사람이 올린 부탁이에요. 현지에 산다면 "사다줄게요"로 지원해 보세요.',
    'hint.OFFER': '현지 사람이 "우리 동네 물건 사다드려요"라고 올린 글이에요.',
    'search.ph': '상품, 지역 검색 (예: 홋카이도, 포토카드)',
    'filter.allCountries': '전체 나라', 'filter.countryItems': '{country} 상품', 'filter.all': '전체', 'filter.onlyOpen': '모집 중인 글만 보기',
    'empty.posts': '조건에 맞는 글이 없어요.', 'btn.firstPost': '첫 글 올리기', 'fab': '＋ 글쓰기',
    'card.reward': '+ 수고비 {x}', 'card.applicants': '{n}명 지원',

    'new.title': '글쓰기',
    'new.hint.REQUEST': '갖고 싶은 상품을 올리면 그 지역에 사는 사람들이 지원해요.',
    'new.hint.OFFER': '{region}에 사는 내가 동네 상품을 대신 사 줄 수 있다고 알려요.',
    'f.photo': '사진 (선택)', 'f.title': '제목', 'f.category': '카테고리',
    'ph.title.REQUEST': '예: 삿포로 한정 쿠키 2상자 부탁해요', 'ph.title.OFFER': '예: 안동 하회마을 한정 굿즈 사다드려요',
    'food.title': '식품 거래 안내', 'food.agree': '위 내용을 확인했어요',
    'food.rules': [
      '미개봉 · 정식 판매되는 가공식품(과자, 사탕, 차 등)만 가능해요.',
      '육류, 생과일 · 채소, 유제품, 직접 만든 음식은 통관이 안 돼요.',
      '주류, 의약품, 건강기능식품은 거래할 수 없어요.',
      '본인이 먹을 용도(자가사용) 수량 안에서만 부탁해 주세요.',
    ],
    'f.itemCountry': '상품이 있는 나라', 'f.region': '지역', 'f.limited': '이 지역에서만 살 수 있는 상품이에요 (지역 한정)',
    'f.itemPrice': '상품 가격 ({cur})', 'f.shipping': '예상 배송비', 'f.reward': '수고비',
    'preview.total': '구매자 예상 결제액', 'preview.note': '상품가 + 배송비 + 수고비 + 서비스 수수료 5%',
    'f.desc': '자세한 설명', 'ph.desc': '구매처, 수량, 옵션(색상 · 호수 등)을 적어 주세요.',
    'err.title': '제목을 입력해 주세요.', 'err.price': '상품 가격을 입력해 주세요.', 'err.shipping': '예상 배송비를 입력해 주세요. (모르면 0)',
    'err.reward': '수고비를 입력해 주세요.', 'err.food': '식품 거래 안내를 확인하고 체크해 주세요.',
    'btn.submit': '등록하기',

    'notFound.post': '글을 찾을 수 없어요.',
    'a.itemPrice': '상품 가격', 'a.shippingEst': '예상 배송비', 'a.shipping': '배송비', 'a.reward': '수고비',
    'a.buyerFee': '서비스 수수료 (5%)', 'a.buyerTotal': '구매자 결제액',
    'desc.none': '설명이 없어요.',
    'detail.inTrade': '이 글로 거래가 진행 중이에요.', 'btn.viewTrade': '거래 · 채팅 보기', 'detail.otherTrade': '이미 다른 분과 거래가 진행됐어요.',
    'applicants.REQUEST': '사다주겠다는 사람 {n}명', 'applicants.OFFER': '부탁한 사람 {n}명',
    'applicants.sort': '등급 높은 순 · 새싹 우대', 'applicants.none': '아직 지원자가 없어요.',
    'app.fee': '수수료 {p}% 적용', 'app.sameRegion': '같은 지역', 'btn.select': '선택하기',
    'btn.bump': '끌어올리기', 'bump.note': '(유료 옵션 · 시연 무료)', 'btn.close': '마감하기',
    'confirm.select': '{name}님을 {role}로 선택할까요? 다른 지원자는 자동으로 마감돼요.',
    'role.agent': '대리구매자', 'role.buyer': '구매자', 'role.agentShort': '대리구매', 'role.buyerShort': '구매',
    'confirm.close': '이 글을 마감할까요?',
    'applied': '지원했어요!', 'applied.wait': '{name}님의 선택을 기다리는 중이에요.',
    'apply.title.REQUEST': '내가 사다줄게요', 'apply.title.OFFER': '나도 부탁할래요',
    'apply.ph.REQUEST': '언제 · 어디서 살 수 있는지 알려 주면 선택될 확률이 높아요.', 'apply.ph.OFFER': '원하는 상품과 수량을 적어 주세요.',
    'apply.fee': '내 등급 수수료 {p}% · 정산 예정 {amount}',
    'btn.apply.REQUEST': '사다줄게요', 'btn.apply.OFFER': '부탁하기',
    'apply.default.REQUEST': '제가 사다드릴게요!', 'apply.default.OFFER': '부탁드려요!',
    'reason.notOpen': '모집이 끝난 글이에요.', 'reason.mine': '내가 쓴 글이에요.',
    'reason.applied': '이미 지원했어요. 글쓴이의 선택을 기다려 주세요.',
    'reason.country': '이 상품이 있는 나라에 사는 사람만 사다줄 수 있어요.',
    'reason.newbie': '새싹 기간에는 5만 원 이하 거래만 맡을 수 있어요.', 'reason.amount': '(이 거래 ≈ {amount})',

    'notFound.trade': '거래를 찾을 수 없어요.', 'trade.noAccess': '이 거래의 참여자만 볼 수 있어요.', 'trade.switchHint': '오른쪽 위에서 사용자를 바꿔 보세요.',
    'trade.iam': '나는', 'trade.partner': '거래 상대',
    'dispute.banner': '분쟁이 접수됐어요. 운영팀이 확인 중이며, 결제 금액은 계속 보관돼요.',
    'next.pay': '<b>결제해 주세요.</b> 금액은 거래가 끝날 때까지 DOSI TOSHI가 보관해요.',
    'pay.card': '카드', 'pay.easy': '간편결제', 'pay.bank': '계좌이체',
    'pay.mock': '시연용 모의 결제예요. 실제로 돈이 나가지 않아요.',
    'btn.payAmount': '{amount} 결제하기', 'btn.pay': '결제하기 · {amount}',
    'wait.pay': '{name}님의 결제를 기다리고 있어요.',
    'next.receipt': '<b>상품을 사고 영수증 사진을 올려 주세요.</b>',
    'btn.receipt': '구매 완료 알리기', 'btn.receiptSkip': '사진 없이 구매 완료 (시연)',
    'wait.buy': '{name}님이 상품을 사러 가요.',
    'next.ship': '<b>포장해서 보내고 송장번호를 입력해 주세요.</b>',
    'ph.tracking': '송장번호', 'btn.ship': '발송 완료', 'alert.tracking': '송장번호를 입력해 주세요.',
    'wait.ship': '{name}님이 상품을 샀어요. 곧 발송돼요.',
    'btn.receive': '상품 잘 받았어요', 'wait.receive': '구매자가 수령을 확인하면 정산돼요.',
    'confirm.receive': '상품을 받으셨나요? 확인하면 대리구매자에게 정산돼요.',
    'prompt.dispute': '어떤 문제가 있나요? (예: 상품이 오지 않아요, 다른 상품이 왔어요)',
    'done': '거래가 끝났어요!', 'done.payout': '{amount} 정산 완료',
    'review.ask': '{name}님과의 거래는 어땠나요?', 'ph.review': '후기를 남겨 주세요.', 'btn.review': '후기 남기기', 'review.default': '좋은 거래였어요!',
    'review.mine': '내가 남긴 후기', 'review.theirs': '{name}님의 후기',
    'receipt.label': '구매 영수증', 'link.dispute': '문제가 생겼나요? 분쟁 신고',
    'amounts.title': '금액', 'a.payTotal': '결제 금액', 'a.agentFee': '수수료 ({grade} {p}%)', 'a.payout': '정산 예정 금액',
    'a.feeNote': '수수료율은 거래가 시작될 때의 등급으로 고정돼요.',
    'chat.title': '채팅', 'ph.chat': '메시지 보내기', 'btn.send': '전송',

    'sys.matched': '거래가 시작됐어요. {buyer}님이 결제하면 {agent}님이 구매를 진행해요.',
    'sys.paid': '결제가 완료됐어요. 금액은 거래가 끝날 때까지 DOSI TOSHI가 안전하게 보관해요.',
    'sys.purchased': '대리구매자가 상품을 구매하고 영수증을 올렸어요.',
    'sys.shipped': '상품이 발송됐어요. ({carrier} {number})',
    'sys.done': '구매자가 수령을 확인했어요. 대리구매자에게 정산이 진행돼요.',
    'sys.dispute': '분쟁이 접수됐어요. 운영팀이 확인 후 연락드려요. (사유: {reason})',

    'chats.title': '거래 · 채팅', 'chats.empty': '아직 거래가 없어요.', 'chats.emptyHint': '글에 지원하거나, 내 글의 지원자를 선택하면 거래가 시작돼요.',

    'me.grade': '내 등급', 'me.fee': '대리구매 수수료',
    'newbie.benefit': '새싹 혜택 D-{d}', 'newbie.items': '수수료 0% · 지원자 목록 상단 노출',
    'newbie.limit': '새싹 기간에는 5만 원 이하 거래만 맡을 수 있어요.',
    'next.sprout': '{d}일 뒤 {grade} 등급이 돼요', 'next.max': '최고 등급이에요!', 'next.need': '{grade}까지 {parts}',
    'part.sent': '보낸 거래 {n}건 더', 'part.rating': '평점 {r} 이상', 'next.reached': '{grade} 조건 달성!',
    'link.guide': '등급 · 수수료 안내 보기 →',
    'stat.sent': '보낸 거래', 'stat.bought': '받은 거래', 'stat.reviews': '후기 {n}개',
    'me.trades': '내 거래', 'me.posts': '내가 쓴 글 {n}', 'me.noPosts': '아직 쓴 글이 없어요.',
    'btn.reset': '시연 데이터 초기화', 'confirm.reset': '모든 시연 데이터를 처음 상태로 되돌릴까요?',

    'notFound.user': '사용자를 찾을 수 없어요.', 'user.reviews': '받은 후기', 'user.noReviews': '아직 이 서비스에서 받은 후기가 없어요.',
    'user.openPosts': '모집 중인 글', 'user.noOpenPosts': '모집 중인 글이 없어요.',

    'guide.title': '등급 · 수수료 안내', 'guide.h1': '많이 보낼수록 수수료가 내려가요',
    'th.grade': '등급', 'th.cond': '조건', 'th.fee': '수수료',
    'guide.l1': '"보낸 거래" = 대리구매자로 완료한 거래 수예요.',
    'guide.l2': '단골 · 마스터는 지원자 목록에서 <b>위쪽에 먼저 보여요.</b>',
    'guide.l3': '구매자는 등급과 관계없이 서비스 수수료 {p}%를 내요.',
    'guide.l4': '수수료율은 거래가 시작되는 순간의 등급으로 고정돼요.',
    'guide.newbieTitle': '새싹 혜택 (가입 후 7일)',
    'guide.n1': '대리구매 수수료 <b>0%</b>',
    'guide.n2': '지원하면 단골과 같은 순위로 <b>상단 노출</b> → 첫 거래를 빨리 할 수 있어요',
    'guide.n3': '안전을 위해 새싹 기간에는 <b>5만 원 이하</b> 거래만 맡을 수 있어요',
    'guide.safeTitle': '안전 거래',
    'guide.s1': '구매자가 낸 돈은 수령 확인 전까지 DOSI TOSHI가 보관해요 (에스크로).',
    'guide.s2': '대리구매자는 영수증과 송장번호를 꼭 올려야 해요.',
    'guide.s3': '문제가 생기면 거래 화면에서 분쟁 신고를 할 수 있어요.',
    'guide.s4': '환율은 시연용으로 ¥1 = ₩{rate} 고정이에요.',
    'guide.foodTitle': '식품 거래 규칙',
    'home.hello': '{name}님,', 'home.applicants': '지원자 {n}명이 기다리고 있어요', 'home.trades': '진행 중인 거래가 {n}건 있어요', 'home.idle': '오늘은 뭘 부탁해 볼까요?',
    'home.banner.title': '쇼핑몰엔 없는 지역 한정템', 'home.banner.sub': '그 동네 사는 사람이 대신 사서 보내드려요',
    'home.tile.applicants': '내 글 지원자', 'home.tile.trades': '진행 중 거래', 'unit.people': '{n}명', 'unit.count': '{n}건',
    'home.latest': '새로 올라온 글', 'badge.hot': '인기', 'badge.new': 'NEW', 'tab.guide': '혜택',
    'me.hello': '{name}님', 'me.welcome': '반가워요', 'me.short.posts': '내 글', 'me.short.trades': '거래', 'me.short.reviews': '후기', 'me.short.guide': '등급 안내',
    'me.nudge': '후기를 남길 거래가 있어요', 'detail.total': '결제액',
    'cat.open': '모집 중 {n}개', 'cat.write': '이 카테고리로 글쓰기', 'sort.new': '최신순', 'sort.reward': '수고비 높은순', 'sort.price': '가격 낮은순',
    'local': '로컬', 'home.local': '로컬 여행지', 'home.localSub': '대도시 말고, 이런 동네는 어때요?', 'place.items': '한정템 {n}개',
    'region.course': '현지인 추천 1일 코스', 'region.by': '{name}님 추천', 'region.posts': '{region}에서 살 수 있는 것', 'region.people': '{region}에 사는 이웃',
    'region.noCourse': '아직 추천 코스가 없어요. 이 지역 이웃이 곧 채워 줄 거예요.', 'region.noPeople': '아직 이 지역에 사는 이웃이 없어요.', 'region.metro': '대도시',
    'kind.sight': '관광', 'kind.walk': '산책', 'kind.food': '먹거리', 'kind.shop': '쇼핑',
    'tab.map': '지도', 'map.title': '로컬 지도', 'map.sub': '블록을 누르면 그 지역 여행 페이지로 가요. 회색은 관광객이 몰리는 대도시예요.', 'map.legendCount': '숫자 = 모집 중인 한정템',
    'area.generic': '{prefs} 지역을 묶은 권역이에요.', 'area.prefs': '포함 지역',
    'pick.title': '우리 동네 자랑', 'pick.sub': '이 동네 사는 이웃들이 직접 올렸어요', 'pick.add': '우리 동네 자랑하기',
    'pick.onlyLocal': '{area}에 사는 이웃만 자랑을 올릴 수 있어요', 'pick.none': '아직 자랑이 없어요. 이 동네 이웃이 첫 번째로 올려 주세요!',
    'pick.kind.spot': '명소', 'pick.kind.food': '먹거리', 'pick.kind.item': '특산품',
    'pick.askOffer': '{name}님에게 사다 달라고 하기', 'pick.askRequest': '이거 부탁하기', 'pick.like': '좋아요', 'pick.wantGo': '가 보고 싶어요',
    'pick.new.hint': '{region}의 자랑거리를 알려 주세요. 직접 사다 줄 수 있으면 바로 대리구매로 이어져요.',
    'pick.f.kind': '종류', 'pick.f.title': '이름', 'pick.f.desc': '자랑 한마디', 'pick.ph.title': '예: 하회탈 미니 마그넷', 'pick.ph.desc': '어디서 파는지, 왜 좋은지 알려 주세요.',
    'pick.f.offer': '이거 제가 사다 드릴 수 있어요', 'pick.f.offerSub': '사다드려요 글이 같이 올라가서 바로 부탁을 받을 수 있어요', 'pick.submit': '자랑 올리기',
    'pick.offerTitle': '{title} 사다드려요', 'pick.requestTitle': '{title} 부탁해요', 'pick.linked': '사다드려요 글 있음',
    'plan.title': '알뜰 여행 플랜', 'plan.sub': '이 동네 사는 사람이 직접 짠 알뜰 코스예요', 'plan.add': '플랜 올리기', 'plan.none': '아직 플랜이 없어요.',
    'plan.days1': '당일치기', 'plan.days2': '1박 2일', 'plan.total': '예상 비용', 'plan.free': '무료', 'plan.day': '{n}일차',
    'plan.estimate': '시연용 예상치예요. 실제 가격과 다를 수 있어요.', 'plan.tips': '알뜰 팁', 'plan.fromPick': '동네 자랑',
    'plan.askOffer': '{name}님에게 대리구매 부탁하기', 'plan.count': '플랜 {n}개',
    'plan.new.hint': '{region}을(를) 알뜰하게 여행하는 코스를 알려 주세요.', 'plan.f.title': '플랜 이름', 'plan.ph.title': '예: 안동 2만 원 당일치기',
    'plan.f.days': '일정', 'plan.f.items': '코스', 'plan.f.time': '시간', 'plan.f.place': '장소', 'plan.f.cost': '비용 ({cur})', 'plan.f.note': '한 줄 설명',
    'plan.addItem': '장소 추가', 'plan.f.tips': '알뜰 팁 (최대 3개)', 'plan.ph.tip': '예: 월영교 야경은 무료예요', 'plan.submit': '플랜 올리기',
    'plan.err.items': '장소를 하나 이상 입력해 주세요.', 'plan.remove': '삭제',
    'trade.visit': '이 상품의 고향, {region}에 가 볼까요?', 'trade.visitSub': '알뜰 여행 플랜 보기',

    'time.now': '방금 전', 'time.min': '{n}분 전', 'time.hour': '{n}시간 전', 'time.day': '{n}일 전',
    'alert.storage': '브라우저 저장 공간이 부족해요. 사진을 줄이거나 데모 데이터를 초기화해 주세요.',
  },

  ja: {
    'app.title': 'DOSI TOSHI · 日韓ローカル購入代行マーケット',
    'app.logo': 'DOSI TOSHI',
    'demo.strip': 'デモモード · 右上でユーザーを切り替えて、両方の立場を体験できます',
    'switcher.title': 'デモ用ユーザー切替',
    'tab.home': 'ホーム', 'tab.new': '投稿する', 'tab.chats': '取引・チャット', 'tab.me': 'マイページ',
    'back': '← 戻る', 'toHome': 'ホームへ',

    'country.KR': '韓国', 'country.JP': '日本',
    'cat.굿즈': 'グッズ', 'cat.앨범': 'アルバム', 'cat.화장품': 'コスメ', 'cat.문구': '文房具', 'cat.가공식품': 'お菓子・加工食品', 'cat.기타': 'その他',
    'grade.sprout': 'わかば', 'grade.neighbor': 'ご近所', 'grade.regular': '常連', 'grade.master': 'マスター',
    'gdesc.sprout': '登録から7日以内', 'gdesc.neighbor': '基本ランク',
    'gdesc.regular': '代理購入10件 + 評価4.5以上', 'gdesc.master': '代理購入30件 + 評価4.7以上',
    'post.OPEN': '募集中', 'post.MATCHED': '取引中', 'post.DONE': '取引完了', 'post.CLOSED': '締切',
    'trade.MATCHED': '支払い待ち', 'trade.PAID': '支払い完了', 'trade.PURCHASED': '購入完了', 'trade.SHIPPED': '配送中', 'trade.DONE': '取引完了', 'trade.DISPUTE': 'トラブル申告中',
    'step.MATCHED': '支払い待ち', 'step.PAID': '支払い完了', 'step.PURCHASED': '購入完了', 'step.SHIPPED': '発送完了', 'step.DONE': '取引完了',
    'carrier.우체국 EMS': '韓国郵便 EMS', 'carrier.우체국 K-Packet': '韓国郵便 K-Packet', 'carrier.일본우편 EMS': '日本郵便 EMS', 'carrier.일본우편 국제소포': '日本郵便 国際小包', 'carrier.기타': 'その他',
    'type.REQUEST': '買ってほしい', 'type.OFFER': '買ってきます',
    'limited': '地域限定', 'verified': '現地認証',
    'chip.stats': '代理購入 {n}件',

    'hero.title': '現地の人に直接頼める<br />日韓購入代行',
    'hero.desc': 'ネット通販にはない<b>ポップアップ・店舗・地域限定</b>の商品を、その街に住む人が代わりに買って送ります。',
    'hint.REQUEST': '買いたい人のお願いです。現地に住んでいるなら「買ってきます」で応募しましょう。',
    'hint.OFFER': '現地の人による「地元の商品、買ってきます」の投稿です。',
    'search.ph': '商品・地域で検索（例：ソウル、トレカ）',
    'filter.allCountries': 'すべての国', 'filter.countryItems': '{country}の商品', 'filter.all': 'すべて', 'filter.onlyOpen': '募集中のみ表示',
    'empty.posts': '条件に合う投稿がありません。', 'btn.firstPost': '最初の投稿をする', 'fab': '＋ 投稿',
    'card.reward': '+ お礼 {x}', 'card.applicants': '{n}人が応募',

    'new.title': '投稿する',
    'new.hint.REQUEST': '欲しい商品を投稿すると、その地域に住む人が応募してくれます。',
    'new.hint.OFFER': '{region}に住む私が、地元の商品を代わりに買えることを知らせます。',
    'f.photo': '写真（任意）', 'f.title': 'タイトル', 'f.category': 'カテゴリー',
    'ph.title.REQUEST': '例：ソウル限定のトレカをお願いします', 'ph.title.OFFER': '例：鳥取の地域限定グッズを買ってきます',
    'food.title': '食品取引のご案内', 'food.agree': '上記の内容を確認しました',
    'food.rules': [
      '未開封・正規販売の加工食品（お菓子、飴、お茶など）のみ取引できます。',
      '肉類、生の果物・野菜、乳製品、手作りの食品は通関できません。',
      'お酒、医薬品、健康食品は取引できません。',
      '自分で消費する量（個人使用）の範囲内でお願いしてください。',
    ],
    'f.itemCountry': '商品がある国', 'f.region': '地域', 'f.limited': 'この地域でしか買えない商品です（地域限定）',
    'f.itemPrice': '商品価格（{cur}）', 'f.shipping': '予想送料', 'f.reward': 'お礼',
    'preview.total': '購入者の予想支払額', 'preview.note': '商品価格 + 送料 + お礼 + サービス手数料5%',
    'f.desc': '詳しい説明', 'ph.desc': '購入場所・数量・オプション（色・番号など）を書いてください。',
    'err.title': 'タイトルを入力してください。', 'err.price': '商品価格を入力してください。', 'err.shipping': '予想送料を入力してください。（不明なら0）',
    'err.reward': 'お礼を入力してください。', 'err.food': '食品取引のご案内を確認してチェックしてください。',
    'btn.submit': '投稿する',

    'notFound.post': '投稿が見つかりません。',
    'a.itemPrice': '商品価格', 'a.shippingEst': '予想送料', 'a.shipping': '送料', 'a.reward': 'お礼',
    'a.buyerFee': 'サービス手数料（5%）', 'a.buyerTotal': '購入者の支払額',
    'desc.none': '説明はありません。',
    'detail.inTrade': 'この投稿で取引が進行中です。', 'btn.viewTrade': '取引・チャットを見る', 'detail.otherTrade': 'すでに他の方と取引が進んでいます。',
    'applicants.REQUEST': '買ってくれる人 {n}人', 'applicants.OFFER': 'お願いした人 {n}人',
    'applicants.sort': 'ランク順 · わかば優遇', 'applicants.none': 'まだ応募者はいません。',
    'app.fee': '手数料{p}%適用', 'app.sameRegion': '同じ地域', 'btn.select': '選ぶ',
    'btn.bump': '上位に表示', 'bump.note': '（有料オプション・デモは無料）', 'btn.close': '締め切る',
    'confirm.select': '{name}さんを{role}に選びますか？他の応募者は自動的に締め切られます。',
    'role.agent': '代理購入者', 'role.buyer': '購入者', 'role.agentShort': '代理購入', 'role.buyerShort': '購入',
    'confirm.close': 'この投稿を締め切りますか？',
    'applied': '応募しました！', 'applied.wait': '{name}さんの選択を待っています。',
    'apply.title.REQUEST': '私が買ってきます', 'apply.title.OFFER': '私もお願いしたい',
    'apply.ph.REQUEST': 'いつ・どこで買えるか書くと選ばれやすくなります。', 'apply.ph.OFFER': '欲しい商品と数量を書いてください。',
    'apply.fee': '私のランク手数料{p}% · 精算予定 {amount}',
    'btn.apply.REQUEST': '買ってきます', 'btn.apply.OFFER': 'お願いする',
    'apply.default.REQUEST': '私が買ってきます！', 'apply.default.OFFER': 'お願いします！',
    'reason.notOpen': '募集が終了した投稿です。', 'reason.mine': '自分の投稿です。',
    'reason.applied': 'すでに応募済みです。投稿者の選択をお待ちください。',
    'reason.country': 'この商品がある国に住む人だけが代理購入できます。',
    'reason.newbie': 'わかば期間中は5万ウォン（約5,400円）以下の取引のみ引き受けられます。', 'reason.amount': '（この取引 ≈ {amount}）',

    'notFound.trade': '取引が見つかりません。', 'trade.noAccess': 'この取引の参加者のみ閲覧できます。', 'trade.switchHint': '右上でユーザーを切り替えてみてください。',
    'trade.iam': '私は', 'trade.partner': '取引相手',
    'dispute.banner': 'トラブル申告を受け付けました。運営が確認中で、支払い金額は引き続き保管されます。',
    'next.pay': '<b>お支払いください。</b>代金は取引完了までDOSI TOSHIが保管します。',
    'pay.card': 'カード', 'pay.easy': 'スマホ決済', 'pay.bank': '銀行振込',
    'pay.mock': 'デモ用の模擬決済です。実際にはお金は動きません。',
    'btn.payAmount': '{amount} 支払う', 'btn.pay': '支払う · {amount}',
    'wait.pay': '{name}さんの支払いを待っています。',
    'next.receipt': '<b>商品を購入して、レシートの写真をアップしてください。</b>',
    'btn.receipt': '購入完了を知らせる', 'btn.receiptSkip': '写真なしで購入完了（デモ）',
    'wait.buy': '{name}さんが商品を買いに行きます。',
    'next.ship': '<b>梱包して発送し、追跡番号を入力してください。</b>',
    'ph.tracking': '追跡番号', 'btn.ship': '発送完了', 'alert.tracking': '追跡番号を入力してください。',
    'wait.ship': '{name}さんが商品を購入しました。まもなく発送されます。',
    'btn.receive': '商品を受け取りました', 'wait.receive': '購入者が受け取りを確認すると精算されます。',
    'confirm.receive': '商品を受け取りましたか？確認すると代理購入者に精算されます。',
    'prompt.dispute': 'どんな問題がありましたか？（例：商品が届かない、違う商品が届いた）',
    'done': '取引が完了しました！', 'done.payout': '{amount} 精算完了',
    'review.ask': '{name}さんとの取引はいかがでしたか？', 'ph.review': 'レビューを書いてください。', 'btn.review': 'レビューを書く', 'review.default': '良い取引でした！',
    'review.mine': '私のレビュー', 'review.theirs': '{name}さんのレビュー',
    'receipt.label': '購入レシート', 'link.dispute': '問題がありましたか？トラブル申告',
    'amounts.title': '金額', 'a.payTotal': '支払い金額', 'a.agentFee': '手数料（{grade} {p}%）', 'a.payout': '精算予定金額',
    'a.feeNote': '手数料率は取引開始時のランクで固定されます。',
    'chat.title': 'チャット', 'ph.chat': 'メッセージを送る', 'btn.send': '送信',

    'sys.matched': '取引が始まりました。{buyer}さんが支払うと{agent}さんが購入を進めます。',
    'sys.paid': '支払いが完了しました。代金は取引完了までDOSI TOSHIが安全に保管します。',
    'sys.purchased': '代理購入者が商品を購入し、レシートをアップしました。',
    'sys.shipped': '商品が発送されました。（{carrier} {number}）',
    'sys.done': '購入者が受け取りを確認しました。代理購入者への精算が行われます。',
    'sys.dispute': 'トラブル申告を受け付けました。運営が確認後ご連絡します。（理由：{reason}）',

    'chats.title': '取引・チャット', 'chats.empty': 'まだ取引はありません。', 'chats.emptyHint': '投稿に応募するか、自分の投稿の応募者を選ぶと取引が始まります。',

    'me.grade': '私のランク', 'me.fee': '代理購入手数料',
    'newbie.benefit': 'わかば特典 残り{d}日', 'newbie.items': '手数料0% · 応募者リストで上位表示',
    'newbie.limit': 'わかば期間中は5万ウォン（約5,400円）以下の取引のみ引き受けられます。',
    'next.sprout': '{d}日後に{grade}ランクになります', 'next.max': '最高ランクです！', 'next.need': '{grade}まで：{parts}',
    'part.sent': 'あと代理購入{n}件', 'part.rating': '評価{r}以上', 'next.reached': '{grade}の条件達成！',
    'link.guide': 'ランク・手数料の案内を見る →',
    'stat.sent': '代理購入', 'stat.bought': '依頼', 'stat.reviews': 'レビュー{n}件',
    'me.trades': '私の取引', 'me.posts': '私の投稿 {n}', 'me.noPosts': 'まだ投稿はありません。',
    'btn.reset': 'デモデータをリセット', 'confirm.reset': 'すべてのデモデータを初期状態に戻しますか？',

    'notFound.user': 'ユーザーが見つかりません。', 'user.reviews': 'もらったレビュー', 'user.noReviews': 'まだこのサービスでのレビューはありません。',
    'user.openPosts': '募集中の投稿', 'user.noOpenPosts': '募集中の投稿はありません。',

    'guide.title': 'ランク・手数料のご案内', 'guide.h1': 'たくさん代理購入するほど手数料が下がります',
    'th.grade': 'ランク', 'th.cond': '条件', 'th.fee': '手数料',
    'guide.l1': '「代理購入」＝代理購入者として完了した取引数です。',
    'guide.l2': '常連・マスターは応募者リストの<b>上位に表示されます。</b>',
    'guide.l3': '購入者はランクに関係なくサービス手数料{p}%を支払います。',
    'guide.l4': '手数料率は取引開始時のランクで固定されます。',
    'guide.newbieTitle': 'わかば特典（登録から7日間）',
    'guide.n1': '代理購入手数料<b>0%</b>',
    'guide.n2': '応募すると常連と同じ順位で<b>上位表示</b> → 初取引がしやすくなります',
    'guide.n3': '安全のため、わかば期間中は<b>5万ウォン（約5,400円）以下</b>の取引のみ引き受けられます',
    'guide.safeTitle': '安心取引',
    'guide.s1': '購入者の代金は受け取り確認までDOSI TOSHIが保管します（エスクロー）。',
    'guide.s2': '代理購入者はレシートと追跡番号を必ずアップします。',
    'guide.s3': '問題があれば取引画面からトラブル申告ができます。',
    'guide.s4': '為替レートはデモ用に ¥1 = ₩{rate} で固定です。',
    'guide.foodTitle': '食品取引のルール',
    'home.hello': '{name}さん、', 'home.applicants': '応募者{n}人が待っています', 'home.trades': '進行中の取引が{n}件あります', 'home.idle': '今日は何をお願いしますか？',
    'home.banner.title': 'ネットにない地域限定品', 'home.banner.sub': 'その街に住む人が代わりに買って送ります',
    'home.tile.applicants': '投稿への応募', 'home.tile.trades': '進行中の取引', 'unit.people': '{n}人', 'unit.count': '{n}件',
    'home.latest': '新着の投稿', 'badge.hot': '人気', 'badge.new': 'NEW', 'tab.guide': '特典',
    'me.hello': '{name}さん', 'me.welcome': 'ようこそ', 'me.short.posts': '投稿', 'me.short.trades': '取引', 'me.short.reviews': 'レビュー', 'me.short.guide': 'ランク案内',
    'me.nudge': 'レビューを書ける取引があります', 'detail.total': '支払額',
    'cat.open': '募集中 {n}件', 'cat.write': 'このカテゴリーで投稿する', 'sort.new': '新着順', 'sort.reward': 'お礼が高い順', 'sort.price': '価格が安い順',
    'local': 'ローカル', 'home.local': 'ローカル旅先', 'home.localSub': '大都市だけじゃなく、こんな街はいかがですか？', 'place.items': '限定品 {n}件',
    'region.course': '地元民おすすめ1日コース', 'region.by': '{name}さんのおすすめ', 'region.posts': '{region}で買えるもの', 'region.people': '{region}に住むご近所さん',
    'region.noCourse': 'まだおすすめコースはありません。地元の人がもうすぐ追加してくれます。', 'region.noPeople': 'まだこの地域に住む人はいません。', 'region.metro': '大都市',
    'kind.sight': '観光', 'kind.walk': '散歩', 'kind.food': 'グルメ', 'kind.shop': 'ショッピング',
    'tab.map': '地図', 'map.title': 'ローカルマップ', 'map.sub': 'ブロックをタップすると地域の旅ページへ。グレーは観光客が集中する大都市です。', 'map.legendCount': '数字 = 募集中の限定品',
    'area.generic': '{prefs}があるエリアです。', 'area.prefs': '含まれる地域',
    'pick.title': '地元自慢', 'pick.sub': 'この街に住む人が直接投稿しました', 'pick.add': '地元を自慢する',
    'pick.onlyLocal': '{area}に住む人だけが投稿できます', 'pick.none': 'まだ投稿がありません。地元の人の最初の投稿を待っています！',
    'pick.kind.spot': '名所', 'pick.kind.food': 'グルメ', 'pick.kind.item': '特産品',
    'pick.askOffer': '{name}さんに買ってきてもらう', 'pick.askRequest': 'これをお願いする', 'pick.like': 'いいね', 'pick.wantGo': '行ってみたい',
    'pick.new.hint': '{region}の自慢を教えてください。自分で買ってこられるなら、そのまま代理購入につながります。',
    'pick.f.kind': '種類', 'pick.f.title': '名前', 'pick.f.desc': 'ひとこと自慢', 'pick.ph.title': '例：砂丘の砂時計キーホルダー', 'pick.ph.desc': 'どこで売っているか、なぜおすすめか教えてください。',
    'pick.f.offer': 'これ、私が買ってこられます', 'pick.f.offerSub': '「買ってきます」投稿も一緒に作られ、すぐにお願いを受けられます', 'pick.submit': '投稿する',
    'pick.offerTitle': '{title}を買ってきます', 'pick.requestTitle': '{title}をお願いします', 'pick.linked': '「買ってきます」あり',
    'plan.title': 'お得な旅プラン', 'plan.sub': 'この街に住む人が作ったお得なコースです', 'plan.add': 'プランを投稿', 'plan.none': 'まだプランはありません。',
    'plan.days1': '日帰り', 'plan.days2': '1泊2日', 'plan.total': '予想費用', 'plan.free': '無料', 'plan.day': '{n}日目',
    'plan.estimate': 'デモ用の目安です。実際の価格とは異なる場合があります。', 'plan.tips': '節約のコツ', 'plan.fromPick': '地元自慢',
    'plan.askOffer': '{name}さんに代理購入をお願いする', 'plan.count': 'プラン{n}件',
    'plan.new.hint': '{region}をお得に旅するコースを教えてください。', 'plan.f.title': 'プラン名', 'plan.ph.title': '例：鳥取 1万円で日帰り',
    'plan.f.days': '日程', 'plan.f.items': 'コース', 'plan.f.time': '時間', 'plan.f.place': '場所', 'plan.f.cost': '費用（{cur}）', 'plan.f.note': 'ひとこと',
    'plan.addItem': '場所を追加', 'plan.f.tips': '節約のコツ（最大3つ）', 'plan.ph.tip': '例：砂丘は入場無料です', 'plan.submit': 'プランを投稿',
    'plan.err.items': '場所を1つ以上入力してください。', 'plan.remove': '削除',
    'trade.visit': 'この商品のふるさと、{region}へ行ってみませんか？', 'trade.visitSub': 'お得な旅プランを見る',

    'time.now': 'たった今', 'time.min': '{n}分前', 'time.hour': '{n}時間前', 'time.day': '{n}日前',
    'alert.storage': 'ブラウザの保存容量が足りません。写真を減らすか、デモデータをリセットしてください。',
  },
}

export function t(key, params = {}) {
  const s = dict[lang.value][key] ?? dict.ko[key] ?? key
  if (typeof s !== 'string') return s
  return s.replace(/\{(\w+)\}/g, (_, k) => (params[k] ?? `{${k}}`))
}

// 시드 데이터의 {ko, ja} 값은 현재 언어로, 사용자가 직접 쓴 문자열은 그대로
export function tx(v) {
  if (v == null) return ''
  if (typeof v === 'string') return v
  return v[lang.value] ?? v.ko ?? v.ja ?? ''
}

export const uname = (u) => (u ? tx(u.name) : '')
export const regionName = (r) => (lang.value === 'ja' ? REGION_JA[r] || r : r)
export const countryName = (c) => t('country.' + c)
export const catName = (k) => t('cat.' + k)
export const gradeName = (g) => t('grade.' + g.key)
export const gradeLabel = (g) => gradeName(g)
export const carrierName = (c) => t('carrier.' + c)

export function messageText(m) {
  if (!m) return ''
  if (!m.sys) return tx(m.text)
  const p = { ...m.params }
  if (p.buyer) p.buyer = uname(userById(p.buyer))
  if (p.agent) p.agent = uname(userById(p.agent))
  if (p.carrier) p.carrier = carrierName(p.carrier)
  return t('sys.' + m.sys, p)
}

export function timeAgo(ts, now = Date.now()) {
  const m = Math.floor((now - ts) / 60000)
  if (m < 1) return t('time.now')
  if (m < 60) return t('time.min', { n: m })
  const h = Math.floor(m / 60)
  if (h < 24) return t('time.hour', { n: h })
  const d = Math.floor(h / 24)
  if (d < 30) return t('time.day', { n: d })
  return new Date(ts).toLocaleDateString(lang.value === 'ja' ? 'ja-JP' : 'ko-KR')
}
