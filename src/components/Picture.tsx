import { pictureOf } from '../data/pictures.ts';

/** 낱말 그림. 조각은 모두 pictures.ts에 우리가 직접 적은 것이에요. label이 없으면 화면 읽기에서 건너뛰어요. */
export function Picture({ word, label }: { word: string; label?: string }) {
  return (
    <svg
      className="picture"
      viewBox="0 0 100 100"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      dangerouslySetInnerHTML={{ __html: pictureOf(word) ?? '' }}
    />
  );
}
