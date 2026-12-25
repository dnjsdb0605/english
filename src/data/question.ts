/** 듣고 고르기 한 문제 */
export interface Question {
  /** 읽어 줄 영어 */
  say: string;
  /** 문제 안내 */
  ask: string;
  answer: string;
  /** 보기 (answer가 꼭 들어 있어요) */
  choices: string[];
}
