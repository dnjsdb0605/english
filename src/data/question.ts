/** 고르기 한 문제. show가 없으면 듣고 고르기, 있으면 보고 고르기예요. */
export interface Question {
  /** 읽어 줄 영어. 보고 고르기에서는 답을 고른 뒤에 들려줘요. */
  say: string;
  /** 크게 보여 줄 영어 (보고 고르기). _는 빈칸이고, 답을 고르면 채워져요 */
  show?: string;
  /** show를 글자 대신 그림으로 보여 줘요 */
  showPicture?: boolean;
  /** 그림 아래에 글자로도 보여 줄 영어 (글 단원) */
  line?: string;
  /** show가 있어도 문제가 나올 때 바로 읽어 줘요 */
  listen?: boolean;
  /** 답이 낱말의 한 글자일 때, 답을 고른 뒤에 보여 줄 온 낱말 */
  word?: string;
  /** 보기를 글자 대신 그림으로 보여 줘요 */
  pictures?: boolean;
  /** 답의 우리말 뜻. 답을 고른 뒤에 보여 줘요 (낱말 문제) */
  ko?: string;
  /** 문제 안내 */
  ask: string;
  answer: string;
  /** 답을 고르기 전에 보여 줄 우리말 (쓰기 단원) */
  hint?: string;
  /** 소리를 들으면 답을 아는 문제: 답을 고른 뒤에만 들려주고, hint를 크게 보여 줘요 */
  quiet?: boolean;
  /** 펴 볼 수 있는 글이 있는 단원 id (읽기 단원) */
  passage?: string;
  /** 빈칸에 answer 대신 채워 보여 줄 글자 (문장 부호) */
  fill?: string;
  /** 고른 뒤에 들려줄 소리. 없으면 say를 다시 들려줘요 */
  after?: string;
  /** 글자 놓기: 놓을 글자들 (도전 문제에는 남는 것도 있어요). answer에 빈칸이 있으면 낱말을 놓아 문장을 만들어요. 이것이 있으면 choices는 비워 둬요 */
  tiles?: string[];
  /** 보기 (answer가 꼭 들어 있어요) */
  choices: string[];
}
