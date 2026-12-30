// GET /api/health: answers while the site is up.
export function GET() {
  return Response.json({ ok: true })
}
