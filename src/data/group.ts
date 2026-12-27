// 짝·모둠 활동 카드예요. 인쇄해서 교실에서 함께 써요. 점수와 별은 없어요.
// 첫 쪽은 선생님이 보는 안내, 다음 쪽부터는 학생이 쓰는 카드와 종이예요. 문장은 모두 직접 지었어요.
import type { Grade } from './curriculum.ts';

export interface GroupCard {
  /** 카드 위의 작은 이름 (상황, 표현, 역할 …) */
  tag?: string;
  pics?: string[];
  en?: string;
  ko: string;
}
export type GroupPage =
  /** 오려서 쓰는 카드 8장 */
  | { kind: 'cards'; ask: string; cards: GroupCard[] }
  /** 짝과 나누어 갖는 종이: count가 있으면 그림을 보고 알려 주고, 없으면 물어서 수를 써요 */
  | { kind: 'gap'; side: 'A' | 'B'; ask: string; items: { pic: string; en: string; count?: number }[] }
  /** 친구 이름을 쓰는 아홉 칸 */
  | { kind: 'survey'; ask: string; items: { pic: string; en: string; ko: string }[] }
  /** 발표할 말을 써넣는 종이 */
  | { kind: 'plan'; ask: string; rows: { en: string; ko: string; lines: number }[] };

export interface Group {
  id: string;
  grade: Grade;
  title: string;
  who: string;
  minutes: number;
  /** 무엇을 기르나 */
  goal: string;
  ready: string;
  steps: string[];
  /** 함께 쓰는 말 */
  talk: [en: string, ko: string][];
  /** 서로 지키는 약속 */
  manners: string[];
  pages: GroupPage[];
}

const card = (en: string, ko: string, ...pics: string[]): GroupCard => ({ en, ko, ...(pics.length ? { pics } : {}) });
const tagged = (tag: string, ...list: GroupCard[]) => list.map((c) => ({ ...c, tag }));

const GAP: [pic: string, en: string, count: number][] = [
  ['apple', 'apples', 3], ['pencil', 'pencils', 5], ['ball', 'balls', 2], ['cup', 'cups', 6],
  ['book', 'books', 4], ['egg', 'eggs', 8], ['cap', 'caps', 1], ['flower', 'flowers', 7],
];
/** A는 홀수 번째, B는 짝수 번째 물건의 수를 알아요 */
const gapPage = (side: 'A' | 'B'): GroupPage => ({
  kind: 'gap', side, ask: '그림이 있으면 짝에게 알려 주고, 빈칸이 있으면 짝에게 물어서 수를 써요',
  items: GAP.map(([pic, en, count], i) => ((i % 2 === 0) === (side === 'A') ? { pic, en, count } : { pic, en })),
});

const MANNERS: [pic: string, when: string, en: string, ko: string][] = [
  ['say-hello', '친구를 만났을 때', 'Hello! Nice to meet you.', '안녕! 만나서 반가워.'],
  ['do-listen', '친구 말을 잘 못 들었을 때', "I'm sorry. Can you say that again?", '미안해. 다시 말해 줄래?'],
  ['present', '친구가 도와주었을 때', 'Thank you for your help.', '도와줘서 고마워.'],
  ['sorry', '친구가 나에게 사과할 때', "That's okay.", '괜찮아.'],
  ['teach', '친구에게 차례를 넘길 때', "It's your turn.", '네 차례야.'],
  ['good', '친구가 잘했을 때', 'Very good!', '정말 잘했어!'],
  ['find', '친구가 어려워할 때', 'Can I help you?', '내가 도와줄까?'],
  ['say-bye', '활동을 마치고 헤어질 때', 'Goodbye! See you again.', '잘 가! 또 만나.'],
];

const WHICH: [string, string, string, string, string, string][] = [
  ['summer', 'winter', '여름', '겨울', 'summer', 'winter'],
  ['dogs', 'cats', '개', '고양이', 'dog', 'cat'],
  ['pizza', 'hamburgers', '피자', '햄버거', 'pizza', 'hamburger'],
  ['soccer', 'baseball', '축구', '야구', 'soccer', 'baseball'],
  ['books', 'movies', '책', '영화', 'book', 'movie'],
  ['the sea', 'the mountain', '바다', '산', 'sea', 'mountain'],
  ['music', 'art', '음악', '미술', 'music', 'art'],
  ['bikes', 'buses', '자전거', '버스', 'bike', 'bus'],
];

export const GROUPS: Group[] = [
  {
    id: '34-ask', grade: '34', title: '묻고 답하기 카드', who: '3~4명', minutes: 10,
    goal: '친구의 말을 끝까지 듣고, 묻고 답해요',
    ready: '모둠마다 카드 16장을 오려서 섞어 뒤집어 놓아요.',
    steps: ['첫 사람이 카드를 한 장 뒤집어 오른쪽 친구에게 물어요.', '친구는 영어로 대답해요. 어려우면 모둠이 함께 도와줘요.', '대답했으면 그 친구가 카드를 가져가요.', '대답한 친구가 다음 카드를 뒤집어요.', '카드를 다 쓰면 기억에 남는 대답을 서로 말해 줘요.'],
    talk: [["It's your turn.", '네 차례야.'], ['What about you?', '너는 어때?'], ["Yes, I do. / No, I don't.", '응, 그래. / 아니, 안 그래.'], ["Yes, I can. / No, I can't.", '응, 할 수 있어. / 아니, 못 해.']],
    manners: ['친구가 말할 때는 친구를 바라봐요.', '대답이 늦어도 기다려 줘요.', '나와 다른 대답도 고개를 끄덕이며 들어요.'],
    pages: [
      { kind: 'cards', ask: '선을 따라 오려서 써요', cards: [
        card("What's your name?", '이름이 뭐예요?', 'say-name'), card('How are you today?', '오늘 어때요?', 'say-hello'),
        card('How old are you?', '몇 살이에요?', 'cake#10'), card('Are you happy?', '행복해요?', 'happy'),
        card('Do you like pizza?', '피자를 좋아해요?', 'pizza'), card('Do you like dogs?', '개를 좋아해요?', 'dog'),
        card('Do you like milk?', '우유를 좋아해요?', 'milk'), card('Do you like soccer?', '축구를 좋아해요?', 'soccer'),
      ] },
      { kind: 'cards', ask: '선을 따라 오려서 써요', cards: [
        card('Can you swim?', '수영할 수 있어요?', 'swim'), card('Can you dance?', '춤출 수 있어요?', 'dance'),
        card('Can you play the piano?', '피아노를 칠 수 있어요?', 'piano'), card('Can you skate?', '스케이트를 탈 수 있어요?', 'skate'),
        card('Do you have a bike?', '자전거가 있어요?', 'bike'), card('Do you have a sister?', '여자 형제가 있어요?', 'sister'),
        card('What time is it?', '몇 시예요?', 'time#3'), card('How is the weather?', '날씨가 어때요?', 'sun'),
      ] },
    ],
  },
  {
    id: '34-gap', grade: '34', title: '짝에게 물어 빈칸 채우기', who: '2명', minutes: 10,
    goal: '모르는 것을 영어로 묻고, 아는 것을 알려 줘요',
    ready: '한 명은 A 종이, 한 명은 B 종이를 가져요. 서로 종이를 보여 주지 않아요.',
    steps: ['빈칸이 있는 물건의 수를 짝에게 물어요.', '짝은 자기 종이의 그림을 세어 대답해요.', '들은 수를 빈칸에 써요.', '번갈아 네 번씩 물어요.', '다 채우면 두 종이를 나란히 놓고 맞는지 함께 봐요.'],
    talk: [['How many apples do you have?', '사과를 몇 개 가지고 있어?'], ['I have three apples.', '사과를 세 개 가지고 있어.'], ['Can you say that again?', '다시 말해 줄래?'], ['Thank you.', '고마워.']],
    manners: ['짝이 다 쓸 때까지 기다려요.', '못 들었으면 다시 말해 달라고 공손하게 말해요.', '틀려도 괜찮다고 말해 줘요.'],
    pages: [gapPage('A'), gapPage('B')],
  },
  {
    id: '34-manner', grade: '34', title: '대화 예절 카드', who: '3~4명', minutes: 10,
    goal: '상황에 맞는 고운 말을 골라 써요',
    ready: '모둠마다 상황 카드 8장과 표현 카드 8장을 오려요. 표현 카드는 모두 펼쳐 놓고, 상황 카드는 뒤집어 쌓아요.',
    steps: ['한 사람이 상황 카드를 뒤집어 읽어요.', '모두 함께 어울리는 표현 카드를 찾아요.', '두 사람이 그 상황을 짧은 연극으로 해 봐요.', '차례를 바꾸어 여덟 장을 모두 해요.', '오늘 꼭 써 보고 싶은 말을 하나씩 골라요.'],
    talk: MANNERS.map(([, , en, ko]) => [en, ko]),
    manners: ['먼저 찾은 친구를 칭찬해요.', '연극을 할 때 웃으며 놀리지 않아요.', '말할 때는 알맞은 크기의 목소리로 해요.'],
    pages: [
      { kind: 'cards', ask: '상황 카드예요. 선을 따라 오려요', cards: tagged('상황', ...MANNERS.map(([pic, when]) => ({ ko: when, pics: [pic] }))) },
      // 줄을 맞춰 놓으면 짝이 바로 보여서 차례를 바꿔요
      { kind: 'cards', ask: '표현 카드예요. 선을 따라 오려요', cards: tagged('표현', ...[5, 2, 7, 0, 3, 6, 1, 4].map((i) => ({ en: MANNERS[i][2], ko: MANNERS[i][3] }))) },
    ],
  },
  {
    id: '56-opinion', grade: '56', title: '의견 묻고 답하기', who: '4명', minutes: 15,
    goal: '내 생각과 까닭을 말하고, 다른 생각을 존중해요',
    ready: '모둠마다 질문 카드 8장은 뒤집어 쌓고, 표현 카드 8장은 한 사람이 두 장씩 나눠 가져요.',
    steps: ['한 사람이 질문 카드를 뒤집어 모두에게 물어요.', '한 명씩 고른 것과 까닭을 말해요.', '가진 표현 카드의 말을 알맞은 때에 쓰고 내려놓아요.', '우리 모둠이 더 많이 고른 쪽을 세어 봐요.', '여덟 장을 모두 하면, 나와 생각이 달랐던 친구의 까닭을 하나 말해 줘요.'],
    talk: [['Which do you like better, summer or winter?', '여름과 겨울 가운데 무엇이 더 좋아?'], ['I like summer better because I can swim.', '수영할 수 있어서 여름이 더 좋아.'], ['Winter is better for me.', '나는 겨울이 더 좋아.'], ['Three friends like summer better.', '친구 세 명이 여름을 더 좋아해.']],
    manners: ['생각이 다르면 틀린 것이 아니라 다른 거예요.', '친구의 말이 끝난 뒤에 말해요.', '까닭을 물을 때는 부드럽게 물어요.'],
    pages: [
      { kind: 'cards', ask: '질문 카드예요. 선을 따라 오려요', cards: tagged('질문', ...WHICH.map(([a, b, x, y, p, q]) => card(`Which do you like better, ${a} or ${b}?`, `${x}, ${y} 가운데 무엇이 더 좋아요?`, p, q))) },
      { kind: 'cards', ask: '표현 카드예요. 선을 따라 오려요', cards: tagged('표현',
        card('What do you think?', '너는 어떻게 생각해?'), card('Why do you like it?', '왜 좋아해?'),
        card("I agree. I like it, too.", '나도 같은 생각이야. 나도 좋아해.'), card("I don't agree, but I understand.", '내 생각은 다르지만, 이해해.'),
        card("That's a good idea.", '좋은 생각이야.'), card('What about you?', '너는 어때?'),
        card('Can you say that again?', '다시 말해 줄래?'), card('Thank you for listening.', '들어 줘서 고마워.')) },
    ],
  },
  {
    id: '56-show', grade: '56', title: '함께 발표하기', who: '4명', minutes: 30,
    goal: '역할을 나누어 발표를 준비하고, 다른 모둠의 발표를 들어요',
    ready: '모둠마다 역할 카드 4장, 주제 카드 4장, 발표 쪽지 1장을 가져요.',
    steps: ['주제 카드 가운데 하나를 함께 골라요.', '역할 카드를 한 장씩 나눠 가져요.', '발표 쪽지에 할 말을 함께 써요. 한 사람이 적어도 한 문장을 맡아요.', '두 번 연습한 뒤 다른 모둠 앞에서 발표해요.', '들은 모둠은 좋았던 점을 하나씩 말해 줘요.'],
    talk: [["Let's talk about our school.", '우리 학교에 대해 말해 보자.'], ['Can you read this?', '이것을 읽어 줄래?'], ["Let's try again.", '다시 해 보자.'], ['I like your picture. Very good!', '너희 그림이 좋아. 정말 잘했어!']],
    manners: ['한 사람에게 일이 몰리지 않게 나눠요.', '친구가 틀리면 작은 목소리로 알려 줘요.', '다른 모둠이 발표할 때는 준비를 멈추고 들어요.'],
    pages: [
      { kind: 'cards', ask: '역할 카드와 주제 카드예요. 선을 따라 오려요', cards: [
        ...tagged('역할', card('I will help our group.', '이끔이: 모두 말할 수 있게 차례를 정해요', 'teach'), card('I will write.', '기록이: 함께 정한 말을 쪽지에 써요', 'write'),
          card('I will draw a picture.', '그림이: 발표할 때 보여 줄 그림을 그려요', 'draw'), card('I will watch the time.', '시간 지킴이: 남은 시간을 알려 줘요', 'clock')),
        ...tagged('주제', card('Our school', '우리 학교를 소개해요', 'school'), card('Our town', '우리 동네의 좋은 곳을 알려요', 'city'),
          card('Save the earth', '지구를 지키는 방법을 말해요', 'earth'), card('Our dream trip', '함께 가고 싶은 곳을 말해요', 'travel')),
      ] },
      { kind: 'plan', ask: '발표 쪽지예요. 모둠이 함께 빈칸을 채우고 말하는 사람의 이름을 써요', rows: [
        { en: 'Hello! We are group', ko: '인사와 모둠 소개', lines: 1 },
        { en: 'We will talk about', ko: '주제', lines: 1 },
        { en: 'First,', ko: '첫째로 할 말', lines: 2 },
        { en: 'Next,', ko: '그다음 할 말', lines: 2 },
        { en: 'Last,', ko: '마지막으로 할 말', lines: 2 },
        { en: 'Thank you for listening!', ko: '마치는 인사', lines: 0 },
      ] },
    ],
  },
  {
    id: '56-find', grade: '56', title: '친구를 찾아라', who: '반 전체', minutes: 15,
    goal: '여러 친구와 묻고 답하며 서로를 알아 가요',
    ready: '한 사람이 종이를 한 장씩 가져요. 연필을 들고 돌아다녀요.',
    steps: ['친구를 만나 인사하고, 한 가지를 골라 물어요.', '친구가 Yes로 답하면 그 칸에 친구 이름을 써요.', 'No로 답하면 고맙다고 말하고 다른 친구를 찾아요.', '한 친구의 이름은 한 번만 써요.', '가로, 세로, 대각선으로 세 칸을 이으면 한 줄이에요. 찾은 친구를 모두에게 알려 줘요.'],
    talk: [['Hi! Can I ask you a question?', '안녕! 하나 물어봐도 돼?'], ['Yes, I do. / Yes, I can. / Yes, I did.', '응, 그래. / 할 수 있어. / 했어.'], ["No, I don't. / No, I can't. / No, I didn't.", '아니, 안 그래. / 못 해. / 안 했어.'], ['Thank you. Have a good day!', '고마워. 좋은 하루 보내!']],
    manners: ['혼자 있는 친구에게 먼저 다가가요.', '대답하기 싫어하면 다른 것을 물어요.', '빨리 채우기보다 끝까지 듣는 것이 먼저예요.'],
    pages: [
      { kind: 'survey', ask: 'Yes라고 답한 친구의 이름을 써요. 한 친구는 한 번만 써요', items: [
        { pic: 'math', en: 'Do you like math?', ko: '수학을 좋아해요?' }, { pic: 'ski', en: 'Can you ski?', ko: '스키를 탈 수 있어요?' }, { pic: 'brother', en: 'Do you have a brother?', ko: '남자 형제가 있어요?' },
        { pic: 'book', en: 'Did you read a book yesterday?', ko: '어제 책을 읽었어요?' }, { pic: 'singer', en: 'Do you want to be a singer?', ko: '가수가 되고 싶어요?' }, { pic: 'cook', en: 'Can you cook?', ko: '요리할 수 있어요?' },
        { pic: 'guitar', en: 'Can you play the guitar?', ko: '기타를 칠 수 있어요?' }, { pic: 'breakfast', en: 'Did you eat breakfast today?', ko: '오늘 아침을 먹었어요?' }, { pic: 'rain', en: 'Do you like rain?', ko: '비를 좋아해요?' },
      ] },
    ],
  },
];
