# 1you 영어교실

초등 3~6학년이 영어를 듣고, 말하고, 읽고, 쓰며 익히는 무료 웹 앱이에요. 지금은 준비하고 있어요.
만든 사람 1you (https://www.1you.kr/)

- 소리 시험: https://dnjsdb0605.github.io/english/sound-test/ — 기기가 영어를 잘 읽어 주는지 들어 봐요. 고른 내용은 어디에도 보내지 않아요.

## 브랜치
- `main`: 작업 브랜치예요. 여기에 올려도 공개 사이트는 바뀌지 않아요.
- `live`: 공개 브랜치예요. 검수를 통과한 커밋만 올리고, 올라가면 GitHub Actions가 Pages에 배포해요.

## 파일
| 파일 | 내용 |
|---|---|
| `src/data/curriculum.ts` | 단원 77개 목록. `ready: true`인 단원만 열려요 |
| `src/utils/progress.ts` | 별·연속 출석 저장(localStorage `english_v1`), 한 판을 마치면 `finish()` |
| `src/App.tsx` | 머리, 주소(`#/`, `#/34/word`) |
| `src/components/` | 처음 화면, 갈래 화면, 그림(SVG) |
| `public/sound-test/` | 소리 시험 쪽 (사이트와 따로 돌아가요) |

## 업그레이드 규칙
1. **채워 나가기.** 있는 단원·별·진도는 지우거나 바꾸지 않고 더해요. 단원 `id`, 저장 키와 형식도 그대로 둬요.
2. 요청한 범위의 파일만 고쳐요. `.github/`, OG 태그, `vite.config.ts`, `public/sound-test/`는 바꾸지 않아요.
3. 안내는 초등학생이 읽을 수 있는 쉬운 존댓말로 써요. 영어는 `.en` 글꼴(Andika)로 보여 줘요.
4. 버튼은 48px 이상, 그림은 이모지 대신 SVG로 그려요.
5. 서버나 AI API를 쓰지 않아요. 학생 목소리나 이름을 바깥으로 보내지 않아요.
6. 문장과 이야기는 직접 지어요. 교과서나 노래 가사를 옮기지 않아요.

## 개발
```
npm install
npm run dev      # http://localhost:3000
npm run lint     # 타입 검사
npm run build    # dist/
```
