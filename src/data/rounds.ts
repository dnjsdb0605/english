// 단원 id마다 한 판(10문제)을 만드는 함수를 연결해요. 단원을 ready로 열 때 여기에도 넣어요.
import { letterRound, pairRound } from './letters.ts';
import { FIRST, firstRound, lettersIn } from './first.ts';
import { MID, midRound, vowelsIn } from './mid.ts';
import { blendRound, endRound } from './chunk.ts';
import { TALK, TALK_HOW, talkRound } from './talk.ts';
import { TEXT_HOW, textRound, TEXTS } from './text.ts';
import { STRESS_ID, stressRound } from './stress.ts';
import { TONE_ID, toneRound } from './tone.ts';
import { MARK_ID, markRound } from './mark.ts';
import { PASSAGE_HOW, READINGS, readingRound, WRITINGS, writingRound } from './passage.ts';
import { PACKS, wordRound } from './words.ts';
import type { Question } from './question.ts';

export const ROUNDS: Record<string, { how: string; make: () => Question[] }> = {
  '34-sound-abc': { how: '알파벳 이름을 듣고 알맞은 글자를 골라요. 대문자 5문제, 소문자 5문제가 나와요.', make: letterRound },
  '34-sound-pair': { how: '크게 보이는 글자의 짝을 찾아요. 마지막 3문제에는 헷갈리기 쉬운 b, d, p, q가 나와요.', make: pairRound },
  ...Object.fromEntries(
    Object.keys(FIRST).map((id) => [
      id,
      { how: `${lettersIn(id).join(', ')}로 시작하는 낱말이에요. 카드를 눌러 첫소리를 잘 들어 봐요. 문제는 한 판에 10개가 나와요.`, make: () => firstRound(id) },
    ]),
  ),
  ...Object.fromEntries(
    Object.keys(MID).map((id) => [
      id,
      { how: `가운데에서 ${vowelsIn(id).join(', ')} 소리가 나는 낱말이에요. 카드를 눌러 잘 들어 봐요. 문제는 한 판에 10개가 나와요.`, make: () => midRound(id) },
    ]),
  ),
  '34-sound-end': { how: 'cat, hat, bat은 끝소리가 같아요. 카드를 눌러 끝소리를 잘 들어 봐요. 문제는 한 판에 10개가 나와요.', make: () => endRound('34-sound-end') },
  '34-sound-blend': { how: 'sh, ch, th는 두 글자가 만나 한 소리가 나요. 카드를 눌러 잘 들어 봐요. 문제는 한 판에 10개가 나와요.', make: () => blendRound('34-sound-blend') },
  [TONE_ID]: { how: 'Yes나 No로 답하는 물음은 끝을 올려 읽어요. what, how, where로 묻는 말과 보통 문장은 끝을 내려 읽어요. 카드를 눌러 듣고 따라 말해요. 문제는 한 판에 10개가 나와요.', make: toneRound },
  [MARK_ID]: { how: '문장의 첫 글자, I, 이름, 요일은 대문자로 써요. 묻는 말 끝에는 물음표, 보통 문장 끝에는 마침표를 찍고, 여럿을 늘어놓을 때는 쉼표를 써요. 문제는 한 판에 10개가 나와요.', make: markRound },
  [STRESS_ID]: { how: '긴 낱말은 한 곳을 더 세고 길게 읽어요. 색깔이 있는 곳을 힘주어 따라 말해 봐요. 문제는 한 판에 10개가 나와요.', make: stressRound },
  ...Object.fromEntries(
    Object.keys(TALK).map((id) => [
      id,
      { how: `${TALK_HOW[id]} 카드를 눌러 들어 보고 따라 말해요. 문제는 한 판에 10개가 나와요.`, make: () => talkRound(id) },
    ]),
  ),
  ...Object.fromEntries(Object.keys(READINGS).map((id) => [id, { how: PASSAGE_HOW.read, make: () => readingRound(id) }])),
  ...Object.fromEntries(Object.keys(WRITINGS).map((id) => [id, { how: PASSAGE_HOW.write, make: () => writingRound(id) }])),
  ...Object.fromEntries(Object.entries(TEXTS).map(([id, t]) => [id, { how: TEXT_HOW[t.kind], make: () => textRound(id) }])),
  ...Object.fromEntries(
    Object.keys(PACKS).map((id) => [
      id,
      { how: '카드를 눌러 낱말을 먼저 들어 봐요. 문제는 한 판에 10개가 나와요.', make: () => wordRound(id) },
    ]),
  ),
};
