// 표현 단원이에요. 문장은 english-plan/grammar.md의 문장 형식을 보고 새로 지었고, 낱말은 words.txt에서 골라요.
import type { Question } from './question.ts';
import { PLACE_NAMES } from './pictures-make.ts';
import { shuffle } from '../utils/deck.ts';

/** 문장 하나와 그 문장이 나오는 짧은 대화 */
export interface Line {
  /** 배우는 문장. 단원 안에서 그림과 문장이 하나씩 짝이에요 */
  en: string;
  ko: string;
  /** 그림 (pictures.ts의 pictureOf) */
  pic: string;
  /** 묻거나 건네는 말. 없으면 혼자 하는 말이에요 */
  ask?: string;
  askKo?: string;
  /** 대답. 없으면 en이 대답이에요 */
  reply?: string;
  /** 대답으로 맞지 않는 말 두 개. 없으면 다른 문장에서 골라요 */
  wrong?: [string, string];
  /** 뜻이 반대인 문장 */
  not?: string;
  /** 문장을 끝까지 들어야 가를 수 있는 그림들. 듣고 그림 고르기의 보기로 먼저 써요 */
  tricks?: string[];
}

const what = (en: string, ko: string, pic: string): Line => ({ en, ko, pic, ask: "What's this?", askKo: '이것은 뭐예요?' });
/** 좋아하는 것과 할 수 있는 것: 묻고 Yes나 No로 답해요 */
const yesNo = (ask: string, askKo: string, yes: boolean, en: string, ko: string, pic: string, [y, n]: [string, string], other: string): Line => ({
  en, ko, pic, ask, askKo, reply: yes ? y : n, wrong: [yes ? n : y, other],
});
const like = (yes: boolean, things: string, thing: string, ko: string, other: string) =>
  yesNo(`Do you like ${things}?`, `${ko} 좋아해요?`, yes, `I ${yes ? '' : "don't "}like ${things}.`, `나는 ${ko} ${yes ? '좋아해요' : '좋아하지 않아요'}`, `${thing}+${yes ? 'love' : 'no'}`, ['Yes, I do.', "No, I don't."], other);
const can = (yes: boolean, act: string, pic: string, ko: string, ok: string, not: string, other: string) =>
  yesNo(`Can you ${act}?`, `${ko} 수 있어요?`, yes, `I ${yes ? 'can' : "can't"} ${act}.`, `나는 ${yes ? ok : not}`, `${pic}+${yes ? 'yes' : 'no'}`, ['Yes, I can.', "No, I can't."], other);
const NUMBERS = ['one', 'two', 'three', 'four', 'five', 'six'];
const count = (n: number, thing: string, ko: string): Line => {
  const things = `${thing}s`;
  const have = (k: number) => `I have ${NUMBERS[k - 1]} ${k > 1 ? things : thing}.`;
  return {
    en: have(n), ko: `나는 ${ko} 가지고 있어요`, pic: `${thing}*${n}`,
    ask: `How many ${things} do you have?`, askKo: '몇 개 가지고 있어요?', wrong: [have(n > 3 ? n - 2 : n + 2), `I like ${things}.`],
  };
};

const kin = (she: boolean, en: string, ko: string, pic: string): Line => ({ en, ko, pic, ask: `Who is ${she ? 'she' : 'he'}?`, askKo: '누구예요?' });
/** 기분: pic은 기분 그림. 아니라고 답할 때는 엑스를 붙여요 */
const feel = (yes: boolean, word: string, ko: string, en: string, not: string, other: string): Line => ({
  en, ko, not, pic: yes ? word : `${word}+no`, tricks: [yes ? `${word}+no` : word], ask: `Are you ${word}?`, askKo: '지금 그런 기분이에요?',
  reply: yes ? 'Yes, I am.' : "No, I'm not.", wrong: [yes ? "No, I'm not." : 'Yes, I am.', other],
});
const AGES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const old = (n: number, ko: string, who = '', pic = 'cake'): Line => {
  const say = (k: number) => `${who ? `My ${who} is` : "I'm"} ${AGES[k]} years old.`;
  const near = [n - 2, n - 1, n + 1, n + 2].filter((k) => k > 1 && k < 13);
  return {
    en: say(n), ko, pic: `${pic}#${n}`, tricks: near.map((k) => `${pic}#${k}`),
    ask: `How old ${who ? `is your ${who}` : 'are you'}?`, askKo: '몇 살이에요?', wrong: [say(near[0]), "I'm fine, thank you."],
  };
};
const TIMES = [1, 3, 7, 10, 4.5];
const time = (n: number, en: string, ko: string): Line => ({ en, ko, pic: `time#${n}`, tricks: TIMES.filter((x) => x !== n).map((x) => `time#${x}`), ask: 'What time is it?', askKo: '몇 시예요?' });
const DAYS = ['월', '수', '금', '토', '일'];
const day = (d: string, en: string): Line => ({ en: `Today is ${en}.`, ko: `오늘은 ${d}요일이에요`, pic: `day#${d}`, tricks: DAYS.filter((x) => x !== d).map((x) => `day#${x}`), ask: 'What day is it today?', askKo: '오늘은 무슨 요일이에요?' });
const sky = (en: string, ko: string, pic: string): Line => ({ en, ko, pic, ask: "How's the weather?", askKo: '날씨가 어때요?' });
const where = (thing: string, place: string, en: string, ko: string): Line => ({
  en, ko, pic: `${thing}@${place}`, tricks: PLACE_NAMES.filter((x) => x !== place).map((x) => `${thing}@${x}`), ask: `Where is my ${thing}?`, askKo: '내 물건은 어디에 있어요?',
});

/** 까닭 말하기 */
const why = (yes: boolean, thing: string, because: string, ko: string, becauseKo: string): Line => ({
  en: `I ${yes ? '' : "don't "}like ${thing} because ${because}.`, ko: `나는 ${becauseKo} ${ko} ${yes ? '좋아해요' : '좋아하지 않아요'}`,
  pic: `${thing.toLowerCase().split(' ').at(-1)}+${yes ? 'love' : 'no'}`,
  ask: `Why ${yes ? 'do' : "don't"} you like ${thing.replace('my ', 'your ')}?`, askKo: `왜 ${ko} ${yes ? '좋아해요' : '좋아하지 않아요'}?`,
});

/** 단원마다 문장 10개 */
export const TALK: Record<string, Line[]> = {
  '34-talk-hello': [
    { en: "Hello, I'm Mina.", ko: '안녕, 나는 미나야', pic: 'say-hello', ask: 'Hello! Who are you?', askKo: '안녕! 너는 누구니?', wrong: ['Good night.', 'Goodbye, Jun.'] },
    { en: 'My name is Jun.', ko: '내 이름은 준이야', pic: 'say-name', ask: "What's your name?", askKo: '이름이 뭐예요?', wrong: ['Thank you very much.', 'Good morning, Mina.'] },
    { en: 'Good morning, Mina.', ko: '좋은 아침이야, 미나야', pic: 'say-morning', ask: 'Good morning, Jun.', askKo: '좋은 아침이야, 준아', wrong: ['Good night.', "I'm so sorry."] },
    { en: 'Good night.', ko: '잘 자요', pic: 'say-night', ask: 'Good night, Mina.', askKo: '잘 자, 미나야', wrong: ['Good morning, Mina.', 'My name is Jun.'] },
    { en: 'Goodbye, Jun.', ko: '잘 가, 준아', pic: 'say-bye', ask: 'Goodbye, Mina.', askKo: '잘 가, 미나야', wrong: ['Nice to meet you.', 'Thank you very much.'] },
    { en: 'Nice to meet you.', ko: '만나서 반가워', pic: 'say-meet', ask: "Hi, I'm Jun.", askKo: '안녕, 나는 준이야', wrong: ['Goodbye, Jun.', "I'm so sorry."] },
    { en: 'Thank you very much.', ko: '정말 고마워', pic: 'say-thanks', ask: 'This is for you.', askKo: '이거 너에게 줄게', wrong: ['Good night.', 'My name is Jun.'] },
    { en: "I'm so sorry.", ko: '정말 미안해', pic: 'say-sorry' },
    { en: 'This is my friend.', ko: '이 아이는 내 친구야', pic: 'friend', ask: 'Who is this?', askKo: '이 아이는 누구야?', wrong: ['Good morning, Mina.', 'Goodbye, Jun.'] },
    { en: "I'm fine, thank you.", ko: '잘 지내, 고마워', pic: 'good', ask: 'How are you?', askKo: '어떻게 지내?', wrong: ['My name is Jun.', 'Goodbye, Jun.'] },
  ],
  '34-talk-what': [
    what('This is a book.', '이것은 책이에요', 'book'),
    what("It's a pencil.", '연필이에요', 'pencil'),
    what('This is my bag.', '이것은 내 가방이에요', 'bag'),
    what("It's a clock.", '시계예요', 'clock'),
    what("It's an umbrella.", '우산이에요', 'umbrella'),
    what("It's an egg.", '달걀이에요', 'egg'),
    what('This is a robot.', '이것은 로봇이에요', 'robot'),
    what("It's an apple.", '사과예요', 'apple'),
    what('This is my doll.', '이것은 내 인형이에요', 'doll'),
    what("It's a key.", '열쇠예요', 'key'),
  ],
  '34-talk-like': [
    like(true, 'apples', 'apple', '사과를', "It's an apple."),
    like(true, 'bananas', 'banana', '바나나를', 'Good morning.'),
    like(true, 'dogs', 'dog', '개를', "It's a dog."),
    like(true, 'cats', 'cat', '고양이를', 'My name is Jun.'),
    like(true, 'pizza', 'pizza', '피자를', "It's a pizza."),
    like(true, 'soccer', 'soccer', '축구를', 'This is a ball.'),
    like(false, 'milk', 'milk', '우유를', 'Good night.'),
    like(false, 'carrots', 'carrot', '당근을', "It's a carrot."),
    like(false, 'tomatoes', 'tomato', '토마토를', "It's a tomato."),
    like(false, 'bees', 'bee', '벌을', 'Thank you.'),
  ],
  '34-talk-count': [
    count(1, 'bag', '가방 한 개를'),
    count(1, 'robot', '로봇 한 개를'),
    count(2, 'pencil', '연필 두 자루를'),
    count(2, 'cap', '야구 모자 두 개를'),
    count(3, 'book', '책 세 권을'),
    count(3, 'cup', '컵 세 개를'),
    count(4, 'ball', '공 네 개를'),
    count(5, 'egg', '달걀 다섯 개를'),
    count(5, 'button', '단추 다섯 개를'),
    count(6, 'crayon', '크레용 여섯 자루를'),
  ],
  '34-talk-can': [
    can(true, 'swim', 'swim', '수영할', '수영할 수 있어요', '', 'I like fish.'),
    can(true, 'jump', 'jump', '높이 뛸', '뛸 수 있어요', '', "I'm fine, thank you."),
    can(true, 'run fast', 'run', '빨리 달릴', '빨리 달릴 수 있어요', '', 'Goodbye.'),
    can(true, 'sing', 'sing', '노래할', '노래할 수 있어요', '', 'This is my friend.'),
    can(true, 'dance', 'dance', '춤출', '춤출 수 있어요', '', "It's a doll."),
    can(true, 'play the piano', 'piano', '피아노를 칠', '피아노를 칠 수 있어요', '', "It's a piano."),
    can(false, 'skate', 'skate', '스케이트를 탈', '', '스케이트를 탈 수 없어요', 'Good night.'),
    can(false, 'ski', 'ski', '스키를 탈', '', '스키를 탈 수 없어요', 'My name is Jun.'),
    can(false, 'play the violin', 'violin', '바이올린을 켤', '', '바이올린을 켤 수 없어요', "It's a violin."),
    can(false, 'drive', 'drive', '운전할', '', '운전할 수 없어요', "It's a car."),
  ],
  '34-talk-do': [
    { en: 'Open the door.', ko: '문을 여세요', pic: 'do-open' },
    { en: 'Close the window.', ko: '창문을 닫으세요', pic: 'do-close' },
    { en: 'Sit down, please.', ko: '앉아 주세요', pic: 'sit' },
    { en: 'Stand up, please.', ko: '일어서 주세요', pic: 'stand' },
    { en: 'Open your book.', ko: '책을 펴세요', pic: 'book' },
    { en: 'Listen to me.', ko: '내 말을 들어 보세요', pic: 'do-listen' },
    { en: 'Wash your hands.', ko: '손을 씻으세요', pic: 'do-wash' },
    { en: 'Be quiet, please.', ko: '조용히 해 주세요', pic: 'quiet' },
    { en: 'Come here, please.', ko: '이리 와 주세요', pic: 'do-come' },
    { en: "Don't run.", ko: '뛰지 마세요', pic: 'run+no' },
  ],
  '34-talk-family': [
    { en: 'This is my family.', ko: '우리 가족이에요', pic: 'family', ask: 'Who are they?', askKo: '이분들은 누구예요?', wrong: ['He is my father.', 'She is my sister.'] },
    kin(false, 'He is my father.', '우리 아버지예요', 'father'),
    kin(true, 'She is my mother.', '우리 어머니예요', 'mother'),
    kin(false, 'He is my brother.', '내 남자 형제예요', 'brother'),
    kin(true, 'She is my sister.', '내 여자 형제예요', 'sister'),
    kin(false, 'He is my grandfather.', '우리 할아버지예요', 'grandfather'),
    kin(true, 'She is a teacher.', '그분은 선생님이에요', 'teacher'),
    kin(true, 'She is a doctor.', '그분은 의사예요', 'doctor'),
    kin(false, 'He is a cook.', '그분은 요리사예요', 'cook'),
    kin(false, 'He is a pilot.', '그분은 조종사예요', 'pilot'),
  ],
  '34-talk-feel': [
    feel(true, 'happy', '나는 아주 행복해요', "I'm very happy.", "I'm not happy.", 'Good morning.'),
    feel(true, 'sad', '나는 아주 슬퍼요', "I'm very sad.", "I'm not sad.", 'My name is Jun.'),
    feel(true, 'tired', '나는 아주 피곤해요', "I'm very tired.", "I'm not tired.", 'Nice to meet you.'),
    feel(true, 'busy', '나는 오늘 바빠요', "I'm busy today.", "I'm not busy.", "It's a book."),
    feel(true, 'sick', '나는 오늘 아파요', "I'm sick today.", "I'm not sick.", 'Goodbye, Jun.'),
    feel(true, 'afraid', '나는 아주 무서워요', "I'm very afraid.", "I'm not afraid.", 'I like dogs.'),
    feel(false, 'sad', '나는 슬프지 않아요', "I'm not sad.", "I'm very sad.", 'Good night.'),
    feel(false, 'tired', '나는 피곤하지 않아요', "I'm not tired.", "I'm very tired.", 'I can swim.'),
    feel(false, 'sick', '나는 아프지 않아요', "I'm not sick.", "I'm sick today.", 'I have two pencils.'),
    feel(false, 'afraid', '나는 무섭지 않아요', "I'm not afraid.", "I'm very afraid.", 'This is my friend.'),
  ],
  '34-talk-age': [
    old(7, '나는 일곱 살이에요'),
    old(8, '나는 여덟 살이에요'),
    old(9, '나는 아홉 살이에요'),
    old(10, '나는 열 살이에요'),
    old(11, '나는 열한 살이에요'),
    old(12, '나는 열두 살이에요'),
    old(5, '내 남동생은 다섯 살이에요', 'brother', 'brother'),
    old(6, '내 여동생은 여섯 살이에요', 'sister', 'sister'),
    old(3, '내 고양이는 세 살이에요', 'cat', 'cat'),
    old(4, '내 개는 네 살이에요', 'dog', 'dog'),
  ],
  '34-talk-time': [
    time(1, "It's one o'clock.", '한 시예요'),
    time(3, "It's three o'clock.", '세 시예요'),
    time(7, "It's seven o'clock.", '일곱 시예요'),
    time(10, "It's ten o'clock.", '열 시예요'),
    time(4.5, "It's half past four.", '네 시 반이에요'),
    day('월', 'Monday'),
    day('수', 'Wednesday'),
    day('금', 'Friday'),
    day('토', 'Saturday'),
    day('일', 'Sunday'),
  ],
  '34-talk-weather': [
    sky("It's sunny today.", '오늘은 해가 나요', 'sun'),
    sky("It's cloudy today.", '오늘은 흐려요', 'cloud'),
    sky("It's windy today.", '오늘은 바람이 불어요', 'wind'),
    sky("It's raining now.", '지금 비가 와요', 'rain'),
    sky("It's snowing now.", '지금 눈이 와요', 'snow'),
    sky("It's very hot today.", '오늘은 아주 더워요', 'hot'),
    sky("It's very cold today.", '오늘은 아주 추워요', 'cold'),
    { en: "It's warm in spring.", ko: '봄에는 따뜻해요', pic: 'spring' },
    { en: "It's cool in fall.", ko: '가을에는 시원해요', pic: 'fall' },
    { en: "It's cold in winter.", ko: '겨울에는 추워요', pic: 'winter' },
  ],
  '34-talk-where': [
    where('cap', 'on-table', "It's on the table.", '탁자 위에 있어요'),
    where('ball', 'under-table', "It's under the table.", '탁자 아래에 있어요'),
    where('cat', 'on-chair', "It's on the chair.", '의자 위에 있어요'),
    where('dog', 'under-chair', "It's under the chair.", '의자 아래에 있어요'),
    where('book', 'on-bed', "It's on the bed.", '침대 위에 있어요'),
    where('sock', 'under-bed', "It's under the bed.", '침대 아래에 있어요'),
    where('doll', 'in-box', "It's in the box.", '상자 안에 있어요'),
    where('robot', 'on-box', "It's on the box.", '상자 위에 있어요'),
    where('apple', 'in-basket', "It's in the basket.", '바구니 안에 있어요'),
    where('umbrella', 'by-door', "It's by the door.", '문 옆에 있어요'),
  ],
  '56-talk-day': [
    { en: 'I wake up at seven.', ko: '나는 일곱 시에 일어나요', pic: 'wake', ask: 'What time do you wake up?', askKo: '몇 시에 일어나요?', wrong: ['I wake up at school.', 'I go to bed at ten.'] },
    { en: 'I eat breakfast at eight.', ko: '나는 여덟 시에 아침을 먹어요', pic: 'breakfast', ask: 'When do you eat breakfast?', askKo: '언제 아침을 먹어요?', wrong: ['I eat dinner at seven.', 'I eat bread and eggs.'] },
    { en: 'I walk to school every day.', ko: '나는 날마다 학교에 걸어가요', pic: 'walk', ask: 'How do you go to school?', askKo: '학교에 어떻게 가요?', wrong: ['I go to school at eight.', 'I like my school.'] },
    { en: 'I have lunch at school.', ko: '나는 학교에서 점심을 먹어요', pic: 'lunch', ask: 'Where do you have lunch?', askKo: '어디에서 점심을 먹어요?', wrong: ['I have lunch at twelve.', 'I have dinner at home.'] },
    { en: 'I play soccer after school.', ko: '나는 학교가 끝나고 축구를 해요', pic: 'soccer', ask: 'What do you do after school?', askKo: '학교가 끝나고 무엇을 해요?', wrong: ['I wake up early.', 'I play soccer with Jun.'] },
    { en: 'I do my homework at five.', ko: '나는 다섯 시에 숙제를 해요', pic: 'homework', ask: 'When do you do your homework?', askKo: '언제 숙제를 해요?', wrong: ['I do my homework at home.', 'I have dinner at six.'] },
    { en: 'My father cooks dinner.', ko: '우리 아버지가 저녁을 요리해요', pic: 'dinner', ask: 'Who cooks dinner?', askKo: '누가 저녁을 요리해요?', wrong: ['We eat dinner at seven.', 'My mother is a teacher.'] },
    { en: 'I read books in the evening.', ko: '나는 저녁에 책을 읽어요', pic: 'read', ask: 'What do you do in the evening?', askKo: '저녁에 무엇을 해요?', wrong: ['I eat breakfast at eight.', 'It is a good book.'] },
    { en: 'I always wash my hands.', ko: '나는 언제나 손을 씻어요', pic: 'do-wash' },
    { en: 'I go to bed at ten.', ko: '나는 열 시에 자요', pic: 'sleep', ask: 'What time do you go to bed?', askKo: '몇 시에 자요?', wrong: ['I wake up at seven.', 'I am very tired.'] },
  ],
  '56-talk-way': [
    { en: 'Go straight.', ko: '곧장 가세요', pic: 'way-straight', ask: 'How can I get to the school?', askKo: '학교에 어떻게 가요?', wrong: ["It's very old.", 'Turn left.'] },
    { en: 'Go straight and turn left.', ko: '곧장 가다가 왼쪽으로 도세요', pic: 'way-left', tricks: ['way-right'], ask: 'Where is the bank?', askKo: '은행이 어디에 있어요?', wrong: ['Go straight and turn right.', "It's a big bank."] },
    { en: 'Turn right at the corner.', ko: '모퉁이에서 오른쪽으로 도세요', pic: 'way-right', tricks: ['way-left'], ask: 'How can I get to the park?', askKo: '공원에 어떻게 가요?', wrong: ['Turn left at the corner.', 'I like the park.'] },
    { en: 'Cross the street.', ko: '길을 건너세요', pic: 'way-cross', ask: 'How can I get to the hospital?', askKo: '병원에 어떻게 가요?', wrong: ["I'm sick.", 'Turn left.'] },
    { en: "It's on your left.", ko: '당신의 왼쪽에 있어요', pic: 'on-left', tricks: ['on-right'], ask: 'Where is the zoo?', askKo: '동물원이 어디에 있어요?', wrong: ["It's on your right.", 'I like animals.'] },
    { en: "It's on your right.", ko: '당신의 오른쪽에 있어요', pic: 'on-right', tricks: ['on-left'], ask: 'Where is the market?', askKo: '시장이 어디에 있어요?', wrong: ["It's on your left.", 'I like apples.'] },
    { en: "It's next to the school.", ko: '학교 옆에 있어요', pic: 'next-to', ask: 'Where is the library?', askKo: '도서관이 어디에 있어요?', wrong: ["It's behind the school.", 'I read books.'] },
    { en: "It's behind the church.", ko: '교회 뒤에 있어요', pic: 'behind-it', ask: 'Where is the hospital?', askKo: '병원이 어디에 있어요?', wrong: ["It's in front of the church.", 'He is a doctor.'] },
    { en: "It's between the bank and the office.", ko: '은행과 사무실 사이에 있어요', pic: 'in-middle', ask: 'Where is the restaurant?', askKo: '식당이 어디에 있어요?', wrong: ["It's behind the bank.", 'I like pizza.'] },
    { en: 'You can take the subway.', ko: '지하철을 타면 돼요', pic: 'subway', ask: 'How can I go to the city?', askKo: '도시에 어떻게 가요?', wrong: ['You can take the bus.', "It's a big city."] },
  ],
  '56-talk-now': [
    { en: "I'm reading a book.", ko: '나는 책을 읽고 있어요', pic: 'read', ask: 'What are you doing?', askKo: '무엇을 하고 있어요?', wrong: ["I'm singing a song.", 'I like books.'] },
    { en: "I'm watching a movie.", ko: '나는 영화를 보고 있어요', pic: 'movie', ask: 'What are you doing?', askKo: '무엇을 하고 있어요?', wrong: ["I'm reading a book.", 'I have a ticket.'] },
    { en: "I'm doing my homework.", ko: '나는 숙제를 하고 있어요', pic: 'homework', ask: 'What are you doing?', askKo: '무엇을 하고 있어요?', wrong: ["I'm watching a movie.", 'I go to school.'] },
    { en: "He's sleeping now.", ko: '그는 지금 자고 있어요', pic: 'sleep', ask: 'What is he doing?', askKo: '그는 무엇을 하고 있어요?', wrong: ["He's cooking dinner.", "He's my brother."] },
    { en: "He's cooking dinner.", ko: '그는 저녁을 요리하고 있어요', pic: 'cook', ask: 'What is he doing?', askKo: '그는 무엇을 하고 있어요?', wrong: ["He's sleeping now.", "He's very tall."] },
    { en: "She's drinking water.", ko: '그녀는 물을 마시고 있어요', pic: 'drink', ask: 'What is she doing?', askKo: '그녀는 무엇을 하고 있어요?', wrong: ["She's painting a picture.", "She's my sister."] },
    { en: "She's painting a picture.", ko: '그녀는 그림을 그리고 있어요', pic: 'now-paint', ask: 'What is she doing?', askKo: '그녀는 무엇을 하고 있어요?', wrong: ["She's drinking water.", "She's happy."] },
    { en: "They're playing soccer.", ko: '그들은 축구를 하고 있어요', pic: 'now-soccer', ask: 'What are they doing?', askKo: '그들은 무엇을 하고 있어요?', wrong: ["They're singing a song.", "They're my friends."] },
    { en: "We're singing a song.", ko: '우리는 노래를 부르고 있어요', pic: 'now-sing', ask: 'What are you doing?', askKo: '여러분은 무엇을 하고 있어요?', wrong: ["We're playing soccer.", "We're good friends."] },
    { en: "We're hiking now.", ko: '우리는 지금 산길을 걷고 있어요', pic: 'hike', ask: 'What are you doing?', askKo: '여러분은 무엇을 하고 있어요?', wrong: ["We're singing a song.", 'We like the mountain.'] },
  ],
  '56-talk-shop': [
    { en: "It's five hundred won.", ko: '오백 원이에요', pic: 'shop-pencil', ask: 'How much is this pencil?', askKo: '이 연필은 얼마예요?', wrong: ["It's a long pencil.", "It's five o'clock."] },
    { en: "It's three thousand won.", ko: '삼천 원이에요', pic: 'shop-cap', ask: 'How much is this cap?', askKo: '이 모자는 얼마예요?', wrong: ["It's a blue cap.", "It's ten thousand won."] },
    { en: "They're ten thousand won.", ko: '만 원이에요', pic: 'shop-shoes', ask: 'How much are these shoes?', askKo: '이 신발은 얼마예요?', wrong: ["They're red shoes.", "They're three thousand won."] },
    { en: "It's size twelve.", ko: '12 치수예요', pic: 'shop-size', ask: 'What size is this shirt?', askKo: '이 셔츠는 치수가 어떻게 돼요?', wrong: ["It's a blue shirt.", "It's twelve o'clock."] },
    { en: 'Yes, I want a blue bag.', ko: '네, 파란 가방을 사고 싶어요', pic: 'shop-bag', ask: 'May I help you?', askKo: '무엇을 도와드릴까요?', wrong: ['Yes, I can help you.', "No, it isn't a bag."] },
    { en: 'Yes, you can.', ko: '네, 그럼요', pic: 'shop-try', ask: 'Can I wear this hat?', askKo: '이 모자를 써 봐도 돼요?', wrong: ["Yes, it's my hat.", "It's three thousand won."] },
    { en: 'I want the red one.', ko: '빨간 것을 살래요', pic: 'shop-red', ask: 'Which one do you want?', askKo: '어느 것을 살래요?', wrong: ['I want the blue one.', "It's raining."] },
    { en: "It's too big for me.", ko: '나에게 너무 커요', pic: 'shop-big', ask: 'How is the coat?', askKo: '외투가 어때요?', wrong: ["It's too small for me.", "It's very cold."] },
    { en: 'I need a present for my mother.', ko: '어머니께 드릴 선물이 필요해요', pic: 'shop-gift', ask: 'What do you need?', askKo: '무엇이 필요해요?', wrong: ['My mother is a teacher.', 'I need a present for my dog.'] },
    { en: 'Yes, here you are.', ko: '네, 여기 있어요', pic: 'shop-pay', ask: 'Do you have money?', askKo: '돈이 있어요?', wrong: ['Yes, I like it.', "No, I can't swim."] },
  ],
  '56-talk-past': [
    { en: 'I visited my aunt.', ko: '나는 이모를 찾아갔어요', pic: 'past-aunt', ask: 'What did you do yesterday?', askKo: '어제 무엇을 했어요?', wrong: ['I visit my aunt every week.', 'She is my aunt.'] },
    { en: 'I went fishing.', ko: '나는 낚시하러 갔어요', pic: 'past-fish', ask: 'What did you do last weekend?', askKo: '지난 주말에 무엇을 했어요?', wrong: ['I like fish.', 'I went to bed.'] },
    { en: 'We made a cake.', ko: '우리는 케이크를 만들었어요', pic: 'past-cake', ask: 'What did you do last Sunday?', askKo: '지난 일요일에 무엇을 했어요?', wrong: ["It's a big cake.", 'We made a robot.'] },
    { en: 'I watched a movie.', ko: '나는 영화를 봤어요', pic: 'movie', ask: 'What did you do last night?', askKo: '어젯밤에 무엇을 했어요?', wrong: ["I'm watching a movie now.", 'I watched the birds.'] },
    { en: 'I went to the beach.', ko: '나는 바닷가에 갔어요', pic: 'beach', ask: 'Where did you go last summer?', askKo: '지난여름에 어디에 갔어요?', wrong: ['I went to the mountain.', 'I go to school every day.'] },
    { en: 'We played baseball.', ko: '우리는 야구를 했어요', pic: 'baseball', ask: 'What did you play yesterday?', askKo: '어제 무슨 놀이를 했어요?', wrong: ['We played the piano.', 'We can play baseball.'] },
    { en: 'I ate pizza for lunch.', ko: '나는 점심으로 피자를 먹었어요', pic: 'pizza', ask: 'What did you eat for lunch?', askKo: '점심으로 무엇을 먹었어요?', wrong: ['I ate salad for lunch.', 'I like lunch time.'] },
    { en: 'I cleaned my room.', ko: '나는 내 방을 청소했어요', pic: 'past-clean', ask: 'What did you do this morning?', askKo: '오늘 아침에 무엇을 했어요?', wrong: ['My room is small.', 'I cleaned the car.'] },
    { en: 'I was sick yesterday.', ko: '나는 어제 아팠어요', pic: 'sick', ask: 'Why did you stay home?', askKo: '왜 집에 있었어요?', wrong: ['I was at school.', "I'm fine now."] },
    { en: 'My trip was great.', ko: '여행이 아주 좋았어요', pic: 'trip', ask: 'How was your trip?', askKo: '여행은 어땠어요?', wrong: ["It's a red bag.", 'I will go next week.'] },
  ],
  '56-talk-sick': [
    { en: 'I have a cold.', ko: '나는 감기에 걸렸어요', pic: 'sick-cold', ask: "What's wrong?", askKo: '어디가 아파요?', wrong: ["I'm very happy.", 'I have a dog.'] },
    { en: 'My tooth hurts.', ko: '나는 이가 아파요', pic: 'sick-tooth', ask: "What's wrong?", askKo: '어디가 아파요?', wrong: ['My leg hurts.', 'I like candy.'] },
    { en: 'My leg hurts.', ko: '나는 다리가 아파요', pic: 'sick-leg', ask: "What's wrong?", askKo: '어디가 아파요?', wrong: ['My tooth hurts.', 'I can run fast.'] },
    { en: 'My head is very hot.', ko: '나는 머리가 아주 뜨거워요', pic: 'sick-hot', ask: "What's wrong?", askKo: '어디가 아파요?', wrong: ['My hands are clean.', "It's a hot day."] },
    { en: 'I cut my finger.', ko: '나는 손가락을 베었어요', pic: 'sick-finger', ask: "What's wrong with your hand?", askKo: '손이 왜 그래요?', wrong: ['I washed my hands.', 'I cut the cake.'] },
    { en: 'You should see a doctor.', ko: '의사에게 가 보는 게 좋겠어요', pic: 'doctor', ask: "I'm very sick.", askKo: '나는 많이 아파요', wrong: ['You should play soccer.', 'You are a doctor.'] },
    { en: 'You should drink warm water.', ko: '따뜻한 물을 마시는 게 좋겠어요', pic: 'drink', ask: 'I have a cold.', askKo: '나는 감기에 걸렸어요', wrong: ['You should eat ice cream.', 'You should swim in the sea.'] },
    { en: 'You should go to bed early.', ko: '일찍 자는 게 좋겠어요', pic: 'sleep', ask: "I'm very tired.", askKo: '나는 아주 피곤해요', wrong: ['You should play all night.', 'You should run fast.'] },
    { en: 'I feel great now.', ko: '이제 아주 좋아요', pic: 'happy', ask: 'How do you feel now?', askKo: '지금은 몸이 어때요?', wrong: ['I was sick yesterday.', 'I have a cold.'] },
    { en: 'I exercise every day.', ko: '나는 날마다 운동해요', pic: 'exercise', ask: 'How do you stay strong?', askKo: '어떻게 튼튼하게 지내요?', wrong: ['I eat candy every day.', 'I watch TV all day.'] },
  ],
  '56-talk-dream': [
    { en: 'I want to be a pilot.', ko: '나는 조종사가 되고 싶어요', pic: 'pilot', ask: 'What do you want to be?', askKo: '무엇이 되고 싶어요?', wrong: ['I want to go home.', "I'm twelve years old."] },
    { en: 'I want to be a singer.', ko: '나는 가수가 되고 싶어요', pic: 'singer', ask: 'What do you want to be?', askKo: '무엇이 되고 싶어요?', wrong: ['I want some water.', 'This song is long.'] },
    { en: 'I want to be a scientist.', ko: '나는 과학자가 되고 싶어요', pic: 'scientist', ask: 'What do you want to be?', askKo: '무엇이 되고 싶어요?', wrong: ['I have a science book.', "It's Monday today."] },
    { en: 'I want to be a baker.', ko: '나는 제빵사가 되고 싶어요', pic: 'baker', ask: 'What do you want to be?', askKo: '무엇이 되고 싶어요?', wrong: ['I want to sleep now.', 'The bread is five thousand won.'] },
    { en: 'She wants to be a doctor.', ko: '그녀는 의사가 되고 싶어 해요', pic: 'doctor', ask: 'What does Mina want to be?', askKo: '미나는 무엇이 되고 싶어 해요?', wrong: ['She is very sick.', 'She wants a new bag.'] },
    { en: 'I want to help sick people.', ko: '아픈 사람들을 돕고 싶어서요', pic: 'nurse', ask: 'Why do you want to be a nurse?', askKo: '왜 간호사가 되고 싶어요?', wrong: ['I was sick yesterday.', "I don't like people."] },
    { en: 'I love to draw pictures.', ko: '그림 그리는 것을 정말 좋아해서요', pic: 'painter', ask: 'Why do you want to be a painter?', askKo: '왜 화가가 되고 싶어요?', wrong: ["I can't draw well.", 'The picture is on the wall.'] },
    { en: 'My dream is to go to space.', ko: '내 꿈은 우주에 가는 거예요', pic: 'space', ask: 'What is your dream?', askKo: '꿈이 뭐예요?', wrong: ['I go to bed at nine.', 'My room is small.'] },
    { en: "I'm good at soccer.", ko: '나는 축구를 잘해요', pic: 'player', ask: 'What are you good at?', askKo: '무엇을 잘해요?', wrong: ["I'm at the bank.", "I'm good, thank you."] },
    { en: 'You can do it!', ko: '당신은 할 수 있어요!', pic: 'dancer', ask: 'I want to be a great dancer.', askKo: '나는 훌륭한 무용수가 되고 싶어요', wrong: ["You can't dance.", 'You should be quiet.'] },
  ],
  '56-talk-why': [
    why(true, 'music', "it's fun", '음악을', '재미있어서'),
    why(true, 'art', 'I like colors', '미술을', '색깔을 좋아해서'),
    why(true, 'science', 'I love robots', '과학을', '로봇을 아주 좋아해서'),
    why(true, 'math', "I'm good at it", '수학을', '잘해서'),
    why(true, 'history', 'I like old things', '역사를', '오래된 것을 좋아해서'),
    why(true, 'English', 'I want to travel', '영어를', '여행하고 싶어서'),
    why(true, 'the library', "it's quiet", '도서관을', '조용해서'),
    why(true, 'my school', 'I have many friends', '우리 학교를', '친구가 많아서'),
    why(false, 'math', "it's difficult", '수학을', '어려워서'),
    why(false, 'art', "I can't draw well", '미술을', '그림을 잘 못 그려서'),
  ],
};

export const TALK_HOW: Record<string, string> = {
  '56-talk-day': '날마다 하는 일을 묻고 답하는 말이에요. at 뒤에는 시각이 와요.',
  '56-talk-way': '길을 묻고 알려 주는 말이에요. 그림의 화살표를 따라가며 말해요.',
  '56-talk-now': '지금 하고 있는 일을 묻고 답하는 말이에요. 하는 일 뒤에 ing를 붙여요.',
  '56-talk-shop': '가게에서 값과 크기를 묻고 물건을 사는 말이에요. 하나면 How much is, 여럿이면 How much are로 물어요.',
  '56-talk-past': '지난 일을 묻고 답하는 말이에요. visited, played처럼 ed를 붙이거나 went, made처럼 모양이 바뀌어요.',
  '56-talk-sick': '아픈 곳을 묻고 답하고, 도움이 되는 말을 해 줘요. should 뒤에 하면 좋은 일을 말해요.',
  '56-talk-dream': '되고 싶은 것과 그 까닭을 묻고 답하는 말이에요. want to be 뒤에 직업을 말해요.',
  '56-talk-why': '좋아하는 과목과 그 까닭을 묻고 답하는 말이에요. because 뒤에 까닭을 말해요.',
  '34-talk-hello': '만나고 헤어질 때 하는 말이에요.',
  '34-talk-what': '무엇인지 묻고 답하는 말이에요.',
  '34-talk-like': '좋아하는 것을 묻고 답하는 말이에요. 하트는 좋아하는 것, 엑스는 좋아하지 않는 것이에요.',
  '34-talk-count': '몇 개인지 묻고 답하는 말이에요.',
  '34-talk-can': '할 수 있는 것을 묻고 답하는 말이에요. 동그라미는 할 수 있는 것, 엑스는 할 수 없는 것이에요.',
  '34-talk-do': '행동을 부탁하거나 시키는 말이에요. please를 붙이면 더 공손해요.',
  '34-talk-family': '가족과 다른 사람을 소개하는 말이에요. 남자는 he, 여자는 she라고 해요.',
  '34-talk-feel': '기분을 묻고 답하는 말이에요. 엑스는 그렇지 않다는 표시예요.',
  '34-talk-age': '나이를 묻고 답하는 말이에요.',
  '34-talk-time': '시각과 요일을 묻고 답하는 말이에요.',
  '34-talk-weather': '날씨를 묻고 답하는 말이에요.',
  '34-talk-where': '물건이 어디에 있는지 묻고 답하는 말이에요. on은 위, under는 아래, in은 안, by는 옆이에요.',
};

/** 카드에 보여 주고 읽어 줄 대답. Yes나 No로 답할 때는 배우는 문장도 이어서 말해요 */
export const answerOf = (l: Line): string => (l.reply ? `${l.reply} ${l.en}` : l.en);

/** 헷갈리는 그림 짝(손을 흔드는 두 그림, 추운 날과 눈 오는 날)이에요. 한 문제에 함께 내지 않아요 */
const NEAR = [['sick-cold', 'sick-hot'], ['sick-cold', 'drink'], ['trip', 'beach'], ['way-straight', 'way-left'], ['way-straight', 'way-right'], ['way-left', 'on-left'], ['way-right', 'on-right'], ['say-hello', 'say-bye'], ['say-hello', 'say-name'], ['say-hello', 'say-morning'],
  ['cold', 'winter'], ['snow', 'winter'], ['snow', 'cold'], ['sun', 'hot'], ['rain', 'cloud'], ['happy', 'sad+no'], ['family', 'father'], ['family', 'mother'], ['family', 'brother'], ['family', 'sister']];
const near = (a: string, b: string) => NEAR.some((x) => x.includes(a) && x.includes(b));

/** 문장을 듣고 고를 그림 네 장. 같은 물건에 개수나 표시만 다른 그림을 꼭 넣어서 문장을 끝까지 듣게 해요 */
export function picturesFor(id: string, l: Line): string[] {
  const list = TALK[id];
  if (l.tricks) {
    const more = shuffle(list.filter((x) => x !== l && !l.tricks!.includes(x.pic) && !near(x.pic, l.pic))).map((x) => x.pic);
    return shuffle([l.pic, ...[...shuffle(l.tricks), ...more].slice(0, 3)]);
  }
  const [thing, mark] = l.pic.split(/[+*]/);
  const others = shuffle(list.filter((x) => x !== l && !near(x.pic, l.pic) && x.pic.split(/[+*]/)[0] !== thing)).map((x) => x.pic);
  if (l.pic.includes('*')) {
    const n = Number(mark);
    const more = shuffle([1, 2, 3, 4, 5, 6].filter((k) => k !== n)).slice(0, 2).map((k) => `${thing}*${k}`);
    return shuffle([l.pic, ...more, `${others[0].split('*')[0]}*${n}`]);
  }
  if (l.pic.includes('+') && id !== '34-talk-do') {
    const yes = ['34-talk-like', '56-talk-why'].includes(id) ? 'love' : 'yes';
    const [a, b] = others.map((x) => x.split('+')[0]);
    return shuffle([l.pic, `${thing}+${mark === 'no' ? yes : 'no'}`, `${a}+${mark}`, `${b}+${mark === 'no' ? yes : 'no'}`]);
  }
  return shuffle([l.pic, ...others.slice(0, 3)]);
}

/** 그림에 맞는 문장 하나와 맞지 않는 문장 두 개 */
export function statementsFor(id: string, l: Line): string[] {
  const others = shuffle(TALK[id].filter((x) => x !== l && !near(x.pic, l.pic))).map((x) => x.en);
  if (id === '34-talk-like') return shuffle([l.en, l.en.includes("don't") ? l.en.replace("don't ", '') : l.en.replace('I ', "I don't "), others[0]]);
  if (id === '34-talk-can') return shuffle([l.en, l.en.includes("can't") ? l.en.replace("can't", 'can') : l.en.replace('can', "can't"), others[0]]);
  if (l.not) return shuffle([l.en, l.not, others.find((x) => x !== l.not)!]);
  if (id === '34-talk-count' || id === '34-talk-age') return shuffle([l.en, l.wrong![0], others.find((x) => x !== l.wrong![0])!]);
  return shuffle([l.en, others[0], others[1]]);
}

/** 대화의 대답 세 개 (맞는 대답 하나) */
export function repliesFor(id: string, l: Line): string[] {
  const right = l.reply ?? l.en;
  const wrong = l.wrong ?? shuffle(TALK[id].filter((x) => x !== l)).slice(0, 2).map((x) => x.en);
  return shuffle([right, ...wrong]);
}

/** 낱말이 셋이 넘어야 문장 만들기 문제가 돼요 */
export const buildable = (l: Line) => l.en.split(' ').length >= 3;

export function mixWords(en: string): string[] {
  const right = en.split(' ');
  let mixed = shuffle(right);
  while (mixed.join(' ') === en) mixed = shuffle(right);
  return mixed;
}

/** 한 판: 듣고 그림 고르기 4문제, 알맞은 대답(문장) 고르기 3문제, 낱말을 놓아 문장 만들기 3문제. 문장 10개가 한 번씩 나와요. */
export function talkRound(id: string): Question[] {
  const all = shuffle(TALK[id]);
  const build = all.filter(buildable).slice(0, 3);
  const rest = all.filter((l) => !build.includes(l));
  // 건네는 말이 없는 문장은 듣기에 먼저 써요
  const speak = [...rest].sort((a, b) => Number(!a.ask) - Number(!b.ask)).slice(0, 3);
  const hear = rest.filter((l) => !speak.includes(l));
  return [
    ...hear.map((l): Question => ({ ask: '잘 듣고 그림을 골라요', say: l.en, word: l.en, ko: l.ko, pictures: true, answer: l.pic, choices: picturesFor(id, l) })),
    ...speak.map((l): Question => {
      const q = { show: l.pic, showPicture: true, ko: l.ko, answer: l.reply ?? l.en, choices: repliesFor(id, l) };
      return l.ask
        ? { ...q, ask: '잘 듣고 알맞은 대답을 골라요', say: l.ask, listen: true, word: answerOf(l), after: answerOf(l) }
        : { ...q, ask: '그림에 맞는 문장을 골라요', say: l.en };
    }),
    ...build.map((l): Question => ({
      ask: '낱말을 차례로 놓아 문장을 만들어요', say: l.en, show: l.pic, showPicture: true, listen: true, ko: l.ko, answer: l.en, choices: [], tiles: mixWords(l.en),
    })),
  ];
}
