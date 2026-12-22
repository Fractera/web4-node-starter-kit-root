// @local — the phone of the scene «Студия ролика» (studio.tsx): a video page everyone knows at once, every word of it a placeholder.
import type { CSSProperties } from "react"
import { Bell, Bookmark, Cast, CirclePlus, Film, Forward, House, Search, SquarePlay, ThumbsDown, ThumbsUp } from "lucide-react"
import { Bar, Play } from "./studio-parts"

const EDGES = Array.from({ length: 12 }, (_, i) => i + 1)

export function StudioPhone() {
  return (
    <div className="g">
      <div className="ph">
        {EDGES.map((i) => <i key={i} className="pe" style={{ "--i": i } as CSSProperties} />)}
        <i className="pk k1" /><i className="pk k2" /><i className="pk k3" />
        <div className="pf">
          <div className="ps">
            <div className="st">
              <b>11:45</b><i className="isl" />
              <svg viewBox="0 0 46 12" width="46" height="12" fill="currentColor">
                <rect x="0" y="7" width="3" height="5" rx="1" /><rect x="4.5" y="5" width="3" height="7" rx="1" /><rect x="9" y="2.5" width="3" height="9.5" rx="1" /><rect x="13.5" y="0" width="3" height="12" rx="1" />
                <rect x="23.5" y="1" width="19" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity=".45" />
                <rect x="25" y="2.5" width="13" height="7" rx="1.7" /><rect x="43.6" y="4" width="1.6" height="4" rx=".8" fillOpacity=".5" />
              </svg>
            </div>
            <div className="vs-hd">
              <Bar w={26} h={16} c="r" /><Bar w={50} h={11} c="k" />
              <span><Cast size={18} /><b><Bell size={18} /><i className="r" /></b><Search size={18} /></span>
            </div>
            <div className="vs-pl"><span className="vs-go"><Play size={28} /></span><span className="d" /><span className="vs-ln"><i /><u /></span></div>
            <div className="vs-bd">
              <div className="vs-ti"><Bar w={246} h={13} c="k" /><Bar w={168} h={13} c="k" /></div>
              <div className="vs-me"><Bar w={58} h={7} /><Bar w={40} h={7} /><Bar w={30} h={7} /></div>
              <div className="vs-ch"><em><Play size={17} /></em><span className="vs-2"><Bar w={78} h={10} c="k" /><Bar w={48} h={7} /></span><span className="vs-sb"><Bar w={52} /></span></div>
              <div className="vs-ac">
                <span><ThumbsUp size={17} /><Bar w={22} h={7} c="k" /><s /><ThumbsDown size={17} /></span>
                <span><Forward size={17} /><Bar w={34} h={7} c="k" /></span>
                <span><Bookmark size={17} /><Bar w={34} h={7} c="k" /></span>
              </div>
              <div className="vs-cm">
                <p><Bar w={74} h={9} c="k" /><Bar w={24} h={7} /></p>
                <p><Bar w={22} h={22} c="r" /><span className="vs-2"><Bar w={176} h={7} /><Bar w={120} h={7} /></span></p>
              </div>
            </div>
            <div className="vs-nx" />
            <div className="vs-nv">
              <span className="on"><House size={21} strokeWidth={2.2} /><Bar w={24} h={4} c="r" /></span>
              <span><SquarePlay size={21} strokeWidth={1.9} /><Bar w={24} h={4} /></span>
              <span><CirclePlus size={25} strokeWidth={1.5} /></span>
              <span><Film size={21} strokeWidth={1.9} /><Bar w={24} h={4} /></span>
              <span><em /><Bar w={24} h={4} /></span>
            </div>
          </div>
          <i className="gl" />
        </div>
      </div>
    </div>
  )
}
