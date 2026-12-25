// 글 단원(찬트와 그림 이야기)이에요. 글은 모두 직접 지었고, 낱말은 words.txt, 문장 모양은 english-plan/grammar.md를 따라요.
import type { Question } from './question.ts';
import { mixWords } from './talk.ts';
import { shuffle } from '../utils/deck.ts';

/** 찬트 한 줄, 이야기 한 쪽 */
export interface Page {
  /** 장면 그림 (pictures-scene.ts) */
  pic: string;
  en: string;
  ko: string;
  /** en에 들어 있는 짧은 문장. 문장 만들기와 따라 쓰기에 써요 */
  short: string;
  shortKo: string;
  /** 찬트에서 손뼉을 치는 낱말의 자리 (0부터) */
  beats?: number[];
}
/** 읽고 답하기. page는 답이 있는 쪽이에요 */
export interface Ask {
  page: number;
  q: string;
  answer: string;
  ko: string;
  wrong: [string, string];
}
export interface Text {
  kind: 'chant' | 'story';
  pages: Page[];
  asks: Ask[];
}

type Row = [en: string, ko: string, short: string, shortKo: string, beats?: number[]];
const pages = (key: string, rows: Row[]): Page[] =>
  rows.map(([en, ko, short, shortKo, beats], i) => ({ pic: `${key}-${i + 1}`, en, ko, short, shortKo, beats }));
const ask = (page: number, q: string, answer: string, ko: string, ...wrong: [string, string]): Ask => ({ page: page - 1, q, answer, ko, wrong });

const FOUR = [0, 2, 3, 5];

export const TEXTS: Record<string, Text> = {
  '34-text-chant1': {
    kind: 'chant',
    pages: pages('c1', [
      ['Fly, red bird! Fly, fly, fly!', '날아라, 빨간 새야! 훨훨 날아라!', 'Fly, red bird!', '날아라, 빨간 새야!', FOUR],
      ['Swim, blue fish! Swim, swim, swim!', '헤엄쳐라, 파란 물고기야! 헤엄쳐라!', 'Swim, blue fish!', '헤엄쳐라, 파란 물고기야!', FOUR],
      ['Jump, white rabbit! Jump, jump, jump!', '뛰어라, 하얀 토끼야! 깡충 뛰어라!', 'Jump, white rabbit!', '뛰어라, 하얀 토끼야!', FOUR],
      ['Run, brown dog! Run, run, run!', '달려라, 갈색 개야! 달려라!', 'Run, brown dog!', '달려라, 갈색 개야!', FOUR],
      ['Walk, yellow duck! Walk, walk, walk!', '걸어라, 노란 오리야! 뒤뚱뒤뚱 걸어라!', 'Walk, yellow duck!', '걸어라, 노란 오리야!', FOUR],
      ['Sleep, black cat! Sleep, sleep, sleep!', '자라, 까만 고양이야! 쿨쿨 자라!', 'Sleep, black cat!', '자라, 까만 고양이야!', FOUR],
      ['Eat, pink pig! Eat, eat, eat!', '먹어라, 분홍 돼지야! 냠냠 먹어라!', 'Eat, pink pig!', '먹어라, 분홍 돼지야!', FOUR],
      ['Dance, my friends! Dance, dance, dance!', '춤춰라, 내 친구들아! 춤춰라!', 'Dance, my friends!', '춤춰라, 내 친구들아!', FOUR],
    ]),
    asks: [
      ask(1, 'What color is the bird?', "It's red.", '빨간색이에요', "It's blue.", "It's a bird."),
      ask(2, 'Can the fish swim?', 'Yes, it can.', '네, 헤엄칠 수 있어요', "No, it can't.", "It's white."),
      ask(3, 'What can the rabbit do?', 'It can jump.', '뛸 수 있어요', 'It can fly.', "It's yellow."),
      ask(4, 'What color is the dog?', "It's brown.", '갈색이에요', "It's pink.", "It's a dog."),
      ask(5, 'What is yellow?', 'The duck is yellow.', '오리가 노란색이에요', 'The pig is yellow.', 'The cat is yellow.'),
      ask(6, 'What color is the cat?', "It's black.", '까만색이에요', "It's red.", "It's a cat."),
      ask(7, 'Is the pig pink?', 'Yes, it is.', '네, 분홍색이에요', "No, it isn't.", "It's blue."),
    ],
  },
  '34-text-story1': {
    kind: 'story',
    pages: pages('s1', [
      ["I'm sad. Where is my hat?", '나는 슬퍼. 내 모자가 어디 있지?', 'Where is my hat?', '내 모자가 어디 있지?'],
      ["Is it under the bed? No, it's a ball.", '침대 아래에 있나? 아니, 이건 공이야.', 'Is it under the bed?', '침대 아래에 있나?'],
      ["Is it in the box? No, it's a robot.", '상자 안에 있나? 아니, 이건 로봇이야.', 'Is it in the box?', '상자 안에 있나?'],
      ["Is it on the chair? No, it's my bag.", '의자 위에 있나? 아니, 이건 내 가방이야.', 'Is it on the chair?', '의자 위에 있나?'],
      ['Jun, can you help me? Yes, I can.', '준아, 나를 도와줄 수 있어? 응, 도와줄게.', 'Jun, can you help me?', '준아, 나를 도와줄 수 있어?'],
      ["Look! What's that in the garden?", '저기 봐! 정원에 있는 저게 뭐지?', "What's that in the garden?", '정원에 있는 저게 뭐지?'],
      ["It's my hat! The hat can walk!", '내 모자다! 모자가 걸어가네!', 'The hat can walk!', '모자가 걸어가네!'],
      ["It's my dog! He likes my hat.", '우리 개구나! 내 모자를 좋아해.', 'He likes my hat.', '내 모자를 좋아해.'],
    ]),
    asks: [
      ask(1, 'What does Mina want?', 'She wants her hat.', '미나는 모자를 찾고 싶어 해요', 'She wants her ball.', 'She wants her book.'),
      ask(2, 'What is under the bed?', "It's a ball.", '공이에요', "It's a hat.", "It's a robot."),
      ask(3, 'What is in the box?', "It's a robot.", '로봇이에요', "It's a bag.", "It's a hat."),
      ask(4, 'What is on the chair?', "It's a bag.", '가방이에요', "It's a dog.", "It's a ball."),
      ask(5, 'Can Jun help Mina?', 'Yes, he can.', '네, 도와줄 수 있어요', "No, he can't.", 'He is my father.'),
      ask(6, 'Where is the hat?', "It's in the garden.", '정원에 있어요', "It's under the bed.", "It's in the box."),
      ask(8, 'Who likes the hat?', 'The dog likes it.', '개가 좋아해요', 'The cat likes it.', 'Jun likes it.'),
    ],
  },
  '34-text-chant2': {
    kind: 'chant',
    pages: pages('c2', [
      ["Seven o'clock! Good morning, sun!", '일곱 시! 좋은 아침, 해님!', 'Good morning, sun!', '좋은 아침, 해님!', [0, 1, 3, 4]],
      ["Eight o'clock! Let's walk and run!", '여덟 시! 걷고 달려서 가자!', "Let's walk and run!", '걷고 달려서 가자!', [0, 1, 3, 5]],
      ["Nine o'clock! Open your book!", '아홉 시! 책을 펴요!', 'Open your book!', '책을 펴요!', [0, 1, 2, 4]],
      ["Twelve o'clock! It's lunch time! Look!", '열두 시! 점심시간이에요! 봐요!', "It's lunch time!", '점심시간이에요!', [0, 1, 3, 5]],
      ["Three o'clock! Let's play with a ball!", '세 시! 공을 가지고 놀자!', "Let's play with a ball!", '공을 가지고 놀자!', [0, 1, 3, 6]],
      ["Six o'clock! Dinner for all!", '여섯 시! 모두 함께 저녁 식사!', 'Dinner for all!', '모두 함께 저녁 식사!', [0, 1, 2, 4]],
      ["Ten o'clock! Turn off the light!", '열 시! 불을 꺼요!', 'Turn off the light!', '불을 꺼요!', [0, 1, 2, 5]],
      ['Sleep well, my friends! Good night, good night!', '잘 자, 친구들아! 잘 자, 잘 자!', 'Sleep well, my friends!', '잘 자, 친구들아!', [0, 3, 5, 7]],
    ]),
    asks: [
      ask(1, 'Is it morning?', 'Yes, it is.', '네, 아침이에요', "No, it isn't.", "It's a book."),
      ask(2, 'What time is it?', "It's eight o'clock.", '여덟 시예요', "It's ten o'clock.", "It's Monday."),
      ask(3, 'What do we open?', 'We open the book.', '책을 펴요', 'We open the door.', 'We open the box.'),
      ask(4, 'What time is lunch?', "It's at twelve.", '열두 시예요', "It's at six.", "It's at nine."),
      ask(5, 'What do we play with?', 'We play with a ball.', '공을 가지고 놀아요', 'We play with a doll.', 'We play with a robot.'),
      ask(6, 'What time is dinner?', "It's at six.", '여섯 시예요', "It's at three.", "It's at twelve."),
      ask(7, 'What do we do at ten?', 'We turn off the light.', '불을 꺼요', 'We open the book.', 'We play with a ball.'),
    ],
  },
  '34-text-story2': {
    kind: 'story',
    pages: pages('s2', [
      ["It's sunny today. It's sports day!", '오늘은 해가 나요. 운동회 날이에요!', "It's sunny today.", '오늘은 해가 나요.'],
      ['Run, Rabbit, run! Rabbit is very fast.', '달려라, 토끼야, 달려! 토끼는 아주 빨라요.', 'Rabbit is very fast.', '토끼는 아주 빨라요.'],
      ["Duck can't run fast. He is sad.", '오리는 빨리 달릴 수 없어요. 오리는 슬퍼요.', "Duck can't run fast.", '오리는 빨리 달릴 수 없어요.'],
      ["Rabbit stops. Let's go together, Duck!", '토끼가 멈춰요. 같이 가자, 오리야!', "Let's go together, Duck!", '같이 가자, 오리야!'],
      ["Look! A river! Rabbit can't swim.", '저기 봐요! 강이에요! 토끼는 헤엄칠 수 없어요.', "Rabbit can't swim.", '토끼는 헤엄칠 수 없어요.'],
      ['Sit on my back! Duck can swim.', '내 등에 앉아! 오리는 헤엄칠 수 있어요.', 'Sit on my back!', '내 등에 앉아!'],
      ['Go, go, go! They finish together.', '힘내라, 힘! 둘이 함께 들어와요.', 'They finish together.', '둘이 함께 들어와요.'],
      ['They are very happy. They are good friends.', '모두 아주 행복해요. 모두 좋은 친구예요.', 'They are good friends.', '모두 좋은 친구예요.'],
    ]),
    asks: [
      ask(1, "How's the weather?", "It's sunny.", '해가 나요', "It's raining.", "It's very cold."),
      ask(2, 'Is Rabbit fast?', 'Yes, he is.', '네, 빨라요', "No, he isn't.", 'He is a duck.'),
      ask(3, 'Who is sad?', 'Duck is sad.', '오리가 슬퍼요', 'Rabbit is sad.', 'Pig is sad.'),
      ask(5, 'Can Rabbit swim?', "No, he can't.", '아니요, 헤엄칠 수 없어요', 'Yes, he can.', 'He is a fish.'),
      ask(6, 'Who can swim?', 'Duck can swim.', '오리가 헤엄칠 수 있어요', 'Rabbit can swim.', 'Pig can swim.'),
      ask(8, 'Are they happy?', 'Yes, they are.', '네, 행복해요', "No, they aren't.", 'They are very sad.'),
    ],
  },
};

export const TEXT_HOW = {
  chant: '굵은 낱말에서 손뼉을 치며 따라 말해요. 문제는 한 판에 10개가 나와요.',
  story: '그림을 보며 이야기를 듣고 따라 읽어요. 문제는 한 판에 10개가 나와요.',
};

/** 한 판: 듣고 장면 고르기 4문제, 읽고 답하기 3문제, 찬트는 문장 만들기 3문제, 이야기는 다음 장면 고르기 3문제 */
export function textRound(id: string): Question[] {
  const { kind, pages: all, asks } = TEXTS[id];
  const picks = (p: Page) => shuffle([p, ...shuffle(all.filter((x) => x !== p)).slice(0, 3)]).map((x) => x.pic);
  // 앞 네 문제에 나온 장면은 뒤에서 답으로 다시 묻지 않아요. 첫 장면은 '다음 장면'이 될 수 없어요
  const later = shuffle(kind === 'story' ? all.slice(1) : all).slice(0, 3);
  const hear = shuffle(all.filter((p) => !later.includes(p))).slice(0, 4);
  return [
    ...hear.map((p): Question => ({ ask: '잘 듣고 장면을 골라요', say: p.en, word: p.en, ko: p.ko, pictures: true, answer: p.pic, choices: picks(p) })),
    ...shuffle(asks).slice(0, 3).map((a): Question => ({
      ask: '글을 떠올리며 알맞은 대답을 골라요', say: a.q, line: a.q, show: all[a.page].pic, showPicture: true, listen: true,
      word: a.answer, ko: a.ko, after: `${a.q} ${a.answer}`, answer: a.answer, choices: shuffle([a.answer, ...a.wrong]),
    })),
    ...later.map((p): Question => {
      if (kind === 'chant')
        return { ask: '낱말을 차례로 놓아 문장을 만들어요', say: p.short, show: p.pic, showPicture: true, listen: true, ko: p.shortKo, answer: p.short, choices: [], tiles: mixWords(p.short) };
      const before = all[all.indexOf(p) - 1];
      const others = shuffle(all.filter((x) => x !== p && x !== before)).slice(0, 3);
      return {
        ask: '이 장면 바로 다음에 올 장면을 골라요', say: before.en, line: before.en, show: before.pic, showPicture: true, listen: true,
        word: p.en, ko: p.ko, after: p.en, pictures: true, answer: p.pic, choices: shuffle([p, ...others]).map((x) => x.pic),
      };
    }),
  ];
}
