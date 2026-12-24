import { NextResponse, type NextRequest } from "next/server";

const PAYMENT_RESULT_PATHS = new Set([
  "/payment/success",
  "/payment/fail",
  "/payment/cancel",
]);

async function readGatewayParams(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => null)) as
      | Record<string, unknown>
      | null;
    const params = new URLSearchParams();

    if (body) {
      for (const [key, value] of Object.entries(body)) {
        if (value !== undefined && value !== null) {
          params.set(key, String(value));
        }
      }
    }

    return params;
  }

  const formData = await request.formData().catch(() => null);
  const params = new URLSearchParams();

  if (formData) {
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string") {
        params.append(key, value);
      }
    }
  }

  return params;
}

export async function proxy(request: NextRequest) {
  if (request.method !== "POST") {
    return NextResponse.next();
  }

  const pathname = request.nextUrl.pathname.replace(/\/+$/, "");

  if (!PAYMENT_RESULT_PATHS.has(pathname)) {
    return NextResponse.next();
  }

  const params = await readGatewayParams(request);
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = pathname;
  redirectUrl.search = params.toString();

  return NextResponse.redirect(redirectUrl, 303);
}

export const config = {
  matcher: ["/payment/success", "/payment/fail", "/payment/cancel"],
};
