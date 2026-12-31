# 1you 영어교실

초등 3~6학년이 영어를 듣고, 말하고, 읽고, 쓰며 익히는 무료 웹 앱이에요. 지금은 5~6학년 단원 39개(소리 3개, 낱말 12개, 표현 14개, 글 10개)와 3~4학년 단원 39개(알파벳 3개, 소리 7개, 낱말 12개, 표현 12개, 글 4개, 짝 맞추기 놀이 1개)가 열려 있어요.
만든 사람 1you (https://www.1you.kr/)

- 사이트: https://dnjsdb0605.github.io/english/
- 소리 시험: https://dnjsdb0605.github.io/english/sound-test/ — 기기가 영어를 잘 읽어 주는지 들어 봐요. 고른 내용은 어디에도 보내지 않아요.

## 브랜치
- `main`: 작업 브랜치예요. 여기에 올려도 공개 사이트는 바뀌지 않아요.
- `live`: 공개 브랜치예요. 검수를 통과한 커밋만 올리고, 올라가면 GitHub Actions가 Pages에 배포해요.

## 파일
| 파일 | 내용 |
|---|---|
| `src/data/curriculum.ts` | 단원 78개 목록. 줄 끝에 `'ready'`가 있는 단원만 열려요 |
| `src/data/rounds.ts` | 열린 단원과 문제 만드는 함수를 잇는 곳 |
| `src/data/letters.ts` | 알파벳 이름 듣고 찾기, 대문자와 소문자 짝 찾기 문제 (듣기 보기에 소리가 비슷한 글자는 함께 내지 않아요) |
| `src/data/strokes.ts` | 알파벳 52개의 획과 획순, 글자 묶음 다섯 개 |
| `src/utils/trace.ts` | 획을 바르게 따라 긋는지 살피는 계산 |
| `src/data/words.ts` | 낱말 묶음(20개씩)과 낱말 문제. 새 묶음은 여기와 `pictures.ts`에 더하고 단원에 `'ready'`를 넣으면 돼요 |
| `src/data/first.ts` | 첫소리 단원 세 개의 낱말(18개씩)과 문제. c와 k처럼 소리가 같은 글자는 한 단원에 넣지 않아요 |
| `src/data/mid.ts` | 가운데 소리 단원 두 개의 낱말(18개씩)과 문제. 모음이 하나뿐인 3~4글자 낱말만 넣어요 |
| `src/data/chunk.ts` | 끝소리가 같은 낱말, 함께 나는 소리 sh·ch·th 단원의 낱말과 문제 |
| `src/data/talk.ts` | 표현 단원의 문장(단원마다 10개)과 문제. 새 단원은 `TALK`와 `TALK_HOW`에 더하고 단원에 `'ready'`를 넣으면 돼요 |
| `src/data/stress.ts` | 낱말에서 세게 읽는 곳(강세). 덩이를 나누는 곳과 세게 읽는 덩이는 영어 사전을 따라요 |
| `src/data/tone.ts` | 문장 억양. Yes나 No로 답하는 물음은 끝을 올리고 나머지는 내려요 |
| `src/data/mark.ts` | 대문자와 문장 부호. 문장마다 꼭 대문자로 쓸 낱말(cap)을 적어요 |
| `src/data/text.ts` | 찬트와 그림 이야기 (여덟 쪽씩)와 문제. 장면 그림은 `pictures-scene.ts`, 읽는 화면은 `Reader.tsx` |
| `src/data/passage.ts` | 5~6학년 글 단원. 읽기 6편(글, 질문, 같은지 다른지, 빈칸)과 쓰기 4편(예시문과 바꿔 넣을 말). 화면은 `Passage.tsx`. 아이가 만든 글은 저장하지 않아요 |
| `src/data/pictures.ts` | 낱말 그림 (SVG 조각). 하루 일과와 학교는 `pictures-day.ts`, 장소와 길·취미는 `pictures-town.ts`, 물건 사기와 여행은 `pictures-shop.ts`, 건강과 지난 일은 `pictures-health.ts`, 직업과 생김새는 `pictures-job.ts`, 계절·환경·견주기는 `pictures-season.ts`, 디지털 생활과 허락·임자는 `pictures-digital.ts`, 동물은 `pictures-animal.ts`, 음식은 `pictures-food.ts`, 물건은 `pictures-things.ts`, 가족·사람·몸은 `pictures-people.ts`, 옷·날씨·자연은 `pictures-more.ts`, 운동·집·기분·탈것은 `pictures-life.ts`, 인사와 행동은 `pictures-talk.ts`. 개수·나이·시각·요일·위치처럼 합쳐서 만드는 그림은 `pictureOf`와 `pictures-make.ts`. 함께 쓰는 그리기 도구는 `pictures-draw.ts` |
| `src/utils/deck.ts` | 섞기, 골고루 뽑기 |
| `src/data/question.ts` | 고르기 문제 모양 |
| `src/utils/speech.ts` | 영어 읽어 주기 `speak()`. 기기에 든 목소리만 써요 |
| `src/utils/progress.ts` | 별·연속 출석 저장(localStorage `english_v1`, 로그인한 사람은 `english_v1:계정번호`), 두 진도 합치기 `merge()`, 한 판을 마치면 `finish()` |
| `src/utils/account.ts` | 구글 로그인과 서버(Supabase `english_progress` 표)에 읽고 쓰기 |
| `src/utils/useProgress.ts` | 이 기기의 진도와 서버의 진도를 합치고 올리는 순서 |
| `src/components/Account.tsx` | 맨 위 로그인 단추와 로그인 창 |
| `src/App.tsx` | 머리, 주소(`#/`, `#/34/word`, `#/play/34-sound-abc`) |
| `src/components/TraceScreen.tsx` | 따라 쓰기 틀 (묶음 고르기, 긋기, 결과) |
| `src/components/Quiz.tsx` | 고르기 틀 (듣고 고르기, 보고 고르기) (시작, 10문제, 결과) |
| `src/data/match.ts`, `src/components/MatchScreen.tsx` | 낱말 카드 짝 맞추기. 3~4학년 낱말 묶음을 열면 고를 묶음에 저절로 들어가요 |
| `src/data/sheets.ts`, `src/components/Paper.tsx`, `src/components/SheetScreen.tsx` | 인쇄해서 푸는 A4 학습지(`#/sheet/단원`)와 정답. 새 낱말 묶음을 열면 학습지도 저절로 생겨요. 다른 단원을 열 때는 `SHEETS`에 넣어요. 종이 안의 크기는 `--mm`로 정해요 |
| `src/data/group.ts`, `src/components/GroupScreen.tsx` | 짝·모둠 활동 카드(`#/cards/34-ask` 등 여섯 가지). 첫 쪽은 선생님용 안내이고, 표현 가게 아래에서 열어요 |
| `src/data/bingo.ts`, `src/components/BingoScreen.tsx` | 영어 빙고(`#/bingo/34`, `#/bingo/56`). 함께 하기(선생님이 부르기), 혼자 하기, 빙고판 인쇄. 기록은 없어요 |
| `src/data/race.ts`, `src/components/RaceScreen.tsx` | 문장 이어 만들기(`#/race/34`, `#/race/56`). 두 팀이 한 화면에서 겨뤄요. 함께 눌러도 되도록 pointerdown으로 받아요 |
| `src/data/hard.ts` | 도전 문제(`#/hard/<단원 id>`). 낱말, 표현, 5~6학년 읽기 단원 56개에서 나오고 화면은 `Quiz.tsx`를 함께 써요. 별은 `stars`에 `<단원 id>-hard` 이름으로 쌓여요 |
| `src/data/say.ts`, `src/utils/record.ts`, `src/components/SayScreen.tsx` | 따라 말하기(`#/say/<단원 id>`). 듣고, 녹음하고, 견주어 들어요. 목소리는 화면의 메모리에만 두고 다음으로 넘어가면 지워요. 점수, 별, 기록은 없어요 |
| `src/data/exam.ts`, `src/components/ExamScreen.tsx` | 단원 평가 시험지(`#/test/34`, `#/test/56`). 문제 높이를 mm로 어림해 두 단에 담아요. 문제 모양을 바꾸면 `heightOf`도 함께 고쳐요 |
| `src/components/WordCards.tsx` | 오려서 쓰는 낱말 카드(`#/cards/34-word-food` 등). 낱말 묶음을 열면 저절로 생겨요 |
| `src/components/Tiles.tsx` | 글자 놓기. 문제에 `tiles`(놓을 글자)를 넣으면 Quiz가 보기 대신 이것을 보여 줘요 |
| `src/components/street.tsx` | 영어 거리 그림 (가게, 버스, 하늘, 단원 그림) |
| `src/components/` | 처음 화면, 갈래 화면, 작은 그림(SVG) |
| `public/og.png` | 카카오톡 미리보기 그림 (1200×630). 처음 화면 디자인이 크게 바뀌면 새로 만들어요 |
| `public/sound-test/` | 소리 시험 쪽 (사이트와 따로 돌아가요) |

## 디자인 규칙 (2026-12-25)
- 이 사이트는 **영어 거리**예요. 네 갈래가 가게 네 곳(SOUNDS, WORDS, TALK, BOOKS)이고, 그림이 곧 메뉴예요. 그림은 모두 `src/components/street.tsx`에 있어요.
- 3~4학년은 낮 거리(`.day`), 5~6학년은 저녁 거리(`.night`)예요.
- 한 문제를 풀면 동물 친구가 버스에 타요. 처음 화면은 `Bus`(오늘 푼 문제), 활동 화면은 `Ride`(이번 판에서 맞힌 문제)예요. 진행을 보여 줄 때는 새로 만들지 말고 이것을 써요.
- 화면 색은 `index.css`의 `--z`(바탕)·`--deep`(버튼, 간판)·`--edge`(누르는 것의 옆면)로만 정해요. 갈래 이름(`.app.sound`, `.word`, `.talk`, `.text`)이 색을 바꿔요. 빨간색은 버스에만 크게 써요.
- 옆면 두께는 누를 수 있는 것에만 줘요. 정답을 고르고 나면 두께가 사라져요.
- 새 단원을 열면 `UnitArt`에 그림이 있는지 봐요. 낱말 단원은 카드에 적은 낱말 그림 세 개가 저절로 나와요.
- 영어 공부 글자는 Andika(`.en`), 거리 간판만 Fredoka를 써요.

## 업그레이드 규칙
1. **채워 나가기.** 있는 단원·별·진도는 지우거나 바꾸지 않고 더해요. 단원 `id`, 저장 키와 형식도 그대로 둬요.
2. 요청한 범위의 파일만 고쳐요. `.github/`, OG 태그, `vite.config.ts`, `public/sound-test/`는 바꾸지 않아요.
3. 안내는 초등학생이 읽을 수 있는 쉬운 존댓말로 써요. 영어는 `.en` 글꼴(Andika)로 보여 줘요.
4. 버튼은 48px 이상, 그림은 이모지 대신 SVG로 그려요.
5. AI API를 쓰지 않아요. 서버는 로그인한 사람의 진도를 저장할 때만 써요. 로그인하지 않으면 아무것도 보내지 않아요. 학생 목소리는 보내지 않아요. 저장하는 내용이 늘어나면 개인정보처리방침(`1you-home/privacy/`)도 함께 고쳐요.
6. 문장과 이야기는 직접 지어요. 교과서나 노래 가사를 옮기지 않아요.

## 개발
```
npm install
npm run dev      # http://localhost:3000
npm run lint     # 타입 검사
npm run build    # dist/
```
