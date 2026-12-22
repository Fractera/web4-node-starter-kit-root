# fractera.ai home: the scene «Студия ролика» and the phone's first screen (2026-12-22)

Work in root's clone `data/workshop/web4-node-starter-kit-root` (root's agent is out of its weekly limit until 23.12 22:00 Canary; behind the
server's wall lent fuel is refused). Effort max: Roma's explicit word. **PREVIEW FIRST: nothing goes live before his word.**

## Roma's words, verbatim

1261 (16:25 UTC): «Продолжаем работать над дизайном на максимальном усилие если будешь передавать любым элементом от которых я тебя буду
требовать дизайн то подтверди что я ожидаю максимальный усилия. Сосредоточить свое внимание на том что мы не доделали главную страницу обращаю
внимание на экран создавайте аудио и видео с помощью искусственного интеллекта и публикуйте когда захотите. Здесь остаются экраны которые нам
нужно заменить. Принцип построения экрана возьмём на странице дизайн. Секция называется шаг три прототипы страница собирается пока остывает чай.
Принцип визуализации на этой странице меня устраивает я хочу чтобы мы по образу и подобию использовали эти принципы но телефончик должен
изображать что-то что по своему дизайну напоминает youtube , у которого все надписи представлены в виде Place Holder. Так называемый Place Holder
в Бела красных цветах который очень чётко позволяет пользователю определить что перед ним YouTube. A4 экранчика которые прилетают снизу это
экраны на которых как будто бы собирается видеоролик. Нижний слой это будет фотография нарисуешь там какую-нибудь фотографию которая
ассоциируется с видео обычно с видео хорошо ассоциируется бегун у которого происходит пересечение финишной ленты внизу можешь на этом экране
сделать элементы раскадровки которые могут встречаться в монтажных программах следующей. Это раскадровка может идти внизу телефона и этих четырёх
экранов как будто бы движется лента монтажной программы первая картинка это фото вторая картинка слой над дней этото что его оживляет то есть
трансформация фотографии в видео с помощью искусственного интеллекта третий экран это озвучивание и четвёртый экран на котором щас хорошо
читается текст торт ради которого собираются это уже схематическое представление всего ролика внутри которого отчётливо просматривается заголовок
под заголовок сам ролик затем текст его описания а также кнопку подписаться и поставить лайк. Используй на максимально усилия попытку
визуализировать эту схему жду результат»

1266 (16:31 UTC): «Кстати говоря вот этот красивый сниппет у нас должен быть и на мобильной версии так как на мобильной версии мы не показываем
видео с первого экрана а показываем статическое изображение до статическое изображение первого экрана на мобильной версии как раз должно быть в
точности такой же как на сниппет знаменитым картинку»

My plan went to him as 1270 with card 1271ce0e. His answer in the card (16:44 UTC): **«Давай превью посмотрим»**. Card closed. I told him (1272): I
draw, show a preview first, publish only after his word.

What the plan said: two placeholder phones go; a tilted phone with a video page in red and white, bars instead of words, YouTube recognised at
once but NO logo and no name (someone else's mark); layer 1 photo (a runner breaks the finish tape), layer 2 the photo comes alive, layer 3 the
voice (a wave), layer 4 the whole clip (heading, subheading, player, description, «Подписаться», like); an editing timeline with frames moves
under them. I draw the runner myself (no image generator on the node; he may send a photo). Second: the phone's first screen gets the snippet's
frame: 11:45, chat left, whole board right, still, blur first.

## The reference (his pattern)

- Live: https://design.fractera.ai/ru `#dp-proto`. Pictures: `ref/proto-1440.png` (after the flight), `ref/design-390.png`. Markup: `ref/design-proto-scene.html`.
- Its CSS: `data/workshop/design-home/dist/how.css`, «a page in layers»: `.ex` 236×520, `translate3d(74px,126px,60px) scale(.84) rotateX(57deg)
  rotateZ(-44deg)` (plus `--mx/--my` lean); `.py` layers `translateZ(n*112px - 120px)`, radius 32, white 2px border, glass backgrounds; motion
  `dp-layer` 1.35 s, `n*.17s` apart, from below out of the phone. Phone ≤44rem: `.ex` `translate3d(38px,176px,60px) scale(.6)`, `.g` --gx -26px,
  --gy -34px, --ry 17deg. In the reference the phone stands with --gx about -110px. Script: `dist/how.js` (`.live` while hovered, `.fly` once and
  for good, `.roll` while the page scrolls).
- Root already carries that phone and its gates in `.dp`: `…/widget-static-fractera-home/cherry.css` (`.v .g .ph .pe×12 .pk .pf .ps .gl .st`,
  touch screens get a flat edge, 12 slices kill an iPhone), island `cherry.client.tsx` (desktop: hover → live + fly; phone: Roma's exception, the
  pages fly out once when seen, `arm`/`fly`). `.py`/`.ex` rules are NOT there: bring them. The scene goes into `Content` in `sections-c.tsx`
  instead of `<Duo>` (picture left, `side="l"`, id `content`), column about 585 px wide at 1440, copy about 830 px high.

## Geometry of the stack (computed)

One layer on the screen is a rhombus about 446×246 px: corners A(-223,-48) left, B(-81,-123) top, C(223,48) right, D(81,123) bottom from its
centre. A gap of 112 px lifts each next layer 79 px on the screen; of each lower layer only its left half (local x < 120) and its bottom 124 px stay
uncovered. A gap of about 150 → 106 px: x < 160 and bottom 166. So each lower layer keeps its key drawing and its small tag there; the top one is
dense enough to read, as in the reference.

## The scene

1. Phone screen: status bar; header = a red pill bar plus a grey bar (never a red rounded rectangle with a white triangle: that is the logo), line
   icons; chips; 16:9 player in soft grey with a round red play button and a red progress line; two dark title bars, thin meta bars; avatar, name
   bars, red «subscribe» pill with a white bar; like / share pills with icons; a comment box; the next video card; a bottom bar with five icons.
   No words at all, so no translation.
2. Layers, bottom up: p0 photo; p1 violet glass: the pose skeleton (dots and lines) exactly over the runner and two or three outline ghosts behind
   it, a spark; p2 teal glass: a wave, a microphone, caption bars; p3 the clip: heading in the scene's display font («Финиш, ради которого бегут»,
   the twin of «Торт, ради которого собираются»), subheading, player with the breaking-tape frame, two or three description lines, a red
   «Подписаться», a like. A small tag with an icon in each layer's uncovered corner: «Фото · Оживление · Озвучка · Ролик».
3. Timeline under the phone and the layers: dark glass panel, ruler with ticks, a track of frames, a violet effect clip, a teal wave clip, a red
   title clip (the layers' colours repeat, so each layer is seen as a track), a red playhead that stands while the tape moves left; faded edges;
   doubled content for a seamless loop.
4. The runner by code: one generator (a page rendered by Playwright, then sharp → webp) with a skeleton of joints; from the same poses come the photo,
   the ghosts, the pose dots and 10 frames of the timeline. Look: a backlit sunset photo — dark warm figure with a bright rim, sun glow behind the
   tape, blurred stands and crowd, confetti, white-red tape with flying ends, grain. Side view, chest forward, arms up in a V, front knee high.
   Limbs as smooth tubes with changing radii, never sticks.
5. Motion only on a computer (hover, ≥68.01rem, no calm setting): the phone leans, layers fly out of it from below once, then the wave, the
   ghosts, the progress and the tape live while the scene is in view; everything stops while the page scrolls. On a phone still and whole; without
   JavaScript everything stands in place.
6. Words `home.studio` in 9 languages: title, sub, text, subscribe, like and four tags. de and es are informal (du, tú), fr pt tr formal, it tu, zh 你.
   The café on this page is «Вишня» in ru and Cherry elsewhere.

## The phone's first screen

Now `ref/home-first-390.png`: 06:15, the left phone almost empty. Wanted: `ref/snippet-ru.png` / his photo `ref/roma-photo-1145.jpg`. The still is drawn
on the server by `hero-phones.tsx` (`history()` of the feed, `BoardView` at a minute, `FilmDuo mode="still"`); on a computer the film starts from
that very moment, so the computer keeps 06:15 and only the phone gets 11:45: a second still at 11:45 with the sheet closed and no card over the board, one of
the two shown by CSS (`display:none` paints nothing). Compare with the snippet item by item. Check the weight of the HTML.

## Making and showing

- Prototype the scene as one plain HTML page here (cherry.css + new css), iterate with Playwright shots at 1440, 1280 and 390; then JSX in root with
  `data-block` on every container, `// @local` first line, skills use-primitives, use-shadcn, interface-design loaded before the first .tsx.
- Local shots of the live site: port 24683 (`shot-section.mjs`). `page.clock.install()` + `runFor` drives timers fast.
- Preview of the element beside the live one: `POST http://localhost:24680/api/architect/items/root/preview {"action":"stage"}`, state by GET, `promote`
  only after Roma's word, `discard` otherwise. The clone must be pushed and taken first (`…/items/root/github/pull`), which does not publish.
  Check whether he can open that address from his phone; if not, send shots and a short video of the motion (at most 50 MB), looked at first.
- «Live» is true only when `/api/health` `builtAt` is newer than the deploy: the old build re-reads page data and mixes old and new (seen today).
- Free memory about 1–2.4 GB: no `next dev` beside the live node.
