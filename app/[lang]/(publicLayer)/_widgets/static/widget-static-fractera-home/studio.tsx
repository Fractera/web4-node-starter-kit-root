// @local — the picture of the home's screen «Create audio and video» (Roma, Telegram 1261, his go in card 1271ce0e): a phone with a video
// page made of white-and-red placeholders (no words, no one's logo), four layers in which one clip is put together — the photo, the photo
// comes alive, the voice, the whole clip — and an editor's tape under them. The pattern is Design's «a page in layers» (design.fractera.ai,
// #dp-proto); the phone is the one of cherry.css, so the wrappers are the same (.dp › .s.l › .in › .v). A finished picture without
// JavaScript and on a phone; on a computer the layers fly out when the pointer first comes (cherry.client.tsx).
import "./cherry.css"
import "./studio.css"
import { SceneLife } from "./cherry.client"
import { StudioLayers } from "./studio-layers"
import { StudioPhone } from "./studio-phone"
import { StudioTape } from "./studio-tape"
import type { HomeWords } from "./words"

export function Studio({ w }: { w: HomeWords["studio"] }) {
  return (
    <div data-block="dxthb" className="dp" data-studio="">
      <div data-block="lcawe" id="dp-studio" className="s l">
        <div data-block="bb9mp" className="in">
          <div data-block="bj3ji" className="v vs" aria-hidden="true">
            <StudioPhone />
            <StudioLayers w={w} />
            <StudioTape />
          </div>
        </div>
      </div>
      <SceneLife root=".dp[data-studio]" still />
    </div>
  )
}
