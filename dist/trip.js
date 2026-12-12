const el = id => document.getElementById(id);

const number = new Intl.NumberFormat('ko-KR');
const won = amount => number.format(amount) + '원';
const airfare = 382229;
const booking = id => 'https://kr.trip.com/hotels/yantai-hotel-detail-' + id + '/?checkin=2027-01-12&checkout=2027-01-15&adult=2&children=0&crn=1&curr=KRW';

const source = {
  airport: 'https://www.ytairport.com.cn/index/Page/index.html?cate=9',
  airportToPenglai: 'https://www.rome2rio.com/s/Yantai-Penglai-Airport-YNT/Penglai-Pavilion',
  penglai: 'https://whlyj.yantai.gov.cn/col/col42217/art/2026/art_bddd086c1d114ed9850fef150ce6096f.html',
  penglaiLunch: 'https://gs.ctrip.com/html5/you/foods/fooddetail/2134658/12469079.html',
  localFood: 'https://www.yantai.gov.cn/col/col43277/art/2026/art_58cb219fc12649f6a9db696fc8b88e9b.html',
  hillBreakfast: 'https://tw.trip.com/moments/detail/yantai-170-145129952/',
  townFood: 'https://whlyj.yantai.gov.cn/col/col42217/art/2026/art_e082b836b2c3426087040546d97d7b1b.html',
  changyu: 'https://whlyj.yantai.gov.cn/col/col42216/art/2026/art_0434dd584dc54536900c59c19ffce9fe.html',
  oldTown: 'https://www.zhifu.gov.cn/col/col51882/index.html',
  hill: 'https://www.amap.com/place/B021704P2I',
  lighthouse: 'https://feng.ifeng.com/c/8xkXNET5A4v',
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

const breakfastTown = ['09:00', '蓬莱小面 시난허점(西南河路71-5号)에서 생선 육수 국수.', source.localFood];
const breakfastHill = ['09:00', '란바이 자율식당 옌타이산점(蓝白自选餐厅 烟台山店)에서 현지식 아침.', source.hillBreakfast];
const breakfastWest = ['09:00', '永和豆浆 우의광장점(泰山路52号). 전날 영업시간 확인 후 방문.', source.westBreakfast];
const wine = ['10:00', '창위 와인문화박물관(大马路56号)에서 옛 지하 저장고 관람.', source.changyu];
const gangan = ['12:30', '소청리 赶海儿(所城里大街60号)에서 삼치만두와 겨자 새우볼.', source.gangan];
const courtyard = ['18:00', '百纳·观澜 사합원점(朝阳街4–8号)에서 파 향을 입힌 해삼과 제철 해산물.', source.townFood];
const wangjiao = ['17:40', '旺角小渔村 얼마루점(二马路66号)에서 개불·부추 덮밥과 굴튀김.', source.wangjiao];
const westDumplings = ['18:00', '小船渔家 화산로 2호점에서 해산물 만두와 따뜻한 요리.', source.westDumplings];
const westDinner = ['17:30', '渔港甄宴 진사탄점(泰山路18号)에서 개불덮밥과 굴찜.', source.westDinner];
const penglaiMorning = ['10:00', '펑라이각 진양문(振扬门) 입장. 단애산 옛 누각과 해안 전망을 먼저 봅니다.', source.penglai];
const penglaiLunch = ['12:15', '抹直口特色菜馆 펑라이각점에서 성게 달걀찜과 해산물 두부 요리.', source.penglaiLunch];
const hill = ['14:30', '차오양제를 따라 옌타이산으로. 등대 내부는 운영 공지를 확인합니다.', source.lighthouse];
const sunTower = ['10:30', '시광탑 전시장·전망대 관람. 겨울 운영 시간은 방문 전 확인.', source.sunTower];
const westLunch = ['12:30', '锦绣江南 개발구점(海滨路34号)에서 하이양 수타면과 미니 만두.', source.westLunch];
const beach = ['14:30', '후사광장과 고독한 고래 중 바람이 잦은 구간을 골라 산책.', source.seaWalk];
const oldRestaurant = ['17:45', '蓬莱春(毓璜顶西路13号)에서 산둥식 소라 볶음과 생선살 요리.', source.oldRestaurant];
const outbound = ['06:50', 'MU 5050 인천 출발 → 옌타이 07:30 도착. 인천공항은 03:50 도착을 목표로 합니다.'];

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
    town: { title: '옌타이산과 차오양제', meal: '란바이 현지식 아침 · 사합원 해삼 요리', stops: [breakfastHill, ['10:15', '옌타이산의 옛 영사관과 항구 전망. 등대 내부는 운영 공지를 확인합니다.', source.hill], ['12:15', '福来齐 차오양제점(朝阳街98-2号)에서 푸산식 닭요리와 생선알 만두.', source.townFood], ['14:15', '차오양 기억관과 옛 건물, 해안광장. 숙소에서 잠깐 쉬어도 저녁 동선은 짧습니다.', source.oldTown], courtyard] },
    third: { title: '소청리와 옛 와인 저장고', meal: '펑라이 소면 · 삼치만두 · 산둥식 소라 볶음', stops: [breakfastTown, wine, gangan, ['14:30', '빈하이광장과 홍커우1920 거리. 강풍이면 옌타이시박물관으로 이동.', source.hongkou], oldRestaurant] },
    delay: { title: '창위 박물관과 소청리', meal: '삼치만두 · 개불덮밥', stops: [['오전', '공항에서 아투어로 바로 가 짐을 맡깁니다.', source.atourInfo], ['10:30', '창위 와인문화박물관의 실내 전시와 지하 저장고.', source.changyu], gangan, ['16:00', '객실 체크인 후 휴식.', source.atourInfo], wangjiao] },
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
    town: { title: '즈푸 구시가지 하루', meal: '삼치만두 · 사합원 해삼 요리', stops: [['08:20', '호텔에서 택시로 출발합니다. 구시가지까지 편도 30분 안팎으로 봅니다.'], breakfastTown, wine, gangan, hill, courtyard, ['저녁 후', '택시로 진사탄 숙소에 돌아옵니다.', source.indigoMap]] },
    third: { title: '진사탄과 시광탑', meal: '하이양 수타면 · 굴찜', stops: [breakfastWest, sunTower, westLunch, beach, westDinner] },
    delay: { title: '진사탄 실내 관람부터', meal: '하이양 수타면 · 해산물 만두', stops: [['오전', '공항에서 인디고로 바로 가 짐을 맡깁니다.', source.indigoMap], sunTower, westLunch, ['15:00', '객실 체크인 후 휴식.', source.indigoMap], westDumplings] },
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
const state = { plan: 'a', weather: 'good', confirmed: null, checks: {} };
const checklist = [...document.querySelectorAll('[data-check]')];
const planButtons = [...document.querySelectorAll('[data-plan]')];
const menuLinks = [...el('menu').querySelectorAll('a')];
const panels = [...document.querySelectorAll('[data-panel]')];
const range = (values, unit) => values.map(value => number.format(value)).join('–') + unit;
const food = [560, 1050];
const exchange = 200;

function itinerary() {
  const plan = plans[state.plan];
  const cost = transport[state.plan];
  const normal = {
    title: '공항 → 펑라이각 → 호텔',
    meal: '성게 달걀찜 · 해산물 저녁',
    stops: [outbound, ['입국 후', '공항에서 펑라이각으로 출발. 차로 약 32분. 기사와 짐 보관·대기·통행료까지 총액을 먼저 확인해요.', source.airportToPenglai], penglaiMorning, penglaiLunch, plan.address, plan.firstDinner],
    taxi: cost.arrival
  };
  const arrival = state.weather === 'good'
    ? normal
    : { ...plan.delay, taxi: cost.direct, stops: [outbound, ...plan.delay.stops] };
  const indoor = state.plan === 'a'
    ? {
        title: '옌타이시박물관과 산둥요리',
        meal: '펑라이 소면 · 산둥식 소라 볶음',
        stops: [breakfastTown, ['10:30', '옌타이시박물관 본관(南大街61号) 실내 관람. 겨울 안내 기준 16:00 입장 마감.', source.museum], ['14:30', '바람이 잠잠하면 홍커우1920, 계속 강하면 시내 카페에서 쉬어요.', source.hongkou], oldRestaurant]
      }
    : {
        title: '진사탄 실내 상가와 해산물',
        meal: '두유 아침 · 따뜻한 면 · 굴찜',
        stops: [breakfastWest, ['10:30', '이온몰 진사탄점(永旺梦乐城烟台金沙滩, 长江路120号)에서 따뜻한 점심과 차.', mall], ['14:30', '바람이 잠잠하면 숙소 앞을 산책하고, 강하면 실내에서 쉬어요.', source.seaWalk], westDinner]
      };
  const deferred = {
    title: '펑라이각 왕복',
    meal: '성게 달걀찜 · 숙소 근처 저녁',
    stops: [['08:50', '날씨가 풀리고 운영을 확인한 뒤 호텔에서 펑라이각으로 출발해요.', source.penglai], ['10:15', ...penglaiMorning.slice(1)], penglaiLunch, plan.laterDinner]
  };
  const thursday = {
    good: { ...plan.third, taxi: cost.normal },
    delay: { ...deferred, taxi: cost.deferred },
    skip: { ...indoor, taxi: cost.indoor }
  }[state.weather];
  const back = {
    title: '호텔 → 옌타이공항 → 인천',
    meal: '전날 챙긴 간단한 아침',
    stops: [[plan.returnTime, '호텔에서 출발. 05:30 공항 도착 목표로 픽업을 전날 확인해요.', source.airport], ['08:30', 'MU549 출발 → 인천 10:55 도착. 출발과 도착은 각 공항 현지 시각.']],
    taxi: cost.back
  };
  return [arrival, { ...plan.town, taxi: cost.town }, thursday, back];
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

function dayItem(day, index, open) {
  const item = create('li');
  const details = create('details', '', 'day');
  details.name = 'yantai-day';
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
  body.append(stops, fare);
  details.append(summary, body);
  item.append(details);
  return item;
}

function renderBudget(plan, days) {
  const fares = days.map(day => day.taxi[0]);
  const taxis = [0, 1].map(index => fares.reduce((sum, fare) => sum + fare[index], 0));
  const penglai = state.weather === 'skip' ? 0 : 200;
  const sight = state.plan === 'a' ? [120, 180] : [218, 278];
  const tickets = sight.map(value => value + penglai);
  const total = taxis.map((taxi, index) => airfare + plan.rate + (taxi + food[index] + tickets[index]) * exchange);
  const weather = el('weather');
  el('budget-scenario').textContent = plan.hotel + ' · ' + weather.options[weather.selectedIndex].text;
  el('airfare').textContent = won(airfare);
  el('hotel-budget').textContent = won(plan.rate);
  el('taxi-budget').textContent = range(taxis, '위안');
  el('food-budget').textContent = range(food, '위안');
  el('entry-budget').textContent = range(tickets, '위안');
  el('total-budget').textContent = '약 ' + range(total.map(value => Math.round(value / 10000)), '만원');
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
    state.confirmed = saved.confirmed === 'a' || saved.confirmed === 'b' ? saved.confirmed : null;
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
for (const input of checklist) input.checked = state.checks[input.dataset.check] === true;
render();
showCheckProgress();
showPanel(false);
