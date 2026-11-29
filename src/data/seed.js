// 시연용 초기 데이터. 시각은 "지금" 기준 상대값.
// 글 · 메시지 · 후기는 {ko, ja} 두 언어로 넣어 "자동 번역"처럼 보이게 한다.
import { calcAmounts, currencyOf } from '../rules.js'

const MIN = 60 * 1000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

export function createSeed() {
  const now = Date.now()
  const ago = (ms) => now - ms
  const L = (ko, ja) => ({ ko, ja })
  const H = (sent, bought, rating, count) => ({ sent, bought, ratingSum: rating * count, ratingCount: count })

  const users = [
    { id: 'u1', name: L('민지', 'ミンジ'), country: 'KR', region: '경북', color: '#C0563F', localVerified: true, joinedAt: ago(120 * DAY),
      bio: L('안동 사는 직장인. 일본 지역 한정 과자 모으는 게 취미예요.', '安東に住む会社員。日本の地域限定お菓子を集めるのが趣味です。'), history: H(6, 11, 4.8, 6) },
    { id: 'u2', name: L('하루카', 'ハルカ'), country: 'JP', region: '돗토리', color: '#3E5F96', localVerified: true, joinedAt: ago(400 * DAY),
      bio: L('돗토리에서 나고 자랐어요. 우리 동네 좋은 거 많이 알려드릴게요!', '鳥取で生まれ育ちました。地元のいいもの、たくさん紹介します！'), history: H(41, 8, 4.9, 45) },
    { id: 'u3', name: L('유토', 'ユウト'), country: 'JP', region: '도쿄', color: '#4C7C5A', localVerified: true, joinedAt: ago(200 * DAY),
      bio: L('도쿄 회사원. 팝업스토어 자주 다녀요.', '東京の会社員。ポップアップストアによく行きます。'), history: H(9, 5, 4.6, 12) },
    { id: 'u4', name: L('서준', 'ソジュン'), country: 'KR', region: '부산', color: '#6A5A8E', localVerified: true, joinedAt: ago(300 * DAY),
      bio: L('부산 토박이. 피규어 수집가.', '釜山生まれ釜山育ち。フィギュアコレクター。'), history: H(12, 4, 4.7, 14) },
    { id: 'u5', name: L('사쿠라', 'サクラ'), country: 'JP', region: '홋카이도', color: '#B85E73', localVerified: true, joinedAt: ago(2 * DAY),
      bio: L('삿포로 대학생이에요. 한국 문구 좋아해요!', '札幌の大学生です。韓国の文房具が大好き！'), history: H(0, 0, 0, 0) },
    { id: 'u6', name: L('지우', 'ジウ'), country: 'KR', region: '서울', color: '#B9852E', localVerified: false, joinedAt: ago(1 * DAY),
      bio: L('성수동 근처 살아요. 막 가입했어요.', '聖水洞の近くに住んでいます。登録したばかりです。'), history: H(0, 0, 0, 0) },
    { id: 'u7', name: L('켄타', 'ケンタ'), country: 'JP', region: '홋카이도', color: '#2F7C88', localVerified: true, joinedAt: ago(250 * DAY),
      bio: L('삿포로역 근처 근무. 퇴근길에 사다드릴게요.', '札幌駅の近くで勤務。仕事帰りに買ってきます。'), history: H(18, 2, 4.6, 20) },
  ]

  const post = (o) => ({ image: null, regionLimited: false, status: 'OPEN', bumpedAt: o.createdAt, ...o })

  const posts = [
    post({ id: 'p1', authorId: 'u1', type: 'REQUEST', category: '가공식품', itemCountry: 'JP', region: '홋카이도', regionLimited: true, itemPrice: 1800, shippingFee: 1500, reward: 800, createdAt: ago(3 * HOUR),
      title: L('홋카이도 한정 화이트 초콜릿 쿠키 2상자 부탁해요', '北海道限定ホワイトチョコクッキー2箱お願いします'),
      description: L('신치토세 공항이나 삿포로 시내 기념품 가게에서 파는 화이트 초콜릿 샌드 쿠키예요.\n12개입 2상자 부탁드려요! 미개봉 제품이면 돼요.',
        '新千歳空港や札幌市内のお土産屋さんで売っているホワイトチョコのサンドクッキーです。\n12枚入りを2箱お願いします！未開封品ならOKです。') }),
    post({ id: 'p3', authorId: 'u3', type: 'REQUEST', category: '앨범', itemCountry: 'KR', region: '서울', regionLimited: true, itemPrice: 25000, shippingFee: 12000, reward: 5000, createdAt: ago(5 * HOUR),
      title: L('성수 팝업 한정 아이돌 포토카드 세트', '聖水ポップアップ限定アイドルトレカセット'),
      description: L('성수동 팝업스토어에서만 파는 포토카드 세트예요.\n오픈런이 필요할 수도 있어서 수고비 넉넉히 드려요.',
        '聖水洞のポップアップストアでしか買えないトレカセットです。\n朝から並ぶ必要があるかもしれないので、お礼は多めにお渡しします。') }),
    post({ id: 'p8', authorId: 'u5', type: 'REQUEST', category: '문구', itemCountry: 'KR', region: '서울', regionLimited: true, itemPrice: 18000, shippingFee: 11000, reward: 4000, createdAt: ago(9 * HOUR),
      title: L('광화문 대형서점 한정 다이어리 + 펜 세트', '光化門の大型書店限定 手帳＋ペンセット'),
      description: L('서점 매장에서만 파는 2027 다이어리랑 펜 세트예요. 색상은 민트로 부탁드려요!',
        '書店の店舗でしか売っていない2027年の手帳とペンのセットです。色はミントでお願いします！') }),
    post({ id: 'p9', authorId: 'u6', type: 'REQUEST', category: '가공식품', itemCountry: 'JP', region: '교토', regionLimited: true, itemPrice: 1296, shippingFee: 1500, reward: 600, createdAt: ago(20 * HOUR),
      title: L('교토 한정 말차 쿠키 1상자', '京都限定 抹茶クッキー1箱'),
      description: L('교토역 기념품 가게에서 파는 말차 랑그드샤 쿠키요. 유통기한 넉넉한 걸로 부탁드려요.',
        '京都駅のお土産屋さんで売っている抹茶ラングドシャです。賞味期限が長めのものをお願いします。') }),
    post({ id: 'p11', authorId: 'u7', type: 'REQUEST', category: '앨범', itemCountry: 'KR', region: '서울', itemPrice: 54000, shippingFee: 15000, reward: 6000, createdAt: ago(1 * DAY),
      title: L('K-pop 앨범 3종 세트 (매장 특전 포함)', 'K-POPアルバム3種セット（店舗特典付き）'),
      description: L('오프라인 매장 구매 특전 포토카드가 꼭 필요해요. 3종 모두 부탁드려요.',
        '店舗購入特典のトレカが必ず欲しいです。3種類すべてお願いします。') }),
    post({ id: 'p2', authorId: 'u4', type: 'REQUEST', category: '굿즈', itemCountry: 'JP', region: '도쿄', regionLimited: true, itemPrice: 6600, shippingFee: 1800, reward: 1500, status: 'MATCHED', createdAt: ago(4 * DAY),
      title: L('시부야 팝업스토어 한정 캐릭터 피규어', '渋谷ポップアップストア限定キャラクターフィギュア'),
      description: L('시부야 팝업에서만 파는 한정 컬러 피규어예요. 박스 훼손 없이 부탁드려요.',
        '渋谷のポップアップでしか買えない限定カラーのフィギュアです。箱が傷まないようにお願いします。') }),
    post({ id: 'p4', authorId: 'u2', type: 'REQUEST', category: '화장품', itemCountry: 'KR', region: '부산', itemPrice: 32000, shippingFee: 13000, reward: 6000, status: 'MATCHED', createdAt: ago(2 * DAY),
      title: L('올리브영 한정 기획 쿠션 팩트 (21호)', 'オリーブヤング限定 企画クッションファンデ（21号）'),
      description: L('한국 매장 한정 기획세트예요. 리필 포함 구성으로 부탁드려요.',
        '韓国の店舗限定の企画セットです。リフィル付きのセットでお願いします。') }),
    post({ id: 'p5', authorId: 'u2', type: 'OFFER', category: '굿즈', itemCountry: 'JP', region: '돗토리', regionLimited: true, itemPrice: 1200, shippingFee: 1400, reward: 500, createdAt: ago(6 * HOUR),
      title: L('돗토리 주민이 지역 한정 굿즈 사다드려요', '鳥取在住の私が地域限定グッズを買ってきます'),
      description: L('돗토리 사구 기념품, 지역 캐릭터 키링, 배 모양 소품 등 사다드릴 수 있어요.\n원하시는 상품을 지원 메시지에 적어주세요. 가격은 상품 1개 기준이에요.',
        '鳥取砂丘のお土産、ご当地キャラのキーホルダー、梨モチーフの雑貨などを買ってこられます。\n欲しい商品を応募メッセージに書いてください。価格は商品1個あたりです。') }),
    post({ id: 'p6', authorId: 'u4', type: 'OFFER', category: '굿즈', itemCountry: 'KR', region: '부산', regionLimited: true, itemPrice: 15000, shippingFee: 12000, reward: 4000, createdAt: ago(12 * HOUR),
      title: L('부산 해운대 · 감천마을 한정 굿즈 사다드려요', '釜山 海雲台・甘川村の限定グッズ買ってきます'),
      description: L('부산에서만 파는 엽서, 마그넷, 에코백 등 대신 사드려요. 주말마다 갈 수 있어요.',
        '釜山でしか買えないポストカード、マグネット、エコバッグなどを代わりに買います。毎週末行けます。') }),
    post({ id: 'p7', authorId: 'u1', type: 'OFFER', category: '굿즈', itemCountry: 'KR', region: '경북', regionLimited: true, itemPrice: 8000, shippingFee: 10000, reward: 3000, createdAt: ago(30 * HOUR),
      title: L('안동 하회마을 한정 미니 탈 마그넷 사다드려요', '安東河回村限定 ミニお面マグネット買ってきます'),
      description: L('하회마을 기념품 가게에서 파는 미니 탈 마그넷이에요. 종류가 10가지 넘게 있어요!',
        '河回村のお土産屋さんで売っているミニお面のマグネットです。10種類以上あります！') }),
    post({ id: 'p10', authorId: 'u1', type: 'REQUEST', category: '가공식품', itemCountry: 'JP', region: '돗토리', regionLimited: true, itemPrice: 1500, shippingFee: 1500, reward: 700, status: 'DONE', createdAt: ago(20 * DAY),
      title: L('돗토리 배 젤리 3팩', '鳥取の梨ゼリー3パック'),
      description: L('돗토리 특산 배로 만든 젤리예요.', '鳥取特産の梨で作ったゼリーです。') }),
  ]

  const app = (id, postId, userId, message, createdAt, status = 'WAITING') => ({ id, postId, userId, message, status, createdAt })
  const applications = [
    app('a1', 'p1', 'u3', L('도쿄 홋카이도 안테나숍에서 살 수 있어요. 이번 주말 가능해요.', '東京の北海道アンテナショップで買えます。今週末いけます。'), ago(2 * HOUR)),
    app('a2', 'p1', 'u7', L('삿포로역 근처에서 일해요. 내일 퇴근길에 바로 살 수 있어요!', '札幌駅の近くで働いています。明日の仕事帰りにすぐ買えます！'), ago(1 * HOUR)),
    app('a3', 'p1', 'u5', L('홋카이도 살아요! 첫 거래라 정성껏 포장해 드릴게요 🙂', '北海道に住んでいます！初めての取引なので丁寧に梱包します🙂'), ago(40 * MIN)),
    app('a4', 'p3', 'u4', L('다음 주 수요일 서울 출장 때 들를 수 있어요.', '来週水曜日のソウル出張のときに寄れます。'), ago(4 * HOUR)),
    app('a5', 'p3', 'u6', L('성수동 근처 살아요! 주말 오픈런 가능합니다.', '聖水洞の近くに住んでいます！週末の開店ダッシュできます。'), ago(3 * HOUR)),
    app('a6', 'p5', 'u4', L('사구 모래시계 키링 2개 부탁드려요!', '砂丘の砂時計キーホルダーを2つお願いします！'), ago(5 * HOUR)),
    app('a7', 'p7', 'u5', L('하회탈 마그넷 너무 귀여워요! 2개 부탁드려요.', 'お面マグネットかわいい！2つお願いします。'), ago(10 * HOUR)),
    app('a8', 'p2', 'u3', L('시부야 근처 회사 다녀요. 오픈 첫날 갈 수 있어요.', '渋谷の近くの会社に勤めています。オープン初日に行けます。'), ago(4 * DAY - HOUR), 'SELECTED'),
    app('a9', 'p4', 'u4', L('집 앞이 매장이에요. 바로 사드릴게요.', '家の前がお店です。すぐ買ってきます。'), ago(2 * DAY - HOUR), 'SELECTED'),
    app('a10', 'p10', 'u2', L('돗토리 주민이에요. 마트에서 바로 살 수 있어요.', '鳥取在住です。スーパーですぐ買えます。'), ago(20 * DAY - HOUR), 'SELECTED'),
  ]

  const makeTrade = (id, p, buyerId, agentId, agentFeeRate, agentGradeAtStart, steps, extra = {}) => {
    const buyer = users.find((u) => u.id === buyerId)
    const base = {
      itemPrice: p.itemPrice, shippingFee: p.shippingFee, reward: p.reward,
      currency: currencyOf(p.itemCountry), agentFeeRate, buyerCurrency: currencyOf(buyer.country),
    }
    return {
      id, postId: p.id, buyerId, agentId, ...base, agentGradeAtStart, ...calcAmounts(base),
      status: steps[steps.length - 1].status, history: steps,
      receiptImage: null, carrier: '', trackingNumber: '', createdAt: steps[0].at, ...extra,
    }
  }
  const P = (id) => posts.find((p) => p.id === id)

  const trades = [
    makeTrade('t1', P('p2'), 'u4', 'u3', 0.05, 'neighbor', [
      { status: 'MATCHED', at: ago(4 * DAY - 50 * MIN) },
      { status: 'PAID', at: ago(4 * DAY - 40 * MIN) },
      { status: 'PURCHASED', at: ago(3 * DAY) },
      { status: 'SHIPPED', at: ago(2 * DAY) },
    ], { carrier: '일본우편 EMS', trackingNumber: 'EJ123456789JP' }),
    makeTrade('t2', P('p10'), 'u1', 'u2', 0.01, 'master', [
      { status: 'MATCHED', at: ago(20 * DAY - 50 * MIN) },
      { status: 'PAID', at: ago(20 * DAY - 40 * MIN) },
      { status: 'PURCHASED', at: ago(19 * DAY) },
      { status: 'SHIPPED', at: ago(18 * DAY) },
      { status: 'DONE', at: ago(15 * DAY) },
    ], { carrier: '일본우편 EMS', trackingNumber: 'EJ987654321JP' }),
    makeTrade('t3', P('p4'), 'u2', 'u4', 0.03, 'regular', [
      { status: 'MATCHED', at: ago(2 * DAY - 50 * MIN) },
      { status: 'PAID', at: ago(2 * DAY - 30 * MIN) },
    ]),
  ]

  let mid = 0
  const msg = (tradeId, senderId, text, at) => ({ id: `m${++mid}`, tradeId, senderId, text, createdAt: at })
  const sys = (tradeId, key, params, at) => ({ id: `m${++mid}`, tradeId, senderId: null, sys: key, params, createdAt: at })
  const messages = [
    sys('t1', 'matched', { buyer: 'u4', agent: 'u3' }, ago(4 * DAY - 50 * MIN)),
    msg('t1', 'u4', L('안녕하세요! 잘 부탁드려요 🙏', 'こんにちは！よろしくお願いします🙏'), ago(4 * DAY - 45 * MIN)),
    sys('t1', 'paid', {}, ago(4 * DAY - 40 * MIN)),
    msg('t1', 'u3', L('오픈 첫날 다녀왔어요! 한정 컬러 무사히 샀습니다.', 'オープン初日に行ってきました！限定カラー無事に買えました。'), ago(3 * DAY)),
    sys('t1', 'purchased', {}, ago(3 * DAY)),
    sys('t1', 'shipped', { carrier: '일본우편 EMS', number: 'EJ123456789JP' }, ago(2 * DAY)),
    msg('t1', 'u3', L('뽁뽁이 두 겹으로 포장했어요. 3~4일 정도 걸릴 거예요!', 'プチプチ2重で梱包しました。3〜4日くらいで届くと思います！'), ago(2 * DAY - 5 * MIN)),
    sys('t2', 'matched', { buyer: 'u1', agent: 'u2' }, ago(20 * DAY - 50 * MIN)),
    sys('t2', 'done', {}, ago(15 * DAY)),
    msg('t2', 'u1', L('잘 받았어요! 젤리 너무 맛있어요 🍐', '届きました！ゼリーすごくおいしいです🍐'), ago(15 * DAY - 10 * MIN)),
    sys('t3', 'matched', { buyer: 'u2', agent: 'u4' }, ago(2 * DAY - 50 * MIN)),
    sys('t3', 'paid', {}, ago(2 * DAY - 30 * MIN)),
    msg('t3', 'u2', L('21호로 부탁드려요! 감사합니다 😊', '21号でお願いします！ありがとうございます😊'), ago(2 * DAY - 20 * MIN)),
  ]

  const reviews = [
    { id: 'v1', tradeId: 't2', writerId: 'u1', targetId: 'u2', rating: 5, createdAt: ago(15 * DAY - 5 * MIN),
      comment: L('포장이 정말 꼼꼼했어요. 돗토리 여행 가 보고 싶어졌어요!', '梱包がとても丁寧でした。鳥取に旅行に行きたくなりました！') },
    { id: 'v2', tradeId: 't2', writerId: 'u2', targetId: 'u1', rating: 5, createdAt: ago(15 * DAY - 2 * MIN),
      comment: L('빠르게 결제해 주셔서 감사해요. 또 거래해요!', 'すぐに支払っていただきありがとうございます。またよろしくお願いします！') },
  ]


  // 동네 자랑: 현지 사람이 올린 "우리 동네엔 이런 게 있어요". offerPostId가 있으면 그 사람의 사다드려요 글로 이어진다
  const pick = (id, authorId, country, region, kind, title, desc, likes, createdAt, offerPostId = null) =>
    ({ id, authorId, country, region, kind, title, desc, likes, likedBy: [], offerPostId, image: null, createdAt })
  const picks = [
    pick('k1', 'u2', 'JP', '돗토리', 'item', L('사구 모래시계 키링', '砂丘の砂時計キーホルダー'), L('진짜 사구 모래가 들어간 작은 모래시계. 사구 기념품 가게에서만 팔아요.', '本物の砂丘の砂が入った小さな砂時計。砂丘のお土産屋さんだけで売っています。'), 42, ago(2 * DAY), 'p5'),
    pick('k2', 'u2', 'JP', '돗토리', 'spot', L('돗토리 사구', '鳥取砂丘'), L('일본 최대급 해안 사구. 해 질 녘이 제일 예뻐요. 바로 옆 모래 미술관도 꼭!', '日本最大級の海岸砂丘。夕暮れが一番きれい。隣の砂の美術館もぜひ！'), 87, ago(5 * DAY)),
    pick('k3', 'u2', 'JP', '돗토리', 'food', L('20세기 배 젤리', '二十世紀梨ゼリー'), L('돗토리 특산 배로 만든 젤리. 마트에서도 팔아서 쉽게 살 수 있어요.', '鳥取特産の梨で作ったゼリー。スーパーでも買えます。'), 35, ago(9 * DAY)),
    pick('k4', 'u7', 'JP', '홋카이도', 'spot', L('오타루 운하', '小樽運河'), L('삿포로에서 기차로 금방. 저녁에 가스등 켜질 때 산책하세요.', '札幌から電車ですぐ。ガス灯がつく夕方の散歩がおすすめ。'), 64, ago(3 * DAY)),
    pick('k5', 'u5', 'JP', '홋카이도', 'food', L('삿포로 한정 화이트 초콜릿 쿠키', '札幌限定ホワイトチョコクッキー'), L('공항이랑 시내 기념품 가게에서 팔아요. 선물용으로 최고!', '空港や市内のお土産屋さんで買えます。お土産に最高！'), 51, ago(1 * DAY)),
    pick('k6', 'u7', 'JP', '홋카이도', 'spot', L('니조 시장', '二条市場'), L('아침 해산물 덮밥으로 하루를 시작해 보세요.', '朝の海鮮丼で一日をスタート。'), 29, ago(6 * DAY)),
    pick('k7', 'u1', 'KR', '경북', 'item', L('하회탈 미니 마그넷', '河回仮面のミニマグネット'), L('하회마을 기념품 가게에서만 파는 미니 탈 마그넷. 10가지가 넘어요!', '河回村のお土産屋さん限定のミニ仮面マグネット。10種類以上！'), 38, ago(2 * DAY), 'p7'),
    pick('k8', 'u1', 'KR', '경북', 'spot', L('안동 하회마을', '安東 河回村'), L('유네스코 세계유산 전통 마을. 밤에는 월영교 야경도 예뻐요.', 'ユネスコ世界遺産の伝統村。夜は月映橋の夜景もきれい。'), 73, ago(8 * DAY)),
    pick('k9', 'u4', 'KR', '부산', 'item', L('감천문화마을 엽서 세트', '甘川文化村のポストカードセット'), L('마을 작가들이 그린 엽서. 마을 안 가게에서만 팔아요.', '村の作家が描いたポストカード。村の中のお店だけで販売。'), 22, ago(4 * DAY), 'p6'),
  ]

  // 알뜰 여행 플랜: 현지인이 짠 코스. cost는 작성자 나라 통화(시연용 예상치), pickId는 동네 자랑 연결
  const it = (day, time, place, note, cost, pickId = null) => ({ day, time, place, note, cost, pickId })
  const plans = [
    { id: 'pl1', authorId: 'u2', country: 'JP', region: '돗토리', days: 2, likes: 58, likedBy: [], createdAt: ago(3 * DAY),
      title: L('돗토리 사구와 옛 거리 1박 2일', '鳥取砂丘と古い町並み 1泊2日'),
      items: [
        it(1, '10:00', L('돗토리 사구', '鳥取砂丘'), L('입장료 없이 걸어서 둘러봐요', '入場無料で歩いて回れます'), 0, 'k2'),
        it(1, '11:30', L('모래 미술관', '砂の美術館'), L('사구 바로 옆 모래 조각 전시', '砂丘のすぐ隣の砂像展示'), 800),
        it(1, '13:00', L('해산물 점심', '海鮮ランチ'), L('역 근처 식당 정식', '駅近くの食堂の定食'), 1500),
        it(1, '15:00', L('사구 기념품 가게', '砂丘のお土産屋さん'), L('모래시계 키링은 여기서만', '砂時計キーホルダーはここだけ'), 1200, 'k1'),
        it(1, '18:00', L('역 앞 비즈니스호텔', '駅前のビジネスホテル'), L('1박, 조식 없음', '1泊・朝食なし'), 6500),
        it(2, '09:30', L('구라요시로 이동', '倉吉へ移動'), L('기차로 약 1시간', '電車で約1時間'), 1000),
        it(2, '10:30', L('흰 벽 창고 거리', '白壁土蔵群'), L('옛 거리 산책', '古い町並みを散歩'), 0),
        it(2, '12:00', L('20세기 배 디저트', '二十世紀梨のデザート'), L('배 젤리는 기념품으로', '梨ゼリーはお土産に'), 600, 'k3'),
      ],
      tips: [L('사구와 흰 벽 창고 거리는 입장료가 없어요', '砂丘と白壁土蔵群は入場無料です'), L('숙소는 사구 근처보다 역 앞이 저렴해요', '宿は砂丘の近くより駅前が安いです'), L('주말에는 관광 순환 버스를 알아보세요', '週末は観光循環バスもチェック')] },
    { id: 'pl2', authorId: 'u7', country: 'JP', region: '홋카이도', days: 1, likes: 41, likedBy: [], createdAt: ago(2 * DAY),
      title: L('삿포로 · 오타루 알뜰 당일치기', '札幌・小樽 お得な日帰り'),
      items: [
        it(1, '08:00', L('니조 시장', '二条市場'), L('아침 해산물 덮밥', '朝の海鮮丼'), 2000, 'k6'),
        it(1, '10:30', L('기차로 오타루 왕복', '電車で小樽往復'), L('삿포로역에서 출발', '札幌駅から出発'), 1500),
        it(1, '11:30', L('오타루 운하', '小樽運河'), L('운하 따라 산책', '運河沿いを散歩'), 0, 'k4'),
        it(1, '13:00', L('상점가 간식', '商店街で食べ歩き'), L('디저트 하나씩 맛보기', 'スイーツを少しずつ'), 800),
        it(1, '17:00', L('시내 마트에서 한정 과자', '市内のスーパーで限定お菓子'), L('선물은 여기서 한 번에', 'お土産はここでまとめて'), 1500, 'k5'),
      ],
      tips: [L('오타루 운하 산책은 무료예요', '小樽運河の散歩は無料です'), L('한정 과자는 공항보다 시내 마트가 쌀 때가 있어요', '限定お菓子は空港より市内のスーパーが安いことも')] },
    { id: 'pl3', authorId: 'u1', country: 'KR', region: '경북', days: 1, likes: 33, likedBy: [], createdAt: ago(4 * DAY),
      title: L('안동 하회마을 알뜰 당일치기', '安東・河回村 お得な日帰り'),
      items: [
        it(1, '10:00', L('하회마을', '河回村'), L('입장권으로 마을 전체 둘러보기', '入場券で村全体を見学'), 5000, 'k8'),
        it(1, '11:30', L('하회탈 기념품 가게', '仮面のお土産屋さん'), L('미니 탈 마그넷', 'ミニ仮面マグネット'), 8000, 'k7'),
        it(1, '13:00', L('안동 찜닭 골목', '安東チムタク通り'), L('2명이 한 마리 나눠 먹기', '2人で1羽をシェア'), 15000),
        it(1, '15:00', L('버스로 시내 이동', 'バスで市内へ'), L('시간표 미리 확인', '時刻表を事前に確認'), 2000),
        it(1, '17:30', L('월영교 야경', '月映橋の夜景'), L('해 질 녘부터 조명', '夕方からライトアップ'), 0),
      ],
      tips: [L('월영교 야경은 무료예요', '月映橋の夜景は無料です'), L('찜닭은 2명이 한 마리면 충분해요', 'チムタクは2人で1羽で十分です'), L('마을까지 가는 버스는 자주 없으니 시간표를 꼭 확인하세요', '村へのバスは本数が少ないので時刻表を必ず確認')] },
  ]

  // AI로 만든 이미지 (public/photos)
  const PHOTO = { p1: 'p1', p2: 'p2', p3: 'p3', p4: 'p4', p9: 'p9', p5: 'kiring', p7: 'magnet', k1: 'kiring', k7: 'magnet', k2: 'k2', k4: 'k4', k8: 'k8' }
  ;[...posts, ...picks].forEach((x) => { if (PHOTO[x.id]) x.image = 'photos/' + PHOTO[x.id] + '.jpg' })

  return { currentUserId: 'u1', users, posts, applications, trades, messages, reviews, reports: [], picks, plans }
}
