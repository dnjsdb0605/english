// 낱말 묶음이에요. 낱말은 english-plan/words.txt에서 고르고, 묶음끼리 겹치지 않게 20개씩 넣어요.
// 새 낱말에는 pictures.ts에 그림도 함께 넣어요.
import type { Question } from './question.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export interface Word {
  en: string;
  ko: string;
  /** 보기는 같은 무리에서 골라요. 색깔 문제에는 색깔만 나와요. */
  group: string;
}

const make = (group: string, rows: [string, string][]): Word[] => rows.map(([en, ko]) => ({ en, ko, group }));

export const PACKS: Record<string, Word[]> = {
  '34-word-color': [
    ...make('color', [
      ['red', '빨간색'], ['blue', '파란색'], ['yellow', '노란색'], ['green', '초록색'], ['orange', '주황색'],
      ['pink', '분홍색'], ['brown', '갈색'], ['black', '검은색'], ['white', '흰색'], ['gray', '회색'],
    ]),
    ...make('look', [
      ['big', '큰'], ['small', '작은'], ['long', '긴'], ['short', '짧은'], ['light', '밝은'],
      ['dark', '어두운'], ['circle', '동그라미'], ['star', '별'], ['line', '선'], ['color', '색깔'],
    ]),
  ],
  '34-word-animal': make('animal', [
    ['dog', '개'], ['cat', '고양이'], ['rabbit', '토끼'], ['mouse', '쥐'], ['pig', '돼지'],
    ['cow', '소'], ['horse', '말'], ['chicken', '닭'], ['duck', '오리'], ['bird', '새'],
    ['fish', '물고기'], ['bee', '벌'], ['bat', '박쥐'], ['fox', '여우'], ['bear', '곰'],
    ['lion', '사자'], ['tiger', '호랑이'], ['monkey', '원숭이'], ['elephant', '코끼리'], ['tail', '꼬리'],
  ]),
  '34-word-food': make('food', [
    ['apple', '사과'], ['banana', '바나나'], ['grape', '포도'], ['watermelon', '수박'], ['tomato', '토마토'],
    ['potato', '감자'], ['carrot', '당근'], ['bread', '빵'], ['egg', '달걀'], ['cheese', '치즈'],
    ['milk', '우유'], ['water', '물'], ['juice', '주스'], ['soup', '수프'], ['salad', '샐러드'],
    ['pizza', '피자'], ['hamburger', '햄버거'], ['sandwich', '샌드위치'], ['cookie', '쿠키'], ['candy', '사탕'],
  ]),
  '34-word-class': make('class', [
    ['book', '책'], ['pencil', '연필'], ['pen', '펜'], ['crayon', '크레용'], ['brush', '붓'],
    ['scissors', '가위'], ['paper', '종이'], ['notebook', '공책'], ['bag', '가방'], ['box', '상자'],
    ['desk', '책상'], ['chair', '의자'], ['board', '칠판'], ['clock', '시계'], ['map', '지도'],
    ['picture', '그림'], ['ball', '공'], ['door', '문'], ['window', '창문'], ['school', '학교'],
  ]),
  '34-word-wear': [
    ...make('clothes', [
      ['hat', '모자'], ['cap', '야구 모자'], ['shirt', '셔츠'], ['pants', '바지'], ['skirt', '치마'],
      ['dress', '원피스'], ['coat', '외투'], ['jacket', '재킷'], ['shoe', '신발'], ['sock', '양말'],
    ]),
    ...make('thing', [
      ['belt', '허리띠'], ['button', '단추'], ['ribbon', '리본'], ['ring', '반지'], ['watch', '손목시계'],
      ['umbrella', '우산'], ['phone', '전화기'], ['camera', '카메라'], ['doll', '인형'], ['cup', '컵'],
    ]),
  ],
  '34-word-weather': [
    ...make('weather', [
      ['sun', '해'], ['rain', '비'], ['snow', '눈'], ['wind', '바람'], ['cloud', '구름'], ['hot', '더운'], ['cold', '추운'],
    ]),
    ...make('season', [['spring', '봄'], ['summer', '여름'], ['fall', '가을'], ['winter', '겨울']]),
    ...make('nature', [
      ['sky', '하늘'], ['moon', '달'], ['tree', '나무'], ['flower', '꽃'], ['mountain', '산'],
      ['river', '강'], ['sea', '바다'], ['rock', '바위'], ['ice', '얼음'],
    ]),
  ],
  '34-word-play': [
    ...make('sport', [['soccer', '축구'], ['baseball', '야구'], ['basketball', '농구'], ['tennis', '테니스'], ['badminton', '배드민턴']]),
    ...make('move', [
      ['swim', '수영하다'], ['run', '달리다'], ['jump', '뛰다'], ['dance', '춤추다'], ['sing', '노래하다'],
      ['skate', '스케이트를 타다'], ['ski', '스키를 타다'], ['kick', '차다'], ['catch', '잡다'], ['climb', '오르다'],
    ]),
    ...make('fun', [['piano', '피아노'], ['guitar', '기타'], ['violin', '바이올린'], ['drum', '북'], ['game', '게임']]),
  ],
  '34-word-house': [
    ...make('place', [['house', '집'], ['apartment', '아파트'], ['room', '방'], ['kitchen', '부엌'], ['garden', '정원'], ['wall', '벽'], ['floor', '바닥']]),
    ...make('room', [
      ['bed', '침대'], ['table', '탁자'], ['curtain', '커튼'], ['television', '텔레비전'], ['radio', '라디오'], ['fan', '선풍기'], ['key', '열쇠'],
    ]),
    ...make('kitchen', [['spoon', '숟가락'], ['fork', '포크'], ['knife', '칼'], ['bottle', '병'], ['glass', '유리잔'], ['basket', '바구니']]),
  ],
  '34-word-feel': [
    ...make('feel', [
      ['happy', '행복한'], ['sad', '슬픈'], ['afraid', '무서워하는'], ['sick', '아픈'], ['tired', '피곤한'],
      ['busy', '바쁜'], ['love', '사랑하다'], ['cry', '울다'], ['smile', '웃다'],
    ]),
    ...make('state', [
      ['good', '좋은'], ['bad', '나쁜'], ['fast', '빠른'], ['slow', '느린'], ['new', '새로운'], ['old', '오래된'],
      ['strong', '힘센'], ['heavy', '무거운'], ['clean', '깨끗한'], ['wet', '젖은'], ['quiet', '조용한'],
    ]),
  ],
  '34-word-move': [
    ...make('ride', [
      ['car', '자동차'], ['bus', '버스'], ['bike', '자전거'], ['train', '기차'], ['subway', '지하철'],
      ['taxi', '택시'], ['truck', '트럭'], ['ship', '배'], ['boat', '보트'], ['airplane', '비행기'],
    ]),
    ...make('go', [
      ['go', '가다'], ['stop', '멈추다'], ['walk', '걷다'], ['drive', '운전하다'], ['fly', '날다'],
      ['turn', '돌다'], ['push', '밀다'], ['cross', '건너다'], ['road', '길'], ['bridge', '다리(건너는 곳)'],
    ]),
  ],
  '56-word-day': [
    ...make('when', [['morning', '아침'], ['afternoon', '오후'], ['evening', '저녁'], ['night', '밤'], ['early', '이른, 일찍'], ['late', '늦은, 늦게']]),
    ...make('thing', [['breakfast', '아침 식사'], ['lunch', '점심'], ['dinner', '저녁 식사'], ['homework', '숙제']]),
    ...make('act', [
      ['wake', '잠에서 깨다'], ['wash', '씻다'], ['eat', '먹다'], ['drink', '마시다'], ['study', '공부하다'],
      ['read', '읽다'], ['write', '쓰다'], ['play', '놀다'], ['work', '일하다'], ['sleep', '자다'],
    ]),
  ],
  '56-word-school': [
    ...make('subject', [['science', '과학'], ['math', '수학'], ['music', '음악'], ['art', '미술'], ['history', '역사']]),
    ...make('thing', [
      ['library', '도서관'], ['club', '동아리'], ['bell', '종'], ['textbook', '교과서'],
      ['test', '시험'], ['computer', '컴퓨터'], ['letter', '편지'], ['number', '숫자'],
    ]),
    ...make('act', [
      ['teach', '가르치다'], ['ask', '묻다'], ['answer', '대답하다'], ['draw', '그리다'], ['listen', '듣다'], ['speak', '말하다'], ['think', '생각하다'],
    ]),
  ],
  '56-word-town': [
    ...make('place', [
      ['bank', '은행'], ['hospital', '병원'], ['restaurant', '식당'], ['church', '교회'], ['office', '사무실'], ['market', '시장'],
      ['park', '공원'], ['zoo', '동물원'], ['farm', '농장'], ['street', '거리'], ['corner', '모퉁이'], ['city', '도시'],
    ]),
    ...make('way', [
      ['left', '왼쪽'], ['right', '오른쪽'], ['up', '위로'], ['down', '아래로'], ['near', '가까이'], ['front', '앞'], ['behind', '뒤에'], ['between', '사이에'],
    ]),
  ],
  '56-word-hobby': [
    ...make('thing', [
      ['hobby', '취미'], ['movie', '영화'], ['song', '노래'], ['ticket', '표'], ['toy', '장난감'], ['story', '이야기'],
      ['comic', '만화'], ['team', '팀'], ['show', '공연'], ['race', '달리기 시합'], ['weekend', '주말'], ['tent', '텐트'],
    ]),
    ...make('act', [
      ['hike', '산길을 걷다'], ['camp', '야영하다'], ['paint', '물감으로 그리다'], ['collect', '모으다'],
      ['build', '쌓아 만들다'], ['win', '이기다'], ['join', '함께하다'], ['hit', '치다'],
    ]),
  ],
  '56-word-shop': [
    ...make('thing', [
      ['shop', '가게'], ['money', '돈'], ['sale', '할인 판매'], ['size', '크기'], ['cost', '값'],
      ['cheap', '값이 싼'], ['customer', '손님'], ['card', '카드'], ['present', '선물'], ['bill', '계산서'],
    ]),
    ...make('act', [
      ['buy', '사다'], ['sell', '팔다'], ['pay', '돈을 내다'], ['choose', '고르다'], ['carry', '나르다'],
      ['wear', '입다'], ['open', '열다'], ['close', '닫다'], ['need', '필요하다'], ['change', '바꾸다'],
    ]),
  ],
  '56-word-travel': [
    ...make('thing', [
      ['trip', '여행'], ['beach', '바닷가'], ['holiday', '휴일'], ['country', '나라'],
      ['world', '세계'], ['lake', '호수'], ['sand', '모래'], ['album', '사진첩'],
    ]),
    ...make('way', [['north', '북쪽'], ['south', '남쪽'], ['east', '동쪽'], ['west', '서쪽']]),
    ...make('act', [
      ['travel', '여행하다'], ['visit', '방문하다'], ['plan', '계획하다'], ['arrive', '도착하다'],
      ['stay', '머무르다'], ['wait', '기다리다'], ['find', '찾다'], ['help', '돕다'],
    ]),
  ],
  '56-word-health': [
    ...make('thing', [
      ['food', '음식'], ['fruit', '과일'], ['vegetable', '채소'], ['meat', '고기'], ['salt', '소금'],
      ['sugar', '설탕'], ['oil', '기름'], ['weight', '몸무게'], ['bath', '목욕'],
    ]),
    ...make('look', [['fresh', '신선한'], ['safe', '안전한'], ['warm', '따뜻한'], ['dry', '마른'], ['full', '배부른']]),
    ...make('act', [['exercise', '운동하다'], ['touch', '만지다'], ['smell', '냄새 맡다'], ['taste', '맛보다'], ['cut', '자르다'], ['break', '깨다']]),
  ],
  '56-word-job': [
    ...make('people', [
      ['singer', '가수'], ['dancer', '무용수'], ['driver', '운전사'], ['writer', '작가'], ['painter', '화가'], ['farmer', '농부'], ['baker', '제빵사'],
      ['player', '선수'], ['model', '모델'], ['staff', '직원'], ['scientist', '과학자'], ['firefighter', '소방관'], ['hero', '영웅'],
    ]),
    ...make('thing', [['job', '직업'], ['company', '회사'], ['dream', '꿈'], ['future', '미래'], ['medal', '메달'], ['space', '우주'], ['helmet', '안전모']]),
  ],
  '56-word-look': [
    ...make('look', [
      ['tall', '키가 큰'], ['young', '어린, 젊은'], ['pretty', '예쁜'], ['rich', '부유한'], ['kind', '친절한'], ['brave', '용감한'], ['clever', '똑똑한'],
      ['shy', '수줍은'], ['lazy', '게으른'], ['honest', '정직한'], ['funny', '재미있는'], ['cool', '멋진'], ['mad', '몹시 화난'], ['sorry', '미안한'],
    ]),
    ...make('people', [['man', '남자'], ['woman', '여자'], ['gentleman', '신사'], ['lady', '숙녀'], ['child', '어린이'], ['people', '사람들']]),
  ],
  '56-word-season': [
    ...make('when', [['season', '계절'], ['year', '해, 1년'], ['month', '달, 월'], ['week', '주, 일주일'], ['date', '날짜'], ['yesterday', '어제'], ['today', '오늘'], ['tomorrow', '내일']]),
    ...make('thing', [['festival', '축제'], ['party', '잔치'], ['wedding', '결혼식'], ['marathon', '마라톤'], ['chocolate', '초콜릿']]),
    ...make('act', [['invite', '초대하다'], ['welcome', '맞이하다'], ['marry', '결혼하다'], ['begin', '시작하다'], ['finish', '끝내다'], ['give', '주다'], ['hang', '걸다']]),
  ],
  '56-word-earth': [
    ...make('nature', [['earth', '지구'], ['land', '땅'], ['air', '공기'], ['fire', '불'], ['grass', '풀'], ['forest', '숲'], ['field', '들판'], ['stone', '돌']]),
    ...make('thing', [['energy', '에너지'], ['plastic', '플라스틱'], ['gas', '가스'], ['heat', '열'], ['wood', '나무, 목재']]),
    ...make('act', [['save', '아끼다, 구하다'], ['pick', '줍다, 고르다'], ['drop', '떨어뜨리다'], ['grow', '자라다'], ['burn', '타다, 태우다'], ['keep', '지키다'], ['cover', '덮다']]),
  ],
  '56-word-digital': [
    ...make('thing', [
      ['internet', '인터넷'], ['website', '웹사이트'], ['program', '프로그램'], ['video', '동영상'], ['robot', '로봇'], ['news', '뉴스'], ['newspaper', '신문'],
      ['telephone', '전화기'], ['mail', '우편, 메일'], ['file', '파일'], ['image', '이미지'], ['laser', '레이저'],
    ]),
    ...make('act', [['call', '전화하다'], ['send', '보내다'], ['type', '타자를 치다'], ['print', '인쇄하다'], ['design', '디자인하다'], ['fix', '고치다'], ['check', '확인하다'], ['control', '조종하다']]),
  ],
  // 형(오빠)과 남자아이처럼 헷갈리는 낱말이 한 문제에 나오지 않게 무리를 나눠요.
  '34-word-family': [
    ...make('family', [
      ['family', '가족'], ['father', '아버지'], ['mother', '어머니'], ['parent', '부모'],
      ['brother', '형, 오빠, 남동생'], ['sister', '누나, 언니, 여동생'], ['baby', '아기'], ['grandfather', '할아버지'],
    ]),
    ...make('people', [
      ['friend', '친구'], ['girl', '여자아이'], ['boy', '남자아이'], ['teacher', '선생님'], ['doctor', '의사'], ['nurse', '간호사'],
      ['cook', '요리사'], ['police', '경찰'], ['pilot', '조종사'], ['king', '왕'], ['queen', '여왕'], ['prince', '왕자'],
    ]),
  ],
  // 입과 입술, 머리와 얼굴도 무리를 나눠요.
  '34-word-body': [
    ...make('head', [
      ['head', '머리'], ['hair', '머리카락'], ['eye', '눈'], ['ear', '귀'], ['nose', '코'], ['mouth', '입'], ['tooth', '이'], ['neck', '목'],
    ]),
    ...make('body', [
      ['body', '몸'], ['face', '얼굴'], ['lip', '입술'], ['arm', '팔'], ['hand', '손'], ['finger', '손가락'],
      ['leg', '다리'], ['foot', '발'], ['back', '등'], ['heart', '심장'], ['bone', '뼈'], ['blood', '피'],
    ]),
  ],
};

/** 그림만 보면 헷갈리는 낱말이에요. 한 문제의 보기나 짝 맞추기 한 판에 함께 넣지 않아요. */
export const CLASH = [
  ['mouth', 'lip'], ['head', 'face'], ['boy', 'brother'], ['girl', 'sister'], ['parent', 'family'], ['circle', 'ball'],
  ['hat', 'cap'], ['coat', 'jacket'], ['clock', 'watch'], ['sky', 'cloud'], ['snow', 'winter'], ['snow', 'cold'],
  ['tree', 'spring'], ['tree', 'summer'], ['tree', 'fall'], ['tree', 'winter'],
  ['ball', 'soccer'], ['happy', 'smile'], ['sad', 'cry'], ['strong', 'heavy'], ['room', 'floor'], ['room', 'bed'], ['room', 'wall'], ['house', 'apartment'],
  ['ship', 'boat'], ['train', 'subway'], ['walk', 'cross'], ['road', 'cross'], ['car', 'taxi'], ['car', 'drive'], ['bottle', 'water'], ['glass', 'water'], ['garden', 'flower'],
  ['hot', 'sick'], ['girl', 'friend'], ['window', 'curtain'], ['tennis', 'badminton'], ['bridge', 'river'],
  ['morning', 'early'], ['evening', 'night'], ['study', 'read'], ['study', 'write'], ['ask', 'answer'], ['ask', 'speak'], ['answer', 'speak'], ['ask', 'think'], ['math', 'number'], ['art', 'draw'],
  ['food', 'fruit'], ['food', 'vegetable'], ['food', 'meat'],
  ['dream', 'future'], ['job', 'company'], ['man', 'gentleman'], ['woman', 'lady'], ['honest', 'sorry'],
  ['wedding', 'marry'], ['party', 'invite'], ['month', 'date'], ['earth', 'land'], ['land', 'field'], ['grass', 'field'], ['heat', 'energy'], ['fire', 'burn'], ['earth', 'keep'],
  ['internet', 'website'], ['website', 'program'], ['website', 'image'], ['news', 'newspaper'], ['news', 'video'], ['mail', 'send'], ['telephone', 'call'], ['robot', 'control'], ['image', 'print'],
  ['buy', 'sell'], ['buy', 'pay'], ['sale', 'cheap'], ['cost', 'cheap'], ['sale', 'cost'], ['cost', 'size'], ['wear', 'change'], ['bill', 'cost'],
  ['beach', 'sand'], ['country', 'world'], ['trip', 'holiday'], ['travel', 'arrive'], ['travel', 'plan'],
  ['street', 'city'], ['street', 'corner'], ['street', 'road'], ['near', 'front'], ['camp', 'tent'], ['movie', 'show'], ['race', 'run'], ['paint', 'picture'],
  ['wake', 'morning'], ['sleep', 'night'], ['bed', 'sleep'], ['clean', 'wash'], ['listen', 'ear'], ['teacher', 'teach'], ['book', 'read'], ['color', 'art'],
];
export const clashes = (en: string): string[] => CLASH.filter((c) => c.includes(en)).flat();

const decks = Object.fromEntries(Object.entries(PACKS).map(([id, words]) => [id, makeDeck(words)]));

/** 5~6학년은 마지막 두 문제에서 글자를 놓아 낱말을 써요. 여섯 글자까지만 내요 */
const SPELL = 6;
const mixLetters = (en: string) => {
  let mixed = shuffle([...en]);
  while (mixed.join('') === en) mixed = shuffle([...en]);
  return mixed;
};

/** 한 판: 듣고 그림 고르기 4문제, 읽고 그림 고르기 3문제, 그림 보고 낱말 고르기 3문제. 두 판이면 20개를 모두 만나요. */
export function wordRound(id: string): Question[] {
  const older = id.startsWith('56');
  let list = decks[id](10);
  if (older) {
    const spell = list.filter((w) => w.en.length <= SPELL).slice(-2);
    list = [...list.filter((w) => !spell.includes(w)), ...spell];
  }
  return list.map((w, i): Question => {
    const others = shuffle(PACKS[id].filter((x) => x.group === w.group && x !== w && !clashes(w.en).includes(x.en))).slice(0, 3);
    const q = { say: w.en, ko: w.ko, answer: w.en, choices: shuffle([w, ...others]).map((x) => x.en) };
    if (older && i > 7) return { say: w.en, ko: w.ko, answer: w.en, choices: [], ask: '글자를 차례로 놓아 낱말을 써요', show: w.en, showPicture: true, listen: true, tiles: mixLetters(w.en) };
    if (i < 4) return { ...q, ask: '잘 듣고 그림을 골라요', pictures: true };
    if (i < 7) return { ...q, ask: '낱말을 읽고 그림을 골라요', show: w.en, pictures: true };
    return { ...q, ask: '그림에 맞는 낱말을 골라요', show: w.en, showPicture: true };
  });
}
