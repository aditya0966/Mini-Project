export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Simple health check - returns OK status
    return Response.json({ 
      ok: true, 
      status: "healthy",
      timestamp: new Date().toISOString()
    });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
