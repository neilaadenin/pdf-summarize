// app/api/test/route.js - Test endpoint for App Router
export async function GET() {
  return Response.json({ 
    message: "API is working! (App Router)",
    timestamp: new Date().toISOString(),
    status: "online"
  })
}
