import { getServerUri } from "@/lib/seller";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${getServerUri()}/chat/ai`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json();
    return Response.json(data, { status: response.status });
  } catch (error) {
    return Response.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Failed to contact the AI shopping assistant.",
      },
      { status: 500 },
    );
  }
}
