// 3D 일러스트 아이콘: Microsoft Fluent Emoji 3D (MIT 라이선스)
const BASE = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/'

const FILES = {
  teddy: ['Teddy bear', 'teddy_bear'],
  disk: ['Optical disk', 'optical_disk'],
  lipstick: ['Lipstick', 'lipstick'],
  memo: ['Memo', 'memo'],
  cookie: ['Cookie', 'cookie'],
  package: ['Package', 'package'],
  airplane: ['Airplane', 'airplane'],
  seedling: ['Seedling', 'seedling'],
  gift: ['Wrapped gift', 'wrapped_gift'],
  chat: ['Speech balloon', 'speech_balloon'],
  truck: ['Delivery truck', 'delivery_truck'],
  bags: ['Shopping bags', 'shopping_bags'],
  star: ['Glowing star', 'glowing_star'],
  memoTabs: ['Bookmark tabs', 'bookmark_tabs'],
  receipt: ['Receipt', 'receipt'],
  party: ['Party popper', 'party_popper'],
  hourglass: ['Hourglass not done', 'hourglass_not_done'],
  card: ['Credit card', 'credit_card'],
  letter: ['Love letter', 'love_letter'],
  ticket: ['Ticket', 'ticket'],
  desert: ['Desert', 'desert'],
  mountain: ['Snow-capped mountain', 'snow-capped_mountain'],
  hut: ['Hut', 'hut'],
  camera: ['Camera', 'camera'],
  food: ['Fork and knife with plate', 'fork_and_knife_with_plate'],
  pin: ['Round pushpin', 'round_pushpin'],
  map: ['World map', 'world_map'],
  postbox: ['Postbox', 'postbox'],
  snowflake: ['Snowflake', 'snowflake'],
  sunrise: ['Sunrise over mountains', 'sunrise_over_mountains'],
  bridge: ['Bridge at night', 'bridge_at_night'],
  castle: ['Japanese castle', 'japanese_castle'],
  shrine: ['Shinto shrine', 'shinto_shrine'],
  onsen: ['Hot springs', 'hot_springs'],
  wave: ['Water wave', 'water_wave'],
  classical: ['Classical building', 'classical_building'],
}

export function illust(key) {
  const [dir, file] = FILES[key] || FILES.package
  return `${BASE}${encodeURIComponent(dir)}/3D/${file}_3d.png`
}
