// 1you 영어교실의 단원 목록이에요. 순서는 화면에 나오는 순서예요.
// - id는 진도 저장에 쓰여요. 한번 정한 id는 바꾸지 않아요.
// - 줄 끝에 'ready'를 넣은 단원만 열려요(고르기 단원은 rounds.ts에도 문제를 연결해요). 없으면 "곧 나와요"로 보여요.
// - en은 카드에 보이는 영어예요. 낱말은 english-plan/words.txt에서 골라요.

export type Grade = '34' | '56';
export type Strand = 'sound' | 'word' | 'talk' | 'text';

export interface Unit {
  id: string;
  grade: Grade;
  strand: Strand;
  title: string;
  en: string;
  ready?: boolean;
}

export const GRADES: { id: Grade; name: string; note: string }[] = [
  { id: '34', name: '3~4학년', note: '영어를 처음 만나요' },
  { id: '56', name: '5~6학년', note: '영어로 이야기해요' },
];

export const STRANDS: { id: Strand; name: string; note: Record<Grade, string> }[] = [
  { id: 'sound', name: '소리와 글자', note: { '34': '알파벳과 소리를 익혀요', '56': '자연스럽게 읽고 바르게 써요' } },
  { id: 'word', name: '낱말', note: { '34': '내 주변의 낱말을 모아요', '56': '생활 속 낱말을 넓혀요' } },
  { id: 'talk', name: '표현', note: { '34': '짧은 문장으로 말해요', '56': '묻고 답하며 이야기해요' } },
  { id: 'text', name: '글', note: { '34': '찬트와 그림 이야기를 즐겨요', '56': '짧은 글을 읽고 써요' } },
];

const make = (grade: Grade, strand: Strand, rows: [string, string, string, 'ready'?][]): Unit[] =>
  rows.map(([key, title, en, open]) => ({ id: `${grade}-${strand}-${key}`, grade, strand, title, en, ready: !!open }));

export const UNITS: Unit[] = [
  ...make('34', 'sound', [
    ['abc', '알파벳 이름 듣고 찾기', 'A B C', 'ready'],
    ['pair', '대문자와 소문자 짝 찾기', 'A a  B b', 'ready'],
    ['trace', '알파벳 따라 쓰기', 'a b c', 'ready'],
    ['first1', '첫소리 1', 'bag, cat, dog', 'ready'],
    ['first2', '첫소리 2', 'jam, king, leg', 'ready'],
    ['first3', '첫소리 3', 'red, sun, tape', 'ready'],
    ['mid1', '가운데 소리 a, e', 'cat, bed, map', 'ready'],
    ['mid2', '가운데 소리 i, o, u', 'pig, box, cup', 'ready'],
    ['end', '끝소리가 같은 낱말', 'cat, hat, bat', 'ready'],
    ['blend', '함께 나는 소리 sh, ch, th', 'ship, chair, three', 'ready'],
  ]),
  ...make('34', 'word', [
    ['color', '색깔과 모양', 'red, blue, big', 'ready'],
    ['animal', '동물', 'dog, cat, rabbit', 'ready'],
    ['food', '음식과 과일', 'apple, milk, bread', 'ready'],
    ['class', '학용품과 교실', 'book, pencil, desk', 'ready'],
    ['family', '가족과 사람', 'mother, brother, friend', 'ready'],
    ['body', '몸', 'head, eye, hand', 'ready'],
    ['wear', '옷과 물건', 'hat, shirt, umbrella', 'ready'],
    ['weather', '날씨와 자연', 'sun, rain, snow', 'ready'],
    ['play', '운동과 놀이', 'soccer, swim, dance', 'ready'],
    ['house', '집과 방', 'house, room, kitchen', 'ready'],
    ['feel', '기분과 상태', 'happy, sad, tired', 'ready'],
    ['move', '탈것과 움직이기', 'car, bus, walk', 'ready'],
    ['match', '낱말 카드 짝 맞추기', 'rabbit', 'ready'],
  ]),
  ...make('34', 'talk', [
    ['hello', '인사하고 이름 말하기', "Hello, I'm Mina.", 'ready'],
    ['what', '무엇인지 묻기', "What's this?", 'ready'],
    ['like', '좋아하는 것 말하기', 'Do you like apples?', 'ready'],
    ['count', '몇 개인지 말하기', 'I have two pencils.', 'ready'],
    ['can', '할 수 있는 것 말하기', 'I can jump.', 'ready'],
    ['do', '행동 말하기', 'Open the door.', 'ready'],
    ['family', '가족 소개하기', 'She is my sister.', 'ready'],
    ['feel', '기분 말하기', 'Are you happy?', 'ready'],
    ['age', '나이 말하기', 'How old are you?', 'ready'],
    ['time', '시각과 요일 말하기', 'What time is it?', 'ready'],
    ['weather', '날씨 말하기', "It's windy today.", 'ready'],
    ['where', '물건 위치 말하기', "It's on the table.", 'ready'],
  ]),
  ...make('34', 'text', [
    ['chant1', '찬트: 색깔과 동물', 'Red bird, blue fish', 'ready'],
    ['story1', '그림 이야기: 잃어버린 모자', 'Where is my hat?', 'ready'],
    ['chant2', '찬트: 하루 시간', 'Good morning!', 'ready'],
    ['story2', '그림 이야기: 동물 친구들의 운동회', 'Run, rabbit, run!', 'ready'],
  ]),
  ...make('56', 'sound', [
    ['stress', '낱말에서 세게 읽는 곳', 'banana, tomato', 'ready'],
    ['tone', '묻는 문장과 답하는 문장의 억양', 'Are you ready?', 'ready'],
    ['mark', '대문자와 문장 부호 바르게 쓰기', 'A a . , ?', 'ready'],
  ]),
  ...make('56', 'word', [
    ['day', '하루 일과', 'morning, breakfast, sleep', 'ready'],
    ['school', '학교와 과목', 'science, music, library', 'ready'],
    ['town', '장소와 길', 'bank, street, corner', 'ready'],
    ['hobby', '취미와 여가', 'movie, ticket, camp', 'ready'],
    ['shop', '물건 사기', 'buy, money, size', 'ready'],
    ['travel', '여행', 'trip, beach, travel', 'ready'],
    ['health', '건강', 'exercise, fresh, fruit', 'ready'],
    ['job', '직업', 'singer, baker, scientist', 'ready'],
    ['look', '생김새와 성격', 'tall, kind, brave', 'ready'],
    ['season', '계절과 행사', 'season, party, festival', 'ready'],
    ['earth', '환경과 자연', 'earth, forest, plastic', 'ready'],
    ['digital', '디지털 생활', 'internet, robot, video', 'ready'],
  ]),
  ...make('56', 'talk', [
    ['day', '하루 일과 말하기', 'I walk to school every day.', 'ready'],
    ['why', '좋아하는 과목과 까닭 말하기', "I like music because it's fun.", 'ready'],
    ['way', '길 묻고 알려 주기', 'Where is the bank?', 'ready'],
    ['now', '지금 하는 일 말하기', 'What are you doing?', 'ready'],
    ['shop', '물건 사기', 'How much is it?', 'ready'],
    ['past', '지난 일 말하기', 'I visited my aunt.', 'ready'],
    ['sick', '아픈 곳 말하기', "What's wrong?", 'ready'],
    ['dream', '장래 희망 말하기', 'I want to be a pilot.', 'ready'],
    ['look', '생김새 말하고 견주기', 'She has long hair.', 'ready'],
    ['plan', '계획 말하기', 'I will visit my aunt.', 'ready'],
    ['date', '날짜 말하고 초대하기', 'When is your birthday?', 'ready'],
    ['offer', '권하고 고르기', 'Would you like some juice?', 'ready'],
    ['may', '허락 구하기', 'May I borrow your pen?', 'ready'],
    ['whose', '누구 것인지 묻기', 'Whose dolls are these?', 'ready'],
  ]),
  ...make('56', 'text', [
    ['read1', '읽기: 초대장', 'Please come to my party.', 'ready'],
    ['read2', '읽기: 하루 일기', 'It was sunny today.', 'ready'],
    ['read3', '읽기: 다른 나라 친구의 이메일', 'Hi, my new friend!', 'ready'],
    ['write1', '쓰기: 생일 카드', 'Happy birthday!', 'ready'],
    ['write2', '쓰기: 짧은 일기', 'I was very happy.', 'ready'],
    ['read4', '읽기: 만드는 순서', 'First, wash the fruit.', 'ready'],
    ['read5', '읽기: 환경 포스터', 'Save the earth!', 'ready'],
    ['read6', '읽기: 세계의 명절 이야기', 'Many countries have holidays.', 'ready'],
    ['write3', '쓰기: 감사 이메일', 'Thank you for the present.', 'ready'],
    ['write4', '쓰기: 여행 이야기', 'I went to the beach.', 'ready'],
  ]),
];

export const unitsOf = (grade: Grade, strand: Strand): Unit[] =>
  UNITS.filter((u) => u.grade === grade && u.strand === strand);
