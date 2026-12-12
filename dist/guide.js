const order = ['stay', 'sight', 'timing', 'cap', 'style'];
const stayOptions = [
  ['new', '신축 건물만', '2024년 개업 · 55㎡'],
  ['walk', '구시가지 도보 우선', '기존 타워 · 2026년 개업 · 30㎡'],
  ['sea', '넓은 객실과 바다 전망 우선', '인디고를 먼저 보고, 예산에 따라 아투어도 비교해요.'],
  ['value', '동선과 비용을 함께 비교', '두 숙소를 놓고 날짜별 이동과 지출을 비교해요.']
];
const sights = [
  ['must', '펑라이각은 꼭 가고 싶어', '도착일이 어려우면 목요일에 시간을 비워 둬요.'],
  ['optional', '동선이 맞으면 들를래', '왕복이나 비용 부담이 크면 옌타이 안에서 바꿔요.'],
  ['omit', '이번엔 옌타이 안에서 보낼래', '펑라이 왕복을 빼고 실내와 현지식 일정으로 가요.']
];
const timing = [
  ['clear', '도착일 이동이 가능하다고 가정', '09:30까지 공항에서 나오고, 눈·강풍이 없는 경우'],
  ['delay', '도착일에는 이동이 어려워', '눈·강풍이나 입국 지연이 있고, 목요일엔 풀리는 경우'],
  ['rough', '목요일까지 날씨가 안 좋아', '강풍·눈이 이어져 펑라이각을 실내 일정으로 바꾸는 경우']
];
const caps = [['100', '100만원 안에서'], ['115', '115만원 안에서'], ['130', '130만원 안에서'], ['open', '비용보다 조건이 먼저']];
const styles = [
  ['see', '구경을 더 하고, 식사는 간결하게', '옌타이산·해안 산책을 살리고 만두·해물면·개불덮밥을 먹어요.'],
  ['balanced', '관광과 맛집을 고르게', '하루를 오전 관람·낮 산책·현지식 저녁으로 나눠요.'],
  ['taste', '오후는 쉬고, 저녁을 길게', '오후 경유지를 덜고 사합원 해산물과 여유 있는 저녁에 써요.']
];
const weatherNames = { good: '도착일 펑라이각', delay: '목요일 펑라이각', skip: '펑라이각 대신 실내 관광' };
const mealNames = { see: '관광과 간단한 현지식', balanced: '관광과 맛집 균형', taste: '여유 있는 오후와 해산물 저녁' };
const conditions = { stay: stayOptions, sight: sights, timing, cap: caps, style: styles };
const images = { a: './images/atour.jpg', b: './images/indigo.jpg' };

function make(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function modePool(answers) {
  if (answers.sight === 'omit' || answers.timing === 'rough') return ['skip'];
  const first = answers.timing === 'delay' ? 'delay' : 'good';
  return answers.sight === 'optional' ? [first, 'skip'] : [first];
}

function capInWon(answers) {
  return answers.cap && answers.cap !== 'open' ? Number(answers.cap) * 10000 : Infinity;
}

function budgetRank(candidate, cap) {
  if (candidate.total[1] <= cap) return 0;
  return candidate.total[0] <= cap ? 1 : 2;
}

function candidates(answers, evaluate, style, max = capInWon(answers)) {
  const hotels = answers.stay === 'new' ? ['b'] : ['a', 'b'];
  const favored = { new: 'b', walk: 'a', sea: 'b' }[answers.stay];
  const pool = hotels.flatMap(plan => modePool(answers).map(weather => evaluate({ plan, weather, style })));
  const roomOrder = plan => favored && plan !== favored ? 1 : 0;
  return pool.sort((first, second) => {
    const firstRank = budgetRank(first, max);
    const secondRank = budgetRank(second, max);
    return firstRank - secondRank
      || (firstRank === 2 ? first.total[0] - second.total[0] : 0)
      || roomOrder(first.plan) - roomOrder(second.plan)
      || Number(first.weather === 'skip') - Number(second.weather === 'skip')
      || first.total[1] - second.total[1];
  });
}

export function mountGuide({ stage, plans, draft, evaluate, budgetLabel, dayItem, save, apply, isApplied }) {
  const answers = {};
  for (const step of order) {
    const value = draft.answers?.[step];
    if (conditions[step].some(([key]) => value === key)) answers[step] = value;
  }
  draft.answers = answers;
  const steps = () => order.filter(step => step !== 'timing' || answers.sight !== 'omit');
  const missing = () => steps().find(step => !answers[step]);
  if (!steps().includes(draft.step) && !(draft.step === 'result' && !missing())) draft.step = missing() ?? 'result';
  if (draft.step === 'result' && missing()) draft.step = missing();
  if (missing() && steps().indexOf(draft.step) > steps().indexOf(missing())) draft.step = missing();

  function move(step) {
    draft.step = step;
    save();
    render();
    const title = stage.querySelector('.guide-title');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function choose(step, key) {
    if (answers[step] && answers[step] !== key) {
      for (const dependent of order.slice(order.indexOf(step) + 1)) delete answers[dependent];
    }
    answers[step] = key;
    delete draft.compare;
    const sequence = steps();
    move(sequence[sequence.indexOf(step) + 1] ?? 'result');
  }

  function button(label, className, callback) {
    const action = make('button', label, className);
    action.type = 'button';
    action.addEventListener('click', callback);
    return action;
  }

  function capHint(key) {
    if (key === 'open') return '고른 숙소와 관광을 먼저 맞추고 예상 지출을 보여줘요.';
    const cap = Number(key) * 10000;
    const best = styles.map(([style]) => candidates(answers, evaluate, style, cap)[0])
      .sort((a, b) => budgetRank(a, cap) - budgetRank(b, cap) || a.total[0] - b.total[0])[0];
    const hotel = best.plan === 'a' ? '아투어' : '인디고';
    const rank = budgetRank(best, cap);
    const status = rank === 2 ? '최저도 상한 초과' : rank === 1 ? '상단 초과 가능' : '예상 범위 포함';
    return status + ' · ' + hotel + ' ' + budgetLabel(best.total);
  }

  function styleHint(key, detail) {
    const option = candidates(answers, evaluate, key)[0];
    const rank = budgetRank(option, capInWon(answers));
    const fit = rank === 2 ? ' · 예산 초과' : rank === 1 ? ' · 일부 예산 초과' : '';
    return detail + ' ' + budgetLabel(option.total) + fit;
  }

  function question(step) {
    const hotelHint = {
      new: '신축 조건으로 인디고만 남았어요. 진사탄에서 펑라이를 왕복할지 정해요.',
      walk: '아투어를 우선해요. 즈푸에 체크인한 뒤 펑라이를 왕복하면 하루를 더 써요.',
      sea: '인디고를 우선해요. 펑라이를 도착일에 들르면 해변에서 보낼 하루가 생겨요.',
      value: '두 숙소를 비교 중이에요. 펑라이를 도착일에 들를지에 따라 왕복비가 달라져요.'
    };
    switch (step) {
      case 'stay':
        return ['숙소에서 우선할 건?', '금연 객실 · 3박 · 조식 제외', '', stayOptions];
      case 'sight':
        return ['펑라이각을 얼마나 보고 싶어요?', '', hotelHint[answers.stay], sights];
      case 'timing':
        return ['어떤 날씨·도착 상황으로 짤까요?', '실제 예보는 출발 전날 확인해요. 지금은 대비할 상황을 고르는 단계예요.',
          answers.sight === 'must' ? '펑라이를 꼭 보려면 도착일이나 목요일 중 하루를 비워 둬요.' : '펑라이가 멀어지면 생략하는 안도 같이 계산해요.', timing];
      case 'cap': {
        const mode = modePool(answers).map(key => weatherNames[key]).join(' / ');
        return ['두 사람 예산 상한은?', '항공권·숙소·옌타이 택시·식비·입장료 기준이에요.', mode,
          caps.map(([key, label]) => [key, label, capHint(key)])];
      }
      case 'style':
        return ['남은 시간을 어디에 쓸까요?', '이 선택에 따라 오후 경유지와 주문 구성이 바뀌어요.',
          answers.cap === 'open' ? '고른 숙소 조건과 날씨를 그대로 반영해요.' : '2인 상한 ' + answers.cap + '만원을 기준으로 다시 계산했어요.',
          styles.map(([key, label, detail]) => [key, label, styleHint(key, detail)])];
    }
  }

  function stepView(step) {
    const sequence = steps();
    const index = sequence.indexOf(step);
    const progress = make('div', '', 'guide-progress');
    const meter = make('progress');
    meter.max = sequence.length;
    meter.value = index + 1;
    meter.setAttribute('aria-label', '여행 조건 선택 진행');
    const segments = make('span', '', 'guide-segments');
    segments.setAttribute('aria-hidden', 'true');
    for (let position = 0; position < sequence.length; position++) {
      segments.append(make('i', '', position <= index ? 'is-filled' : ''));
    }
    meter.className = 'sr-only';
    progress.append(meter, segments, make('span', (index + 1) + ' / ' + sequence.length));
    const [title, note, context, options] = question(step);
    const heading = make('h2', title, 'guide-title');
    const group = make('div', '', step === 'stay' ? 'guide-options guide-hotel-options' : 'guide-options');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', title);
    for (const [key, label, detail] of options) {
      const choice = button('', 'guide-choice', () => choose(step, key));
      if (answers[step] === key) choice.classList.add('is-chosen');
      choice.append(make('strong', label), make('span', detail));
      const roomPhoto = step === 'stay' ? { new: 'b', walk: 'a' }[key] : null;
      if (roomPhoto) {
        const photo = make('img');
        photo.src = images[roomPhoto];
        photo.alt = '';
        photo.width = 680;
        photo.height = 383;
        const facts = make('span', '', 'guide-room-facts');
        const metadata = make('small');
        metadata.append(...detail.split(' · ').map(part => make('span', part)));
        facts.append(make('strong', label), make('span', roomPhoto === 'b' ? '호텔 인디고' : '아투어'), metadata);
        choice.replaceChildren(photo, facts);
        choice.classList.add('guide-room-choice');
      }
      group.append(choice);
    }
    stage.append(progress, heading);
    if (note) stage.append(make('p', note, 'guide-note'));
    if (context) stage.append(make('p', context, 'guide-context'));
    if (step === 'sight') {
      const view = make('figure', '', 'guide-landmark');
      const photo = make('img');
      photo.src = './images/penglai.webp';
      photo.alt = '절벽 위 펑라이각에서 바라본 옌타이 바다';
      photo.width = 1280;
      photo.height = 854;
      const caption = make('figcaption');
      const attribution = make('a', '펑라이각 사진');
      attribution.href = 'https://www.ourchinastory.com/cn/11998/';
      attribution.target = '_blank';
      attribution.rel = 'noopener noreferrer';
      caption.append(attribution);
      view.append(photo, caption);
      stage.append(view);
    }
    stage.append(group);
    if (index > 0) stage.append(button('이전 선택', 'guide-link', () => move(sequence[index - 1])));
  }

  function reasonsFor(candidate) {
    const reasons = [
      candidate.plan === 'a' ? '아투어에서 옌타이산·소청리를 도보로 이어 두 번의 장거리 이동을 줄여요.' : '신축 인디고의 55㎡ 금연 객실을 쓰고, 구시가지는 택시 왕복 하루로 묶어요.'
    ];
    if (answers.stay === 'sea' && candidate.plan === 'a') reasons[0] = '예산 범위를 맞추기 쉬운 아투어가 앞섰어요. 인디고 객실 요금은 숙소 탭에서도 확인할 수 있어요.';
    if (answers.stay === 'walk' && candidate.plan === 'b') reasons[0] = '이번 안은 인디고예요. 옌타이산과 소청리는 시내로 왕복하는 하루에 모았어요.';
    if (candidate.weather === 'good') reasons.push('공항에서 펑라이각을 들러 별도 왕복을 줄이고 목요일을 숙소 주변에 써요.');
    if (candidate.weather === 'delay') reasons.push('도착일은 숙소 쪽으로 바로 이동해요. 목요일에 날씨가 풀리면 펑라이각을 왕복해요.');
    if (candidate.weather === 'skip') reasons.push(answers.timing === 'rough'
      ? '강풍·눈이 계속되는 경우라 펑라이각 방문을 빼고 실내 일정으로 바꿨어요.'
      : '펑라이각 왕복을 빼서 이동을 줄이고 목요일을 숙소 권역에서 보내요.');
    return reasons;
  }

  function showResult() {
    const ranked = candidates(answers, evaluate, answers.style);
    const id = item => item.plan + '-' + item.weather;
    const selected = ranked.find(item => id(item) === draft.compare) ?? ranked[0];
    const alt = ranked.find(item => item.plan !== selected.plan) ?? ranked.find(item => id(item) !== id(selected));
    const rank = budgetRank(selected, capInWon(answers));
    const hotel = plans[selected.plan];
    const result = make('div', '', 'guide-result');
    const facts = make('div');
    facts.append(make('strong', hotel.hotel), make('span', weatherNames[selected.weather]), make('span', budgetLabel(selected.total) + ' · 2인'),
      make('span', '택시 ' + selected.taxis.join('–') + '위안'));
    const image = make('img');
    image.src = images[selected.plan];
    image.alt = hotel.hotel + ' 오션뷰 객실';
    image.width = 680;
    image.height = 383;
    result.append(facts, image);
    const heading = make('h2', rank === 2 ? '조건에 가장 가까운 안' : '선택을 반영한 연태 일정', 'guide-title');
    stage.append(heading, result);
    if (rank !== 0) {
      const note = rank === 2 ? '예상 최저 비용도 상한 ' + answers.cap + '만원을 넘어요. 예산이나 숙소 조건을 다시 고르면 맞는 조합을 찾을 수 있어요.' :
        '예상 범위 일부가 상한 ' + answers.cap + '만원을 넘어요. 예약가와 식비를 확인하고 선택하세요.';
      stage.append(make('p', note, 'guide-warning'));
    }
    const reasons = make('ul', '', 'guide-reasons');
    for (const reason of reasonsFor(selected)) reasons.append(make('li', reason));
    stage.append(reasons, make('p', mealNames[selected.style], 'guide-context'));
    if (rank === 2) {
      stage.append(button('예산 기준 다시 고르기', 'primary', () => move('cap')));
    } else {
      const label = isApplied(selected) ? '저장한 일정 열기' : rank === 1 ? '예상 비용 확인하고 이 안 저장' : '이 안으로 일정 저장';
      stage.append(button(label, 'primary', () => apply(selected)));
    }
    stage.append(button('선택 다시 보기', 'guide-link', () => move('stay')));
    if (alt) {
      const comparison = button('', 'guide-choice', () => {
        draft.compare = id(alt);
        move('result');
      });
      comparison.append(make('strong', '다른 안 · ' + plans[alt.plan].hotel), make('span', weatherNames[alt.weather] + ' · ' + budgetLabel(alt.total)));
      stage.append(comparison);
    }
    const list = make('ol', '', 'days');
    list.setAttribute('aria-label', '추천안 4일 상세 일정');
    list.append(...selected.days.map(dayItem));
    stage.append(make('h3', '4일 동선과 식당', 'guide-result-label'), list);
  }

  function render() {
    stage.replaceChildren();
    if (draft.step === 'result') showResult();
    else stepView(draft.step);
  }

  render();
  return render;
}
