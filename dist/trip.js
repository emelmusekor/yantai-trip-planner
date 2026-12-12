import { mountGuide } from './guide.js';

const el = id => document.getElementById(id);

const number = new Intl.NumberFormat('ko-KR');
const won = amount => number.format(amount) + '원';
const airfare = 382229;
const booking = id => 'https://kr.trip.com/hotels/yantai-hotel-detail-' + id + '/?checkin=2027-01-12&checkout=2027-01-15&adult=2&children=0&crn=1&curr=KRW';

const source = {
  airport: 'https://www.ytairport.com.cn/index/Page/index.html?cate=9',
  airportFood: 'https://www.ytairport.com.cn/index.php/index/Restaurant/info.html?cate=56&id=58',
  airportToPenglai: 'https://www.rome2rio.com/s/Yantai-Penglai-Airport-YNT/Penglai-Pavilion',
  penglai: 'https://whlyj.yantai.gov.cn/col/col42217/art/2026/art_bddd086c1d114ed9850fef150ce6096f.html',
  penglaiHours: 'https://you.ctrip.com/sight/yantai170/9838.html',
  penglaiLunch: 'https://gs.ctrip.com/html5/you/foods/fooddetail/2134658/12469079.html',
  localFood: 'https://www.yantai.gov.cn/col/col43277/art/2026/art_58cb219fc12649f6a9db696fc8b88e9b.html',
  hillBreakfast: 'https://gs.ctrip.com/html5/you/foods/fooddetail/170/5462889.html',
  townFood: 'https://whlyj.yantai.gov.cn/col/col42217/art/2026/art_e082b836b2c3426087040546d97d7b1b.html',
  seafood: 'https://whlyj.yantai.gov.cn/col/col42216/art/2026/art_14a7063c9e384d8c89eb277488370aa3.html',
  memory: 'https://www.yantai.gov.cn/col/col11748/art/2026/art_1390c7b6e9f64086a492beb689a18ffb.html',
  changyu: 'https://whlyj.yantai.gov.cn/col/col42216/art/2026/art_0434dd584dc54536900c59c19ffce9fe.html',
  hill: 'https://www.amap.com/place/B021704P2I',
  museum: 'https://www.yantai.gov.cn/art/2022/7/28/art_43273_2967890.html',
  gangan: 'https://us.trip.com/restaurant/china/yantai/detail/restaurant-121271237/',
  wangjiao: 'https://gs.ctrip.com/html5/you/foods/fooddetail/100039/15155083.html',
  oldRestaurant: 'https://yantai.city8.com/cater/8d8g1k7fbgzrb50f7d',
  westDumplings: 'https://whlyj.yantai.gov.cn/col/col42216/art/2026/art_911cf047ff0d4e90af14d98f8e64da27.html',
  westBreakfast: 'https://www.amap.com/place/B021702BW4',
  westLunch: 'https://gs.ctrip.com/html5/you/foods/fooddetail/170/7484977.html',
  westDinner: 'https://hk.trip.com/restaurant/china/yantai/detail/restaurant-151787831/',
  seaWalk: 'https://whlyj.yantai.gov.cn/col/col42216/art/2026/art_2471ee5fa4d94f13a81029cc6e7e959f.html',
  sunTower: 'https://you.ctrip.com/sight/yantai170/145268936.html',
  hongkou: 'https://www.yantai.gov.cn/col/col43277/art/2026/art_e1ff250f7b31475fbef8d220da28d42d.html',
  atourReviews: 'https://kr.trip.com/hotels/yantai-hotel-detail-134394363/yantai-binhai-plaza-no-1-bathing-beach-seaview-atour-hotel/review.html',
  atourInfo: 'https://hotels.ctrip.com/hotels/134394363.html',
  indigoOpening: 'https://www.prnasia.com/story/457558-1.shtml',
  indigoMap: 'https://www.amap.com/place/B0KGZU4IKX'
};

const breakfastTown = ['09:00', '시난허의 펑라이 소면(蓬莱小面, 西南河路71-5号). 문을 안 열면 09:00 개점으로 안내된 하이다오 소면(海岛小面, 大马路111号 16号楼A栋1F).', source.localFood];
const breakfastHill = ['10:00', '란바이 옌타이산점(蓝白自选餐厅, 东太平街42–43号). 10:00 개점 안내에 맞춰 늦은 아침으로 잡고, 유탸오·죽·만두를 가볍게 먹어요.', source.hillBreakfast];
const breakfastWest = ['09:00', '영허 두유 우의광장점(永和豆浆, 泰山路52号)에서 두유·유탸오. 아침 영업시간은 확인 후 방문하고, 미영업이면 전날 사 둔 간단식으로 바꿔요.', source.westBreakfast];
const wine = ['10:15', '창위 와인문화박물관(大马路56号)에서 지하 저장고. 관람 60–75분 예상. 공지 기준 08:00–17:00, 16:30 입장 마감.', source.changyu];
const gangan = ['12:15', '소청리 赶海儿(所城里大街60号)에서 삼치만두와 새우 요리. 대기가 길면 같은 골목권의 本家大院(北门里街30号) 개불덮밥으로 바꿔요.', source.gangan];
const courtyard = ['17:45', '百纳·观澜(朝阳街4–8号). 해삼과 제철 해산물을 먹을 경우 주문 전에 시가·중량을 확인해요. 만석이면 福来齐 차오양제점(朝阳街98-2号).', source.seafood];
const casualDinner = ['17:40', '소청리 本家大院(北门里街30号)에서 개불덮밥과 채소나 두부 요리. 해산물 모둠 대신 두 사람이 나눠 먹을 만큼만 주문해요.', source.seafood];
const wangjiao = ['17:40', '旺角小渔村 얼마루점(二马路66号)에서 개불·부추 덮밥과 굴튀김.', source.wangjiao];
const westDumplings = ['18:00', '小船渔家 화산로 2호점에서 해산물 만두와 따뜻한 요리.', source.westDumplings];
const westDinner = ['17:30', '渔港甄宴 진사탄점(泰山路18号)에서 개불덮밥과 굴찜.', source.westDinner];
const penglaiMorning = ['09:55', '펑라이각 진양문(振扬门) 입장. 수성 → 단애산 누각 → 해안 전망 순서로 1시간 반~2시간. 12월 안내는 08:00–17:00, 입장 16:00 마감이고 1월 운영은 전날 확인해요.', source.penglaiHours];
const penglaiLunch = ['12:10', '抹直口特色菜馆 펑라이각점(沙浦路, 水城社区居委会 동쪽). 성게 달걀찜과 해산물 두부, 또는 삼치만두를 나눠 먹어요.', source.penglaiLunch];
const hill = ['14:00', '차오양제와 옌타이산 옛 영사관을 70–90분 둘러봐요. 강풍이면 차오양 기억관으로 이동. 12/1 공지 기준 09:00–19:00.', source.memory];
const sunTower = ['10:30', '시광탑(时光塔, 海滨路扬帆广场) 전시와 바다 전망을 60–90분. 최근 안내는 09:00–17:00, 16:30 입장 마감. 위챗 예약과 여행일 운영을 전날 확인해요.', source.sunTower];
const westLunch = ['12:30', '锦绣江南 개발구점(海滨路34号)에서 하이양 수타면과 미니 만두.', source.westLunch];
const beach = ['14:30', '진사탄 해변 30–45분. 후사광장과 고독한 고래 중 바람이 잦아든 한 구간만 걸어요. 강풍이면 이온몰 진사탄점으로 바꿔요.', source.seaWalk];
const oldRestaurant = ['17:45', '蓬莱春(毓璜顶西路13号)에서 산둥식 소라 볶음과 생선살 요리.', source.oldRestaurant];
const outbound = ['06:50', 'MU5050 인천 출발 → 옌타이 07:30 도착, 현지 시각. 인천공항 03:50 도착 목표. 중국은 한국보다 1시간 느려요.'];
const arrivals = ['07:30', '입국, 수하물 수령, 차량 합류에 50–90분을 잡아요. 간단한 아침은 인천공항에서 준비하거나 옌타이 도착 후 영업 중인 매장에서 사요.', source.airportFood];

const plans = {
  a: {
    label: 'A',
    hotel: '아투어 빈하이광장 시뷰',
    room: '이그제큐티브 오션뷰 더블 · 30㎡ · 금연 · 기존 타워에 2026년 개업',
    rate: 268473,
    fit: '옌타이산과 소청리를 걸어서 이틀에 나눠 봐요.',
    check: '최근 후기에서 침구와 설비가 깔끔하다는 평이 많았어요. 같은 객실이 28°C를 넘고 온도 조절이 어려웠다는 후기가 있어, 예약 전에 겨울철 온도 조절과 담배 냄새가 날 때의 객실 교체를 확인해요.',
    booking: booking('134394363'),
    evidence: [source.atourReviews, '최근 객실 후기'],
    address: ['16:00', '아투어 체크인. 大马路52号 世茂天际B座, 프런트 14층.', source.atourInfo],
    firstDinner: wangjiao,
    town: { title: '옌타이산과 차오양제', meal: '란바이 늦은 아침 · 차오양제 해산물', stops: [breakfastHill, ['10:50', '옌타이산 옛 영사관과 항구 전망. 70–85분 정도 보고 등대가 닫혀 있으면 전망 산책만 해요.', source.hill], ['12:40', '福来齐 차오양제점(朝阳街98-2号). 아침이 늦었으니 생선알 만두와 푸산식 닭요리를 한 접시씩. 점심 마감 시각은 전날 확인해요.', source.seafood], ['14:15', '차오양 기억관(09:00–19:00 안내)과 차오양제. 저녁 전에 숙소에서 한 시간 쉴 수 있어요.', source.memory], courtyard] },
    third: { title: '소청리와 옛 와인 저장고', meal: '펑라이 소면 · 삼치만두 · 산둥식 소라 볶음', stops: [breakfastTown, wine, gangan, ['14:30', '빈하이광장과 홍커우1920 거리. 강풍이면 옌타이시박물관으로 이동.', source.hongkou], oldRestaurant] },
    delay: { title: '창위 박물관과 소청리', meal: '삼치만두 · 개불덮밥', stops: [['09:10', '공항에서 아투어까지 차로 45–65분 예상. 프런트에 짐을 맡겨요.', source.atourInfo], ['10:40', '창위 박물관 지하 저장고. 입국이 밀렸다면 소청리 점심을 먼저 먹고 박물관을 14:00에 봐요. 입장 마감 16:30.', source.changyu], ['12:20', ...gangan.slice(1)], ['16:00', '객실 체크인. 문을 닫은 상태에서 담배 냄새와 온도 조절을 확인해요.', source.atourInfo], wangjiao] },
    laterDinner: oldRestaurant,
    returnTime: '04:20',
  },
  b: {
    label: 'B',
    hotel: '진사탄 호텔 인디고',
    room: '디럭스 부티크 오션뷰 더블 · 55㎡ · 욕조 · 금연 · 2024년 신축 개업',
    rate: 443376,
    fit: '넓은 객실과 해변 산책이 좋아요. 구시가지는 택시로 하루 다녀와요.',
    check: '금연층 객실을 요청하고, 객실이나 복도에서 담배 냄새가 날 때 방을 바꿀 수 있는지 확인해요.',
    booking: booking('120876043'),
    evidence: [source.indigoOpening, '신축 개업 근거'],
    address: ['15:00', '인디고 체크인. 海滨路26号 金沙汇文化广场1号楼.', source.indigoMap],
    firstDinner: westDumplings,
    town: { title: '즈푸 구시가지 하루', meal: '삼치만두 · 차오양제 해산물', stops: [['08:20', '호텔에서 즈푸로 택시 30–45분. 기사에게 시난허루(西南河路)를 보여줘요.'], breakfastTown, wine, gangan, hill, courtyard, ['19:05', '택시로 진사탄 숙소까지 30–45분 예상.', source.indigoMap]] },
    third: { title: '진사탄과 시광탑', meal: '하이양 수타면 · 굴찜', stops: [breakfastWest, sunTower, westLunch, beach, westDinner] },
    delay: { title: '진사탄 실내 관람부터', meal: '하이양 수타면 · 해산물 만두', stops: [['09:10', '공항에서 인디고까지 차로 35–50분 예상. 짐을 맡기고 시광탑 운영을 확인해요.', source.indigoMap], ['10:40', ...sunTower.slice(1)], westLunch, ['15:00', '객실 체크인. 복도와 객실에서 담배 냄새가 나면 바로 교체를 요청해요.', source.indigoMap], westDumplings] },
    laterDinner: westDinner,
    returnTime: '04:25',
  }
};

const dateLabels = ['1/12 화', '1/13 수', '1/14 목', '1/15 금'];
const modes = {
  good: '공항에서 펑라이각을 들른 뒤 호텔로 가요.',
  delay: '눈이나 지연이 있으면 호텔로 가고, 목요일 날씨가 풀리면 펑라이각에 가요.',
  skip: '눈·강풍이 계속되면 가까운 실내 일정으로 바꿔요.'
};
const transport = {
  a: {
    arrival: [[270, 380], '공항–펑라이각 약 42km 90–125위안 + 펑라이각–즈푸 호텔 약 70–80km 180–255위안. 관광 중 기사 대기료 별도.'],
    direct: [[105, 150], '공항–아투어 약 45km, 짐을 맡기고 시내는 도보 중심.'],
    town: [[0, 25], '옌타이산·차오양제 도보. 추우면 짧은 택시 1회.'],
    normal: [[0, 35], '소청리·창위·해안광장 도보. 저녁 또는 박물관 이동에 택시 1–2회 여유.'],
    deferred: [[365, 520], '아투어–펑라이각 약 70–80km씩 왕복. 통행료·기사 대기료 별도.'],
    indoor: [[10, 40], '옌타이시박물관과 저녁 식당 이동에 짧은 택시 1–2회.'],
    back: [[135, 190], '호텔–공항 약 45km. 04:20 승차는 심야 20% 가산 구간.']
  },
  b: {
    arrival: [[225, 350], '공항–펑라이각 약 42km 90–125위안 + 펑라이각–진사탄 호텔 135–225위안. 관광 중 기사 대기료 별도.'],
    direct: [[70, 130], '공항–인디고 도로 약 33km. 시광탑이나 근처 식당으로 가는 짧은 차편 여유 포함.'],
    town: [[85, 140], '진사탄–즈푸 구시가지 왕복. 편도 약 30분, 택시 2회 합계예요.'],
    normal: [[10, 50], '진사탄 내 단거리. 날이 좋으면 해변 동선은 걸어요.'],
    deferred: [[280, 465], '진사탄–펑라이각 택시 왕복. 통행료·기사 대기료 별도.'],
    indoor: [[25, 65], '진사탄–이온몰 등 실내 구간 왕복과 근거리 저녁 이동.'],
    back: [[85, 130], '호텔–공항 도로 약 33km. 04:25 승차는 심야 20% 가산 구간.']
  }
};
const mall = 'https://www.aeonmall.com/ch/business/shoplist.html';

const storageKey = 'yantai-trip-2027';
const legacyKey = 'codex:visualization-widget-state-v2:' + JSON.stringify([location.pathname, location.search]);
const styles = {
  see: { label: '구경을 더, 식사는 간결하게', food: [500, 780] },
  balanced: { label: '관광과 맛집을 고르게', food: [560, 1050] },
  taste: { label: '오후는 여유롭게, 저녁은 길게', food: [720, 1200] }
};
const state = { plan: 'a', weather: 'good', style: 'balanced', confirmed: null, checks: {}, guide: {} };
const checklist = [...document.querySelectorAll('[data-check]')];
const planButtons = [...document.querySelectorAll('[data-plan]')];
const menuLinks = [...el('menu').querySelectorAll('a')];
const panels = [...document.querySelectorAll('[data-panel]')];
const range = (values, unit) => values.map(value => number.format(value)).join('–') + unit;
const exchange = 200;

function itinerary({ plan: hotel, weather, style = 'balanced' } = state) {
  const plan = plans[hotel];
  const cost = transport[hotel];
  const central = hotel === 'a';
  const earlyBuffer = central
    ? ['14:40', '호텔에 짐을 맡기고 빈하이광장이나 근처 카페에서 쉬어요. 체크인 16:00.']
    : ['14:40', '호텔에 도착해 짐을 맡기고 15:00 체크인까지 로비에서 쉬어요.'];
  const normal = {
    title: '공항 → 펑라이각 → 호텔',
    meal: '성게 달걀찜 · 해산물 저녁',
    stops: [outbound, arrivals, ['08:50', '09:30까지 공항에서 나올 수 있고 강풍·눈 경보가 없으면 펑라이각으로 출발. 도로 42.3km, 기본 32분에 겨울 여유를 더해 35–50분을 잡아요.', source.airportToPenglai], penglaiMorning, penglaiLunch,
      ['13:20', central ? '펑라이에서 즈푸 아투어로 약 65–90분. 짐 보관과 주차·대기·통행료를 포함해 기사와 총액을 확인해요.' : '펑라이에서 진사탄 인디고로 약 60–85분을 잡아요. 짐 보관과 주차·대기·통행료를 포함해 기사와 총액을 확인해요.'],
      earlyBuffer, plan.address, plan.firstDinner],
    fallback: '09:30 이후 출발하거나 펑라이각이 닫히면 호텔로 직행하고, 목요일 변경 안을 봐요. 펑라이 식당을 못 가면 호텔 쪽에서 이른 점심을 먹어요.',
    taxi: cost.arrival
  };
  const arrival = weather === 'good'
    ? normal
    : { ...plan.delay, taxi: cost.direct, stops: [outbound, arrivals, ...plan.delay.stops],
        fallback: central ? '호텔 도착이 정오를 넘으면 소청리에서 점심부터. 박물관 입장 마감까지 시간이 빠듯하면 체크인 뒤 차오양 기억관으로 가요.' : '시광탑이 닫히거나 공항 출발이 늦으면 짐부터 맡기고 이온몰에서 점심. 시광탑은 운영이 풀릴 때만 다시 넣어요.' };
  const indoor = central
    ? {
        title: '옌타이시박물관과 산둥요리',
        meal: '펑라이 소면 · 산둥식 소라 볶음',
          stops: [breakfastTown, ['10:15', '옌타이시박물관 본관(南大街61号). 60–90분, 안내 기준 겨울 09:00–16:30·16:00 입장 마감. 여권을 지참해요.', source.museum], ['12:15', '훙커우의 등대할머니 해물면(灯塔姥姥胶东海鲜面, 虹口路9号). 11:00–21:00 안내.', source.seafood], ['14:30', '바람이 잠잠하면 홍커우1920, 계속 강하면 실내 카페에서 쉬어요.', source.hongkou], oldRestaurant],
          fallback: '시박물관이 임시 휴관하면 차오양 기억관으로 바꿔요. 해물면이 닫히면 같은 홍커우 권역의 海岛小面을 확인해요.'
      }
    : {
        title: '진사탄 실내 상가와 해산물',
        meal: '두유 아침 · 따뜻한 면 · 굴찜',
          stops: [breakfastWest, ['10:30', '이온몰 진사탄점(永旺梦乐城烟台金沙滩, 长江路120号). 숙소에서 짧게 택시를 타고 도착해 12:00에 실내에서 점심과 차.', mall], ['14:30', '바람이 잠잠하면 숙소 앞을 산책하고, 강하면 실내에서 쉬어요.', source.seaWalk], westDinner],
          fallback: '저녁 식당 영업이 바뀌면 이온몰에서 따뜻한 면과 만두로 해결하고 귀국차 예약을 먼저 확인해요.'
      };
  const deferred = {
    title: '펑라이각 왕복',
    meal: '성게 달걀찜 · 숙소 근처 저녁',
    stops: [['08:10', '전날 준비한 아침을 먹고 기사 픽업 장소와 복귀 시간을 확인해요.'],
      ['08:40', '날씨가 풀리고 입장이 가능한 경우에만 출발. 호텔에서 약 60–90분을 잡아요.', source.penglai], ['10:15', ...penglaiMorning.slice(1)], ['12:30', ...penglaiLunch.slice(1)],
      ['13:40', '같은 기사와 호텔로 돌아와 쉬어요. 저녁 전에 다음 날 새벽 공항차를 확인해요.'], plan.laterDinner],
    fallback: '오전까지 눈·강풍이 이어지거나 입장이 중단되면 펑라이각 왕복을 취소하고 실내 안으로 바꿔요.'
  };
  const town = { ...plan.town, taxi: cost.town,
    fallback: central ? '란바이 개점이 달라지면 바닷가 아침을 미루지 말고 펑라이 소면이나 숙소 주변 개점한 식당으로 바꿔요. 강풍이면 옌타이산 정상 대신 차오양 기억관.' : '아침 가게가 닫히면 하이다오 소면으로. 옌타이산이 강풍이면 차오양 기억관에서 쉬고 저녁 후 호텔로 바로 복귀.' };
  const normalThursday = { ...plan.third, taxi: cost.normal,
    fallback: central ? '홍커우 해안이 추우면 옌타이시박물관으로 바꿔요. 저녁 가게가 닫히면 홍커우1920 해물면(灯塔姥姥)을 확인해요.' : '시광탑이 임시 휴관하거나 바람이 강하면 이온몰로. 렌트나 장거리 차편을 추가할 필요 없이 진사탄에서 마무리해요.' };
  const thursday = {
    good: normalThursday,
    delay: { ...deferred, taxi: cost.deferred },
    skip: { ...indoor, taxi: cost.indoor }
  }[weather];
  const back = {
    title: '호텔 → 옌타이공항 → 인천',
    meal: '전날 챙긴 간단한 아침',
    stops: [[plan.returnTime, '호텔에서 출발. 차량 번호와 픽업 위치를 전날 확인해요.', source.airport], ['05:30', '옌타이공항 도착 목표. 국제선 카운터, 수하물 위탁, 보안·출국심사 순서로 여유를 잡아요.'], ['08:30', 'MU549 출발 → 인천 10:55 도착. 출발과 도착은 각 공항 현지 시각.']],
    fallback: '픽업이 10분 이상 늦어지면 호텔 프런트에 즉시 대체 택시를 요청해요. 전날 호텔 주소 중문과 2인 짐 개수를 기사에게 공유해요.',
    taxi: cost.back
  };
  if (style === 'see') {
    town.stops = town.stops.map(stop => stop === courtyard ? casualDinner : stop);
    town.meal = central ? '란바이 늦은 아침 · 개불덮밥' : '삼치만두 · 개불덮밥';
    if (weather === 'good') {
      thursday.stops = thursday.stops.map(stop => stop === oldRestaurant
        ? ['17:45', '홍커우의 灯塔姥姥(虹口路9号)에서 따뜻한 새우 해물면. 11:00–21:00 안내.', source.seafood]
        : stop === westDinner ? ['17:30', '渔港甄宴 진사탄점(泰山路18号)에서 개불덮밥을 나눠 먹고 굴은 작은 접시로 주문해요.', source.westDinner] : stop);
      thursday.meal = central ? '삼치만두 · 훙커우 해물면' : '하이양 수타면 · 개불덮밥';
    }
  } else if (style === 'taste') {
    town.stops = town.stops.map(stop => stop === hill || stop[0] === '14:15'
      ? ['14:30', '오후 경유지는 빼고 차오양제 가까운 카페에서 쉬어요. 百纳·观澜 저녁 자리를 확인하고 해삼과 제철 해산물 시가를 먼저 물어봐요.', source.seafood] : stop);
    if (weather !== 'delay') {
      thursday.stops = thursday.stops.map(stop => stop[0] === '14:30'
        ? ['14:30', '오후 산책 대신 숙소 또는 카페에서 쉬어요. 저녁 시간을 넉넉히 잡아요.'] : stop);
    }
  }
  return [arrival, town, thursday, back];
}

function create(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function fareText(values) {
  return values[0] === 0 ? '도보 중심 · 최대 ' + values[1] + '위안' : range(values, '위안');
}

function stopItem([time, description, url]) {
  const row = create('li', '', 'stop');
  const note = create('span', description);
  if (url) {
    const link = create('a', '안내', 'text-link');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', description + ' 관련 안내');
    note.append(' ', link);
  }
  row.append(create('span', time, 'stop-time'), note);
  return row;
}

function dayItem(day, index, open, group = 'yantai-day') {
  const item = create('li');
  const details = create('details', '', 'day');
  details.name = group;
  details.open = open;
  const summary = create('summary');
  const date = create('time', '', 'day-date');
  const dayNumber = 12 + index;
  date.dateTime = '2027-01-' + dayNumber;
  date.append(create('span', '1월 ' + dayNumber + '일', 'sr-only'), create('strong', dayNumber), create('span', dateLabels[index].split(' ')[1]));
  date.children[1].setAttribute('aria-hidden', 'true');
  const copy = create('span', '', 'day-copy');
  const shortMeal = day.meal.split(' · ').slice(0, 2).join(' · ');
  copy.append(create('strong', day.title), create('span', shortMeal));
  summary.append(date, copy);
  const body = create('div', '', 'day-details');
  const stops = create('ol', '', 'stops');
  stops.append(...day.stops.map(stopItem));
  const fare = create('p', '', 'fare');
  fare.append(create('strong', '택시 ' + fareText(day.taxi[0])), create('span', day.taxi[1]));
  const fallback = create('p', '', 'fare');
  fallback.append(create('strong', '상황이 바뀌면'), create('span', day.fallback));
  body.append(stops, fare, fallback);
  details.append(summary, body);
  item.append(details);
  return item;
}

function calculateBudget({ plan: hotel, weather, style }, days) {
  const plan = plans[hotel];
  const fares = days.map(day => day.taxi[0]);
  const taxis = [0, 1].map(index => fares.reduce((sum, fare) => sum + fare[index], 0));
  const penglai = weather === 'skip' ? 0 : 200;
  const sight = hotel === 'a' ? [120, 180] : [218, 278];
  const tickets = sight.map(value => value + penglai);
  const food = styles[style].food;
  const total = taxis.map((taxi, index) => airfare + plan.rate + (taxi + food[index] + tickets[index]) * exchange);
  return { taxis, tickets, food, total };
}

function budgetLabel(total) {
  return '약 ' + range([Math.floor(total[0] / 1000) / 10, Math.ceil(total[1] / 1000) / 10], '만원');
}

function renderBudget(plan, days) {
  const { taxis, tickets, food, total } = calculateBudget(state, days);
  const weather = el('weather');
  el('budget-scenario').textContent = plan.hotel + ' · ' + weather.options[weather.selectedIndex].text + ' · ' + styles[state.style].label;
  el('airfare').textContent = won(airfare);
  el('hotel-budget').textContent = won(plan.rate);
  el('taxi-budget').textContent = range(taxis, '위안');
  el('food-budget').textContent = range(food, '위안');
  el('entry-budget').textContent = range(tickets, '위안');
  el('total-budget').textContent = budgetLabel(total);
  el('taxi-breakdown').replaceChildren(...days.map((day, index) => {
    const row = create('div');
    row.append(create('dt', dateLabels[index]), create('dd', fareText(day.taxi[0])), create('dd', day.taxi[1]));
    return row;
  }));
}

function showCheckProgress() {
  const checked = checklist.filter(input => input.checked).length;
  el('check-meter').value = checked;
  el('check-progress').textContent = checked + '/' + checklist.length;
}

function restore() {
  try {
    const current = localStorage.getItem(storageKey);
    const saved = current ? JSON.parse(current) : JSON.parse(localStorage.getItem(legacyKey) ?? 'null')?.privateContent;
    if (!saved) return;
    if (saved.plan === 'a' || saved.plan === 'b') state.plan = saved.plan;
    if (Object.hasOwn(modes, saved.weather)) state.weather = saved.weather;
    if (Object.hasOwn(styles, saved.style)) state.style = saved.style;
    state.confirmed = saved.confirmed === 'a' || saved.confirmed === 'b' ? saved.confirmed : null;
    if (saved.guide && typeof saved.guide === 'object' && !Array.isArray(saved.guide)) state.guide = saved.guide;
    for (const input of checklist) state.checks[input.dataset.check] = saved.checks?.[input.dataset.check] === true;
  } catch {
    // The planner still works in browsers that block storage.
  }
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function renderDecision() {
  const decision = el('decision');
  decision.hidden = !state.confirmed;
  decision.textContent = state.confirmed ? plans[state.confirmed].hotel + ' 선택이 이 브라우저에 저장됐어요.' : '';
}

function render() {
  const plan = plans[state.plan];
  const days = itinerary();
  for (const button of planButtons) button.setAttribute('aria-pressed', String(button.dataset.plan === state.plan));
  el('weather').value = state.weather;
  el('scenario').textContent = modes[state.weather];
  el('trip-style').textContent = styles[state.style].label;
  const list = el('days');
  const opened = [...list.querySelectorAll('details')].map(detail => detail.open);
  list.replaceChildren(...days.map((day, index) => dayItem(day, index, opened[index] === true)));
  el('hotel').textContent = plan.hotel;
  el('room').textContent = plan.room;
  el('fit').textContent = plan.fit;
  el('hotel-rate').textContent = won(plan.rate);
  el('room-check').textContent = plan.check;
  el('booking').href = plan.booking;
  el('room-source').href = plan.evidence[0];
  el('room-source').textContent = plan.evidence[1];
  el('confirm-plan').textContent = plan.label + '안 선택 저장';
  renderDecision();
  renderBudget(plan, days);
  el('check-return').textContent = '호텔 ' + plan.returnTime + ' 출발, 05:30 공항 도착 목표.';
}

function showPanel(moveFocus) {
  const active = panels.find(panel => '#' + panel.id === location.hash) ?? panels[0];
  for (const panel of panels) panel.hidden = panel !== active;
  if (active.id === 'guide') refreshGuide();
  for (const link of menuLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (moveFocus) {
    const title = active.querySelector('h1');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

for (const button of planButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.plan === state.plan) return;
    state.plan = button.dataset.plan;
    render();
    save();
  });
}
el('weather').addEventListener('change', event => {
  state.weather = event.target.value;
  render();
  save();
});
el('confirm-plan').addEventListener('click', () => {
  state.confirmed = state.plan;
  if (save()) renderDecision();
  else {
    el('decision').hidden = false;
    el('decision').textContent = '이 브라우저에서 저장이 차단되어 있어요.';
  }
});
for (const input of checklist) {
  input.addEventListener('change', () => {
    state.checks[input.dataset.check] = input.checked;
    showCheckProgress();
    save();
  });
}
window.addEventListener('hashchange', () => showPanel(true));
restore();
const refreshGuide = mountGuide({
  stage: el('guide-stage'),
  plans,
  draft: state.guide,
  evaluate: selection => {
    const days = itinerary(selection);
    return { ...selection, days, ...calculateBudget(selection, days) };
  },
  budgetLabel,
  dayItem: (day, index) => dayItem(day, index, false, 'guide-day'),
  save,
  apply: ({ plan, weather, style }) => {
    Object.assign(state, { plan, weather, style, confirmed: plan });
    save();
    render();
    location.hash = '#trip';
  },
  isApplied: ({ plan, weather, style }) => state.confirmed === plan && state.plan === plan && state.weather === weather && state.style === style
});
for (const input of checklist) input.checked = state.checks[input.dataset.check] === true;
render();
showCheckProgress();
showPanel(false);
