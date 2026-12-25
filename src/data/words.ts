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
];
export const clashes = (en: string): string[] => CLASH.filter((c) => c.includes(en)).flat();

const decks = Object.fromEntries(Object.entries(PACKS).map(([id, words]) => [id, makeDeck(words)]));

/** 한 판: 듣고 그림 고르기 4문제, 읽고 그림 고르기 3문제, 그림 보고 낱말 고르기 3문제. 두 판이면 20개를 모두 만나요. */
export function wordRound(id: string): Question[] {
  return decks[id](10).map((w, i): Question => {
    const others = shuffle(PACKS[id].filter((x) => x.group === w.group && x !== w && !clashes(w.en).includes(x.en))).slice(0, 3);
    const q = { say: w.en, ko: w.ko, answer: w.en, choices: shuffle([w, ...others]).map((x) => x.en) };
    if (i < 4) return { ...q, ask: '잘 듣고 그림을 골라요', pictures: true };
    if (i < 7) return { ...q, ask: '낱말을 읽고 그림을 골라요', show: w.en, pictures: true };
    return { ...q, ask: '그림에 맞는 낱말을 골라요', show: w.en, showPicture: true };
  });
}
