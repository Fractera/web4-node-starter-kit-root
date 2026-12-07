// @api tell the browser who is signed in and with which roles
import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth/get-session"
import { withSiblingCors } from "@/lib/sibling-origin"

// 🔒 СОСЕДНИЕ ЭЛЕМЕНТЫ УЗЛА ЧИТАЮТ ОТВЕТ (шаг 312): шапка элементов на `<id>.<зона>` спрашивает эту дверь из браузера —
// своей двери «кто вошёл» у них нет. Кто считается своим — `lib/sibling-origin.ts` (одно правило на все такие двери).
export async function GET(req: NextRequest) {
  const session = await getSession(req)
  // Root step 1-2 (core, 2026-12-07): a guest is an answer, not an error. The 401 printed «401 ()» twice in every visitor's console
  // on fractera.ai (the shell's `useShellMe` and the quick-nav both ask). Both read a body without `userId` / `roles` as a guest.
  if (!session) return withSiblingCors(req, NextResponse.json({ guest: true }))
  return withSiblingCors(req, NextResponse.json(session))
}
