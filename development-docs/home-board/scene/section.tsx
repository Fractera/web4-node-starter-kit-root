// The page the recorder opens: the ground of #architecture and the live board in its right half, nothing else. The film is cut from the box
// x 690, y 0, 750 × 1000 of this section; the finished board without its ground and its gold names is the still picture of the home.
import { Board, type BoardWords } from "./board"
import { SHELVES } from "./shelves"
import s from "./section.module.css"

export function BoardSection({ words }: { words: BoardWords }) {
  return <section id="architecture" className={s.ground}><div className={s.place}><Board words={words} shelves={SHELVES} film /></div></section>
}
