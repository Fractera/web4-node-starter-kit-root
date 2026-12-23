// @local — where things stand on the two pictures of the film «the agent in the browser». A new render of the laptop or of the robot asks for new numbers.
type At = [number, number]
/** The corners of the laptop's screen as the render prints them, in parts of the picture: left top, right top, left bottom, right bottom. */
export const CORNERS: [At, At, At, At] = [[0.07809, 0.12063], [0.65696, 0.07602], [0.13028, 0.592], [0.6954, 0.49386]]
/** The parts of the robot on the frame of 600 × 259: where the gold tag stands and where its lines end. */
export const POINTS: Record<"wheel" | "servo" | "board" | "power", { tag: At; at: At[] }> = {
  wheel: { tag: [96, 150], at: [[197, 178], [289, 219]] },
  servo: { tag: [448, 212], at: [[254, 178], [374, 190]] },
  board: { tag: [455, 62], at: [[306, 143]] },
  power: { tag: [150, 58], at: [[262, 117]] },
}
