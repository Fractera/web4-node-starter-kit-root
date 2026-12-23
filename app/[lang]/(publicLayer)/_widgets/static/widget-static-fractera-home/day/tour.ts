// @local — the living scene «one day, three buttons» of the home (Roma to the core, Telegram 1599, 2026-12-23): a phone with three screens of the Personal HQ, three buttons, fifteen callouts, a round of 53
// seconds. Drawn by the builder and agreed with Roma (github.com/Fractera/day-three-buttons f1404e9, tour.html); the drawing is his line for line, ours are the class names, the types and the handle at the
// end. Ported by the core's data/main-agent/day-section/port.mjs; a change goes there. No library: `render(second)` draws any second.
type El = HTMLElement
type Pt = [number, number]
type Rect = { x: number; y: number; w: number; h: number }
type Screen = { h: number; rects: Record<string, Rect>; done?: Rect; acts?: Rect }
type CallData = { el: string; side: string; rise: number; t: string; s: string; fixed?: boolean; at?: number; pad?: number; grow?: number; from?: number; red?: boolean }
type ViewData = { shot: string; y: number; calls: CallData[]; turn?: boolean; keep?: boolean }
export type TourData = { screens: Record<string, Screen>; chapters: { id: string; name: string; views: ViewData[] }[] }
type LiveView = { shot: string; y: number; b: number }
type Call = CallData & { a: number; v: LiveView; g: SVGGElement; w: El; r: El; k0: El; need?: number }
type Step = { k: string; a: number; b: number; on?: string; el?: string; shot?: string; y?: number; from?: string; to?: string; y0?: number; y1?: number; v?: LiveView }
type Geo = { k: number; iw: number; vh: number; sw: number; small: boolean }
export type Tour = { render: (second: number) => void; total: number; start: (id: string) => number }

const DIR = "/home/day/"
export function mountTour(root: HTMLElement, data: TourData, small: () => boolean): Tour {
const M = data, C = data.chapters, live0: [LiveView, (CallData & { a: number })[]][] = []
const $ = (s: string) => root.querySelector(s) as El, stage = $('.dt-stage'), phone = $('.dt-phone'), view = $('.dt-view'), svg = $('.dt-lines'), words = $('.dt-words'), NS = 'http://www.w3.org/2000/svg', keys = [...root.querySelectorAll<HTMLElement>('[data-chapter]')]
for (const n of keys) n.dataset.id = n.dataset.chapter
view.replaceChildren()
const ease=(x: number)=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3),io=(x: number)=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},part=(t: number,a: number,d: number)=>Math.min(1,Math.max(0,(t-a)/d))
const PRESS=2,OPEN=.45,CALL=2,DRAW=1.05,SCROLL=.9,HOLD=.7
// the screens in the glass, one layer each
const scr: Record<string, El> = {};for(const n of Object.keys(M.screens)){const e=document.createElement('div');e.className='dt-scr';e.innerHTML='<img alt="" src="'+DIR+n+'.webp">'+(n==='plan'?'<img class="dt-bar" alt="" src="'+DIR+'plan-acts.webp">':'');view.append(e);scr[n]=e}
const mk=(c: string,p: Element=view)=>{const e=document.createElement('div');e.className=c.split(' ').map((x)=>'dt-'+x).join(' ');p.append(e);return e},tap=mk('tap'),tapring=mk('tapring'),finger=mk('finger'),veil=mk('veil')
// the timeline
const T: Step[]=[];let t=0;const push=(o: Omit<Step, "a"|"b">,d: number)=>{T.push({...o,a:t,b:t+d});t+=d};const marks: Record<string, number>={}
for(const c of C){marks[c.id]=t;push({k:'press',on:'home',el:c.id},PRESS);push({k:'open',shot:c.views[0]!.shot},OPEN)
 c.views.forEach((v,i)=>{const was=c.views[i-1];if(was)push({k:v.turn?'turn':'scroll',from:was.shot,to:v.shot,y0:was.y,y1:v.y},SCROLL);const calls=v.calls.map((q,j)=>({...q,a:t+j*CALL}));const live: LiveView={shot:v.shot,y:v.y,b:0};live0.push([live,calls]);push({k:'calls',v:live},v.calls.length*CALL+HOLD);live.b=t})
 const l=c.views.at(-1)!;push({k:'press',on:l.shot,el:'back',y:l.y},PRESS);push({k:'close',shot:l.shot,y:l.y},OPEN);marks[c.id+'-end']=t}
const TOTAL=t
const calls: Call[]=live0.flatMap(([v,list])=>list.map((q)=>{const g=document.createElementNS(NS,'g');g.innerHTML='<polyline class="dt-halo" pathLength="1"/><polyline class="dt-ln" pathLength="1"/><circle r="5.5"/>';svg.append(g);const w=mk('word '+q.side,words);w.innerHTML='<b>'+q.t+'</b><small>'+q.s+'</small>';const r=mk('ring'+(q.red?' red':''));const k0=mk('mk');return{...q,v,g,w,r,k0}}))
/* on a phone a shelf is never shorter than its words: measured once the font is there */
function need(c: Call,g: Geo){if(c.need)return c.need;const s=c.w.style,o=s.cssText;s.cssText='width:max-content;visibility:hidden';const n=Math.min(c.w.offsetWidth+2,g.sw-6);s.cssText=o;if(document.fonts.status==='loaded')c.need=n;return n}
function geo(): Geo{const W=phone.offsetWidth-24,H=phone.offsetHeight-24;return{k:W/390,iw:W,vh:H*.935,sw:stage.offsetWidth,small:small()}}
const spot=(c: Call,x: number,y: number): Pt=>{c.k0.style.left=x+'px';c.k0.style.top=y+'px';const r=c.k0.getBoundingClientRect(),s=stage.getBoundingClientRect();const z=s.width/stage.offsetWidth||1;return[(r.x-s.x)/z,(r.y-s.y)/z]}
function render(now: number){const g=geo(),k=g.k;const show: Record<string, number>={},y: Record<string, number>={},op: Record<string, number>={};let dim=0;const put=(n: string,x=0,yy=0,o=1)=>{show[n]=x;y[n]=yy;op[n]=o}
 const e=T.find(e=>now>=e.a&&now<e.b)??T.at(-1)!,p=part(now,e.a,e.b-e.a);let press: Step|null=null
 if(e.k==='press'){put(e.on!,0,e.y??0);press=e}
 if(e.k==='open'){put('home',-.28*io(p));put(e.shot!,1-io(p))}
 if(e.k==='close'){put('home',-.28*(1-io(p)));put(e.shot!,io(p),e.y)}
 if(e.k==='scroll')put(e.to!,0,e.y0!+(e.y1!-e.y0!)*io(p));if(e.k==='turn'){put(e.from!,0,e.y0);put(e.to!,0,e.y1,io(p))}
 if(e.k==='calls')put(e.v!.shot,0,e.v!.y)
 for(const[n,el]of Object.entries(scr)){const on=n in show;el.style.display=on?'':'none';if(on){el.style.transform='translateX('+show[n]!*100+'%)';el.style.opacity=`${op[n]}`;el.style.zIndex=n==='home'?'1':'2';(el.firstChild as El).style.transform='translateY('+(-y[n]!*k)+'px)'}}
 for(const o of[tap,tapring,finger]){o.style.opacity='0';o.style.zIndex='4'}
 if(press){const r=press.on==='home'?M.screens.home!.rects[press.el!]!:M.screens[press.on!]!.rects.back!,fixed=press.el==='back',yy=fixed?r.y:r.y-(press.y??0),q=now-press.a,i=ease(part(q,0,.28)),o=i*(1-part(q,1.86,.14)),beat=1+.02*Math.sin(q*Math.PI*2)
  if(fixed&&(press.y??0)>0){(scr[press.on!]!.firstChild as El).style.transform='translateY('+(-(press.y??0)*k*(1-io(part(q,0,.6))))+'px)'}
  for(const z of[tap,tapring])Object.assign(z.style,{left:(r.x+3)*k+'px',top:(yy+3)*k+'px',width:(r.w-6)*k+'px',height:(r.h-6)*k+'px',scale:`${beat}`});tap.style.opacity=tapring.style.opacity=`${o}`
  Object.assign(finger.style,{left:(r.x+r.w*(fixed?.5:.5))*k+'px',top:(yy+r.h*.55)*k+'px',opacity:`${part(q,1.45,.2)*(1-part(q,1.9,.1))}`,scale:`${1.5-.5*ease(part(q,1.45,.35))}`})}
 for(const c of calls){const on=now>=c.a&&now<c.v.b&&(!g.small||now<c.a+CALL+(c===calls.filter(z=>z.v===c.v).at(-1)?HOLD:0)),q=now-c.a,out=g.small?1-part(now,Math.min(c.v.b,c.a+CALL+(c===calls.filter(z=>z.v===c.v).at(-1)?HOLD:0))-.18,.18):1-part(now,c.v.b-.25,.25)
  c.g.style.display=c.w.style.display=c.r.style.display=on?'':'none';if(!on)continue
  const s=M.screens[c.v.shot]!,r0=c.el==='done'?s.done!:s.rects[c.el]!,pad=c.pad??0,top=c.from?r0.h*c.from:0,r={x:Math.max(4,r0.x-pad),y:(c.fixed?r0.y:r0.y-c.v.y)-pad+top,w:0,h:r0.h+pad*2-top+(c.grow??0)};r.w=Math.min(386,r0.x+r0.w+pad)-r.x
  Object.assign(c.r.style,{left:r.x*k+'px',top:r.y*k+'px',width:r.w*k+'px',height:r.h*k+'px',opacity:`${ease(part(q,0,.3))*out}`})
  if(g.small)dim=Math.max(dim,ease(part(q,0,.3))*out)
  let pts: [Pt,Pt,Pt],wx: number,wy: number,ww: number;if(!g.small){const at=(z: Call)=>{const m=M.screens[z.v.shot]!,q0=z.el==='done'?m.done!:m.rects[z.el]!,pd=z.pad??0,tp=z.from?q0.h*z.from:0;return spot(z,Math.min(386,q0.x+q0.w+pd)*k,((z.fixed?q0.y:q0.y-z.v.y)-pd+tp+(q0.h+pd*2-tp+(z.grow??0))*(z.at??.5))*k)}
   const all=calls.filter(z=>z.v===c.v).map(z=>({z,p:at(z),y:0})).sort((u,w)=>w.p[1]-u.p[1]);let low=1e9;for(const o of all){o.y=Math.min(o.p[1]-34,low-98);low=o.y}const o=all.find(o=>o.z===c)!,rise=o.p[1]-o.y,bend=o.p[0]+rise*Math.tan(Math.PI/6);wx=Math.max(396,bend);ww=g.sw-6-wx;wy=o.y;pts=[o.p,[bend,wy],[g.sw-6,wy]]}
  else{const l=c.side==='l',up=(r.y+r.h/2)*k>g.vh*.52,p0=spot(c,(r.x+r.w*(l?.2:.8))*k,(up?r.y:r.y+r.h)*k),sy=up?p0[1]-64:p0[1]+126,ex=l?g.sw-2:2,nd=need(c,g),bx=l?Math.min(p0[0]+26,ex-nd):Math.max(p0[0]-26,ex+nd);pts=[p0,[bx,sy],[ex,sy]];ww=Math.abs(ex-bx);wx=Math.min(ex,bx);wy=sy}
  const[a,b,z]=pts,L1=Math.hypot(b[0]-a[0],b[1]-a[1]),L2=Math.abs(z[0]-b[0]),d=ease(part(q,.18,.55));for(const n of c.g.querySelectorAll('polyline')){n.setAttribute('points',pts.map(v=>v.join()).join(' '));n.style.strokeDashoffset=`${1-d}`}
  const dot=c.g.querySelector('circle')!;dot.setAttribute('cx',`${a[0]}`);dot.setAttribute('cy',`${a[1]}`);c.g.style.opacity=`${ease(part(q,.05,.2))*out}`
  const wi=ease(part(q,.5,.5));Object.assign(c.w.style,{left:wx+'px',top:wy-(g.small?1:8)+'px',width:ww+'px',translate:'0 -100%',opacity:`${out}`,clipPath:'inset(-4px '+(100-100*wi)+'% -4px 0)',textAlign:''})}
 veil.style.opacity=`${dim}`;if(dim){const c=calls.find(c=>c.r.style.display!=='none');if(c){const q=c.r.style;veil.style.boxShadow='none';veil.style.background='rgb(20 11 66/.84)';veil.style.clipPath='path(evenodd,"M0 0H400V900H0Z M'+[parseFloat(q.left),parseFloat(q.top)].join(' ')+'h'+parseFloat(q.width)+'v'+parseFloat(q.height)+'h-'+parseFloat(q.width)+'Z")'}}
 for(const n of keys){const a=marks[n.dataset.id!]!,z=marks[n.dataset.id+'-end']!;n.setAttribute('aria-pressed',`${now>=a&&now<z}`);n.querySelector('i')!.style.width=part(now,a,z-a)*100+'%'}
}
return { render, total: TOTAL, start: (id) => marks[id] ?? 0 }
}
