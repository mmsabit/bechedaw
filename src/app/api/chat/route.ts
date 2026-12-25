import { getServerUri } from "@/lib/seller";
import { serverAuthHeaders } from "@/lib/token";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const headers = await serverAuthHeaders({
      "Content-Type": "application/json",
    });
    const response = await fetch(`${getServerUri()}/chat/ai`, {
      method: "POST",
      headers,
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
