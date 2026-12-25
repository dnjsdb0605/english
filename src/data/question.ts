/** 고르기 한 문제. show가 없으면 듣고 고르기, 있으면 보고 고르기예요. */
export interface Question {
  /** 읽어 줄 영어. 보고 고르기에서는 답을 고른 뒤에 들려줘요. */
  say: string;
  /** 크게 보여 줄 영어 (보고 고르기) */
  show?: string;
  /** 문제 안내 */
  ask: string;
  answer: string;
  /** 보기 (answer가 꼭 들어 있어요) */
  choices: string[];
}
