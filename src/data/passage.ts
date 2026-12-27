// 5~6학년 글 단원이에요. 읽기는 한 장짜리 글을 보며 답하고, 쓰기는 예시문의 말을 바꾸어 내 글을 만들어요.
// 글은 모두 직접 지었고, 낱말은 words.txt, 문장 모양은 english-plan/grammar.md를 따라요.
import type { Question } from './question.ts';
import { mixWords } from './talk.ts';
import { shuffle } from '../utils/deck.ts';

export interface Reading {
  /** 글의 갈래 */
  label: string;
  title: string;
  from?: string;
  /** 일이 일어난 차례가 있는 글 (일기, 만드는 순서) */
  steps?: boolean;
  lines: { en: string; ko: string; pic: string }[];
  /** 무엇에 대한 글인지: 맞는 답, 틀린 답 둘 */
  topic: [string, string, string];
  /** 읽고 답하기. at은 답이 있는 줄이에요 (0부터) */
  asks: { at: number; q: string; answer: string; ko: string; wrong: [string, string] }[];
  /** 글과 같은지 다른지 */
  facts: { en: string; ko: string; same: boolean }[];
  /** 빈칸에 넣을 낱말: 그 줄에 한 번만 나와요 */
  gaps: { at: number; word: string; wrong: [string, string] }[];
}
/** 바꿔 넣을 말: 영어, 우리말, 그림 */
export type Slot = [en: string, ko: string, pic: string];
export interface Writing {
  label: string;
  title: string;
  /** en과 ko의 {} 자리에 slots를 골라 넣어요. slots가 없으면 pic이 있어요 */
  lines: { en: string; ko: string; slots?: Slot[]; pic?: string }[];
}

type L = [en: string, ko: string, pic: string];
const lines = (...rows: L[]) => rows.map(([en, ko, pic]) => ({ en, ko, pic }));
const ask = (at: number, q: string, answer: string, ko: string, ...wrong: [string, string]) => ({ at: at - 1, q, answer, ko, wrong });
const yes = (en: string, ko: string) => ({ en, ko, same: true });
const no = (en: string, ko: string) => ({ en, ko, same: false });
const gap = (at: number, word: string, ...wrong: [string, string]) => ({ at: at - 1, word, wrong });

export const READINGS: Record<string, Reading> = {
  '56-text-read1': {
    label: '초대장', title: 'Come to My Party!', from: 'Mina',
    lines: lines(
      ['Hello, my friends!', '안녕, 친구들아!', 'say-hello'],
      ['My birthday is May third.', '내 생일은 5월 3일이야.', 'date#5/3'],
      ['Please come to my party.', '내 잔치에 와 줘.', 'party'],
      ['The party is at my house.', '잔치는 우리 집에서 해.', 'house'],
      ["It begins at two o'clock.", '두 시에 시작해.', 'time#2'],
      ['We will eat pizza and cake.', '피자와 케이크를 먹을 거야.', 'pizza'],
      ['We will play games together.', '함께 게임도 할 거야.', 'game'],
      ['See you at the party!', '잔치에서 만나!', 'say-bye'],
    ),
    topic: ['생일잔치에 초대하는 글', '학교 축제를 알리는 글', '여행 이야기를 쓴 글'],
    asks: [
      ask(2, "When is Mina's birthday?", "It's May third.", '5월 3일이에요', "It's June first.", "It's October second."),
      ask(4, 'Where is the party?', "It's at Mina's house.", '미나의 집에서 해요', "It's at the park.", "It's at school."),
      ask(5, 'What time does the party begin?', "It begins at two o'clock.", '두 시에 시작해요', "It begins at five o'clock.", "It begins at ten o'clock."),
      ask(6, 'What will they eat?', 'They will eat pizza and cake.', '피자와 케이크를 먹을 거예요', 'They will eat soup and bread.', 'They will eat hamburgers.'),
      ask(7, 'What will they do at the party?', 'They will play games.', '게임을 할 거예요', 'They will read books.', 'They will watch a movie.'),
    ],
    facts: [
      yes("It is Mina's birthday party.", '미나의 생일잔치예요'),
      no('The party is at school.', '잔치는 학교에서 해요'),
      yes('They will eat pizza at the party.', '잔치에서 피자를 먹을 거예요'),
      no("The party begins at three o'clock.", '잔치는 세 시에 시작해요'),
    ],
    gaps: [gap(3, 'party', 'zoo', 'bank'), gap(4, 'house', 'school', 'library'), gap(6, 'pizza', 'soup', 'fish'), gap(7, 'games', 'songs', 'books')],
  },
  '56-text-read2': {
    label: '하루 일기', title: 'A Good Day', from: 'Mina', steps: true,
    lines: lines(
      ['It was sunny today.', '오늘은 날씨가 맑았다.', 'sun'],
      ['I got up at eight.', '나는 여덟 시에 일어났다.', 'time#8'],
      ['I ate bread for breakfast.', '아침으로 빵을 먹었다.', 'bread'],
      ['I went to the park by bike.', '자전거를 타고 공원에 갔다.', 'bike'],
      ['I met my friend Jun there.', '거기에서 친구 준을 만났다.', 'friend'],
      ['We played soccer together.', '우리는 함께 축구를 했다.', 'soccer'],
      ['I was tired but happy.', '피곤했지만 행복했다.', 'tired'],
      ['I went to bed early.', '나는 일찍 잠자리에 들었다.', 'sleep'],
    ),
    topic: ['친구와 즐겁게 보낸 하루', '학교에서 배운 과목', '갖고 싶은 생일 선물'],
    asks: [
      ask(1, 'How was the weather?', 'It was sunny.', '맑았어요', 'It was cloudy.', 'It was very cold.'),
      ask(3, 'What did Mina eat for breakfast?', 'She ate bread.', '빵을 먹었어요', 'She ate pizza.', 'She ate an apple.'),
      ask(4, 'How did she go to the park?', 'She went by bike.', '자전거를 타고 갔어요', 'She went by bus.', 'She went by train.'),
      ask(5, 'Who did she meet?', 'She met Jun.', '준을 만났어요', 'She met her aunt.', 'She met her teacher.'),
      ask(6, 'What did they play?', 'They played soccer.', '축구를 했어요', 'They played baseball.', 'They played the piano.'),
    ],
    facts: [
      no('Mina went to the park by bus.', '미나는 버스를 타고 공원에 갔어요'),
      yes('Mina played soccer with Jun.', '미나는 준과 축구를 했어요'),
      yes('Mina went to bed early.', '미나는 일찍 잠자리에 들었어요'),
      no("Mina got up at ten o'clock.", '미나는 열 시에 일어났어요'),
    ],
    gaps: [gap(3, 'bread', 'pizza', 'salad'), gap(4, 'bike', 'bus', 'train'), gap(6, 'soccer', 'tennis', 'baseball'), gap(7, 'tired', 'sad', 'cold')],
  },
  '56-text-read3': {
    label: '이메일', title: 'Hi, My New Friend!', from: 'Kate',
    lines: lines(
      ['Hi, Jun! My name is Kate.', '안녕, 준! 내 이름은 케이트야.', 'girl'],
      ["I'm twelve years old.", '나는 열두 살이야.', 'cake#12'],
      ['I live in London.', '나는 런던에 살아.', 'city'],
      ['I have a brother and a cat.', '남동생과 고양이가 있어.', 'cat'],
      ['My favorite class is art.', '가장 좋아하는 수업은 미술이야.', 'art'],
      ['I can play the violin.', '나는 바이올린을 켤 수 있어.', 'violin'],
      ['What do you like to do?', '너는 무엇을 하는 것을 좋아하니?', 'think'],
      ['Please write back to me!', '나에게 답장해 줘!', 'letter'],
    ),
    topic: ['새 친구에게 나를 소개하는 글', '선생님께 고마움을 전하는 글', '친구를 잔치에 초대하는 글'],
    asks: [
      ask(2, 'How old is Kate?', "She's twelve years old.", '열두 살이에요', "She's nine years old.", "She's ten years old."),
      ask(3, 'Where does Kate live?', 'She lives in London.', '런던에 살아요', 'She lives in Korea.', 'She lives in New York.'),
      ask(4, 'What does Kate have?', 'She has a cat.', '고양이가 있어요', 'She has a dog.', 'She has a rabbit.'),
      ask(5, "What is Kate's favorite class?", "It's art.", '미술이에요', "It's math.", "It's science."),
      ask(6, 'What can Kate play?', 'She can play the violin.', '바이올린을 켤 수 있어요', 'She can play the piano.', 'She can play the guitar.'),
    ],
    facts: [
      no('Kate has two sisters.', '케이트는 여자 형제가 둘 있어요'),
      yes('Kate likes art.', '케이트는 미술을 좋아해요'),
      yes('Kate can play the violin.', '케이트는 바이올린을 켤 수 있어요'),
      no('Kate is ten years old.', '케이트는 열 살이에요'),
    ],
    gaps: [gap(4, 'cat', 'dog', 'bird'), gap(5, 'art', 'math', 'music'), gap(6, 'violin', 'piano', 'guitar'), gap(8, 'write', 'swim', 'run')],
  },
  '56-text-read4': {
    label: '만드는 순서', title: "Let's Make Fruit Milk!", steps: true,
    lines: lines(
      ['We need fruit and milk.', '과일과 우유가 필요해요.', 'fruit'],
      ['First, wash the fruit.', '먼저, 과일을 씻어요.', 'fruit-wash'],
      ['Next, cut the fruit.', '다음으로, 과일을 잘라요.', 'fruit-cut'],
      ['After that, put it in a cup.', '그다음, 컵에 넣어요.', 'cup'],
      ['Put some cold milk in it.', '차가운 우유를 넣어요.', 'milk'],
      ['Add a little sugar, too.', '설탕도 조금 넣어요.', 'sugar'],
      ['Now, drink it with friends.', '이제 친구들과 함께 마셔요.', 'drink'],
      ['Last, clean the table.', '마지막으로, 식탁을 치워요.', 'table-clean'],
    ),
    topic: ['과일 우유를 만드는 방법', '우유를 사러 가는 길', '과일을 기르는 방법'],
    asks: [
      ask(1, 'What do we need?', 'We need fruit and milk.', '과일과 우유가 필요해요', 'We need eggs and salt.', 'We need meat and oil.'),
      ask(2, 'What do we do first?', 'We wash the fruit.', '과일을 씻어요', 'We cut the fruit.', 'We drink the milk.'),
      ask(3, 'What do we do after we wash the fruit?', 'We cut the fruit.', '과일을 잘라요', 'We add some sugar.', 'We clean the table.'),
      ask(4, 'Where do we put the fruit?', 'We put it in a cup.', '컵에 넣어요', 'We put it in a bag.', 'We put it on a chair.'),
      ask(8, 'What do we do last?', 'We clean the table.', '식탁을 치워요', 'We wash the fruit.', 'We cut the fruit.'),
    ],
    facts: [
      no('First, we cut the fruit.', '먼저 과일을 잘라요'),
      yes('We put the fruit in a cup.', '과일을 컵에 넣어요'),
      no('We add some salt.', '소금을 조금 넣어요'),
      yes('We use cold milk.', '차가운 우유를 써요'),
    ],
    gaps: [gap(2, 'wash', 'read', 'sell'), gap(3, 'cut', 'wear', 'sing'), gap(5, 'milk', 'oil', 'juice'), gap(6, 'sugar', 'salt', 'meat')],
  },
  '56-text-read5': {
    label: '환경 포스터', title: 'Save the Earth!',
    lines: lines(
      ['Our earth is sick.', '우리 지구가 아파요.', 'earth'],
      ['We can help the earth.', '우리는 지구를 도울 수 있어요.', 'keep'],
      ['Turn off the light.', '불을 꺼요.', 'light'],
      ["Don't use plastic cups.", '플라스틱 컵을 쓰지 말아요.', 'plastic'],
      ['Save water every day.', '날마다 물을 아껴요.', 'save'],
      ['Go to school by bike.', '자전거를 타고 학교에 가요.', 'bike'],
      ['Pick up the bottles.', '병을 주워요.', 'pick'],
      ["Let's grow more trees.", '나무를 더 많이 길러요.', 'tree'],
    ),
    topic: ['지구를 지키는 방법', '자전거를 고치는 방법', '아플 때 할 일'],
    asks: [
      ask(1, 'What is sick?', 'The earth is sick.', '지구가 아파요', 'The dog is sick.', 'The teacher is sick.'),
      ask(3, 'What do we turn off?', 'We turn off the light.', '불을 꺼요', 'We turn off the radio.', 'We turn off the phone.'),
      ask(5, 'What do we save every day?', 'We save water.', '물을 아껴요', 'We save candy.', 'We save homework.'),
      ask(6, 'How do we go to school?', 'We go by bike.', '자전거를 타고 가요', 'We go by taxi.', 'We go by airplane.'),
      ask(8, 'What do we grow?', 'We grow more trees.', '나무를 더 많이 길러요', 'We grow more cars.', 'We grow more bottles.'),
    ],
    facts: [
      yes('We can help the earth.', '우리는 지구를 도울 수 있어요'),
      no('We should use plastic cups.', '플라스틱 컵을 써야 해요'),
      yes('We should save water.', '물을 아껴야 해요'),
      no('We should go to school by taxi.', '택시를 타고 학교에 가야 해요'),
    ],
    gaps: [gap(3, 'light', 'door', 'bag'), gap(5, 'water', 'candy', 'paper'), gap(6, 'bike', 'taxi', 'ship'), gap(8, 'trees', 'shoes', 'cups')],
  },
  '56-text-read6': {
    label: '세계의 명절', title: 'Happy Holidays!',
    lines: lines(
      ['Many countries have holidays.', '많은 나라에 명절이 있어요.', 'world'],
      ['Chuseok is a Korean holiday.', '추석은 한국의 명절이에요.', 'holiday'],
      ['We visit our grandparents.', '우리는 할아버지, 할머니를 찾아가요.', 'grandfather'],
      ['We look at the big moon.', '우리는 커다란 달을 봐요.', 'moon'],
      ['Christmas is in December.', '크리스마스는 12월에 있어요.', 'date#12/25'],
      ['People give presents.', '사람들은 선물을 줘요.', 'give'],
      ['They sing songs together.', '함께 노래를 불러요.', 'sing'],
      ['Families eat good food.', '가족들은 맛있는 음식을 먹어요.', 'dinner'],
    ),
    topic: ['여러 나라의 명절', '달과 별을 보는 방법', '선물 가게를 알리는 글'],
    asks: [
      ask(2, 'What is Chuseok?', "It's a Korean holiday.", '한국의 명절이에요', "It's a Korean song.", "It's a big city."),
      ask(3, 'Who do we visit on Chuseok?', 'We visit our grandparents.', '할아버지, 할머니를 찾아가요', 'We visit our doctor.', 'We visit our teacher.'),
      ask(4, 'What do we look at on Chuseok?', 'We look at the moon.', '달을 봐요', 'We look at the sea.', 'We look at the snow.'),
      ask(5, 'When is Christmas?', "It's in December.", '12월에 있어요', "It's in May.", "It's in October."),
      ask(6, 'What do people give at Christmas?', 'They give presents.', '선물을 줘요', 'They give homework.', 'They give tickets.'),
    ],
    facts: [
      yes('Chuseok is a Korean holiday.', '추석은 한국의 명절이에요'),
      no('Christmas is in June.', '크리스마스는 6월에 있어요'),
      no('Only Korea has holidays.', '한국에만 명절이 있어요'),
      yes('Families eat good food on holidays.', '가족들은 명절에 맛있는 음식을 먹어요'),
    ],
    gaps: [gap(4, 'moon', 'sea', 'snow'), gap(6, 'presents', 'tickets', 'tests'), gap(7, 'songs', 'books', 'games'), gap(8, 'food', 'paper', 'money')],
  },
};

const DAY: Slot[] = [['great', '멋진', 'star'], ['happy', '행복한', 'happy'], ['good', '좋은', 'good']];

export const WRITINGS: Record<string, Writing> = {
  '56-text-write1': {
    label: '생일 카드', title: 'Happy Birthday!',
    lines: [
      { en: 'To my {},', ko: '나의 {}에게', slots: [['friend', '친구', 'friend'], ['sister', '언니', 'sister'], ['mother', '어머니', 'mother'], ['teacher', '선생님', 'teacher']] },
      { en: 'Happy birthday to you!', ko: '생일 축하해요!', pic: 'cake#12' },
      { en: 'You are very {}.', ko: '당신은 정말 {}.', slots: [['kind', '친절해요', 'kind'], ['funny', '재미있어요', 'funny'], ['clever', '똑똑해요', 'clever'], ['brave', '용감해요', 'brave']] },
      { en: 'I like your {}.', ko: '나는 당신의 {} 좋아요.', slots: [['smile', '웃음이', 'smile'], ['song', '노래가', 'song'], ['picture', '그림이', 'picture']] },
      { en: 'This {} is for you.', ko: '이 {} 당신에게 주는 거예요.', slots: [['book', '책은', 'book'], ['pen', '펜은', 'pen'], ['cap', '모자는', 'cap'], ['present', '선물은', 'present']] },
      { en: 'Have a {} day!', ko: '{} 하루 보내요!', slots: DAY },
    ],
  },
  '56-text-write2': {
    label: '짧은 일기', title: 'My Diary',
    lines: [
      { en: 'Today is {}.', ko: '오늘은 {}이다.', slots: [['Saturday', '토요일', 'day#토'], ['Sunday', '일요일', 'day#일'], ['Friday', '금요일', 'day#금']] },
      { en: 'It was {} today.', ko: '오늘은 {}.', slots: [['sunny', '맑았다', 'sun'], ['cold', '추웠다', 'cold'], ['hot', '더웠다', 'hot'], ['cloudy', '흐렸다', 'cloud']] },
      { en: 'I went to the {}.', ko: '나는 {}에 갔다.', slots: [['park', '공원', 'park'], ['beach', '바닷가', 'beach'], ['library', '도서관', 'library'], ['market', '시장', 'market']] },
      { en: 'I was with my {}.', ko: '나는 {} 함께 있었다.', slots: [['friend', '친구와', 'friend'], ['father', '아버지와', 'father'], ['dog', '개와', 'dog']] },
      { en: 'We {} together.', ko: '우리는 함께 {}.', slots: [['played soccer', '축구를 했다', 'soccer'], ['ate pizza', '피자를 먹었다', 'pizza'], ['watched a movie', '영화를 봤다', 'movie'], ['took pictures', '사진을 찍었다', 'camera']] },
      { en: 'I was very {}.', ko: '나는 아주 {}.', slots: [['happy', '행복했다', 'happy'], ['tired', '피곤했다', 'tired'], ['sad', '슬펐다', 'sad']] },
    ],
  },
  '56-text-write3': {
    label: '감사 이메일', title: 'Thank You!',
    lines: [
      { en: 'Hello, my {}!', ko: '안녕하세요, {}!', slots: [['teacher', '선생님', 'teacher'], ['grandfather', '할아버지', 'grandfather'], ['mother', '어머니', 'mother']] },
      { en: 'Thank you for the {}.', ko: '{} 고마워요.', slots: [['present', '선물', 'present'], ['letter', '편지', 'letter'], ['story', '이야기', 'story'], ['cookies', '쿠키', 'cookie']] },
      { en: 'You helped me with {}.', ko: '당신은 내 {} 도와주었어요.', slots: [['homework', '숙제를', 'homework'], ['English', '영어 공부를', 'english'], ['math', '수학 공부를', 'math']] },
      { en: 'You are so {}.', ko: '당신은 정말 {}.', slots: [['kind', '친절해요', 'kind'], ['cool', '멋져요', 'cool'], ['funny', '재미있어요', 'funny']] },
      { en: 'I will {} you again.', ko: '다시 {}.', slots: [['visit', '찾아갈게요', 'visit'], ['call', '전화할게요', 'call'], ['help', '도와줄게요', 'help']] },
      { en: 'Have a {} day!', ko: '{} 하루 보내세요!', slots: DAY },
    ],
  },
  '56-text-write4': {
    label: '여행 이야기', title: 'My Trip',
    lines: [
      { en: 'I went on a trip last {}.', ko: '나는 지난 {} 여행을 갔어요.', slots: [['summer', '여름에', 'summer'], ['winter', '겨울에', 'winter'], ['weekend', '주말에', 'weekend']] },
      { en: 'I went to the {}.', ko: '나는 {} 갔어요.', slots: [['beach', '바닷가에', 'beach'], ['mountain', '산에', 'mountain'], ['lake', '호수에', 'lake'], ['zoo', '동물원에', 'zoo']] },
      { en: 'We went there by {}.', ko: '우리는 거기에 {} 갔어요.', slots: [['train', '기차로', 'train'], ['bus', '버스로', 'bus'], ['car', '자동차로', 'car'], ['airplane', '비행기로', 'airplane']] },
      { en: 'It was {} there.', ko: '거기는 {}.', slots: [['sunny', '맑았어요', 'sun'], ['cold', '추웠어요', 'cold'], ['windy', '바람이 불었어요', 'wind']] },
      { en: 'I {} there.', ko: '나는 거기에서 {}.', slots: [['took pictures', '사진을 찍었어요', 'camera'], ['ate good food', '맛있는 음식을 먹었어요', 'food'], ['bought a cap', '모자를 샀어요', 'cap']] },
      { en: 'It was a {} trip!', ko: '{} 여행이었어요!', slots: DAY },
    ],
  },
};

export const PASSAGES: Record<string, Reading | Writing> = { ...READINGS, ...WRITINGS };
export const PASSAGE_HOW = {
  read: '제목과 그림을 먼저 보고 무엇에 대한 글일지 생각해 봐요. 그다음 글을 읽어요. 문제는 한 판에 10개가 나와요.',
  write: '예시문을 읽고, 색칠한 말을 바꾸어 내 글을 만들어요. 문제는 한 판에 10개가 나와요.',
};

/** n번째 말을 넣은 문장 */
export const fillLine = (l: Writing['lines'][number], n = 0) => {
  const s = l.slots?.[n];
  return s ? { en: l.en.replace('{}', s[0]), ko: l.ko.replace('{}', s[1]), pic: s[2] } : { en: l.en, ko: l.ko, pic: l.pic! };
};
/** 그림에 붙일 우리말 */
export const passagePics = (id: string): { pic: string; ko: string }[] =>
  READINGS[id]?.lines ?? WRITINGS[id]?.lines.flatMap((l) => (l.slots ? l.slots.map((_, i) => fillLine(l, i)) : [fillLine(l)])) ?? [];

export const SAME = '글과 같아요';
export const OTHER = '글과 달라요';
/** 낱말 하나를 빈칸으로 */
export const hole = (en: string, word: string) => en.replace(new RegExp(`\\b${word}\\b`), '_');

/** 읽기 한 판: 중심 내용 1, 읽고 답하기 4, 글과 같은지 2, 빈칸 2, 마지막은 다음 장면(차례가 있는 글)이나 빈칸 */
export function readingRound(id: string): Question[] {
  const t = READINGS[id];
  const [topic, ...others] = t.topic;
  const gaps = shuffle(t.gaps).slice(0, t.steps ? 2 : 3);
  const facts = shuffle([shuffle(t.facts.filter((f) => f.same))[0], shuffle(t.facts.filter((f) => !f.same))[0]]);
  const list: Question[] = [
    { ask: '무엇에 대한 글이에요?', say: t.title, show: t.lines[0].pic, showPicture: true, line: t.title, listen: true, passage: id, word: t.title, ko: topic, answer: topic, choices: shuffle([topic, ...others]) },
    ...shuffle(t.asks).slice(0, 4).map((a): Question => ({
      ask: '글에서 답을 찾아 골라요', say: a.q, line: a.q, show: t.lines[a.at].pic, showPicture: true, listen: true, passage: id,
      word: a.answer, ko: a.ko, after: `${a.q} ${a.answer}`, answer: a.answer, choices: shuffle([a.answer, ...a.wrong]),
    })),
    ...facts.map((f): Question => ({ ask: '글과 같은지 다른지 골라요', say: f.en, line: f.en, show: '?', listen: true, passage: id, word: f.en, ko: f.ko, answer: f.same ? SAME : OTHER, choices: [SAME, OTHER] })),
    ...gaps.map((g): Question => {
      const l = t.lines[g.at];
      return { ask: '그림을 보고 빈칸에 들어갈 낱말을 골라요', say: l.en, line: hole(l.en, g.word), show: l.pic, showPicture: true, word: l.en, ko: l.ko, answer: g.word, choices: shuffle([g.word, ...g.wrong]) };
    }),
  ];
  if (!t.steps) return list;
  const n = 1 + Math.floor(Math.random() * (t.lines.length - 1));
  const before = t.lines[n - 1];
  const next = t.lines[n];
  const rest = shuffle(t.lines.filter((l) => l !== next && l !== before)).slice(0, 3);
  return [...list, {
    ask: '이 일 바로 다음에 한 일을 골라요', say: before.en, line: before.en, show: before.pic, showPicture: true, listen: true, passage: id,
    word: next.en, ko: next.ko, after: next.en, pictures: true, answer: next.pic, choices: shuffle([next, ...rest]).map((l) => l.pic),
  }];
}

/** 쓰기 한 판: 우리말에 맞는 문장 3, 빈칸에 들어갈 말 4, 낱말을 놓아 문장 쓰기 3. 넣을 말은 판마다 바뀌어요 */
export function writingRound(id: string): Question[] {
  const all = WRITINGS[id].lines.map((l) => ({ l, ...fillLine(l, l.slots ? Math.floor(Math.random() * l.slots.length) : 0) }));
  const pick = shuffle(all).slice(0, 3);
  const slots = shuffle(all.filter((x) => x.l.slots)).slice(0, 4);
  const build = shuffle(all.filter((x) => x.en.split(' ').length > 2)).slice(0, 3);
  return [
    ...pick.map((x): Question => ({
      ask: '우리말에 맞는 문장을 골라요', hint: x.ko, say: x.en, show: x.pic, showPicture: true, ko: x.ko, answer: x.en,
      choices: shuffle([x, ...shuffle(all.filter((y) => y !== x)).slice(0, 2)]).map((y) => y.en),
    })),
    ...slots.map((x): Question => {
      const right = x.l.slots!.find((s) => fillLine(x.l, x.l.slots!.indexOf(s)).en === x.en)![0];
      return {
        ask: '우리말에 맞게 빈칸에 들어갈 말을 골라요', hint: x.ko, say: x.en, line: x.l.en.replace('{}', '_'), show: x.pic, showPicture: true, word: x.en, ko: x.ko,
        answer: right, choices: shuffle([right, ...shuffle(x.l.slots!.map((s) => s[0]).filter((s) => s !== right)).slice(0, 2)]),
      };
    }),
    ...build.map((x): Question => ({ ask: '낱말을 차례로 놓아 문장을 써요', hint: x.ko, say: x.en, show: x.pic, showPicture: true, ko: x.ko, answer: x.en, choices: [], tiles: mixWords(x.en) })),
  ];
}
