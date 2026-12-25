import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const PAYMENT_RESULT_PATHS = new Set([
  "/payment/success",
  "/payment/fail",
  "/payment/cancel",
]);

const PUBLIC_PATHS = new Set(["/", "/listing", "/login", "/signup"]);

function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.has(pathname) || /^\/listing\/[^/]+$/.test(pathname);
}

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
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "");
  const normalizedPathname = pathname || "/";

  if (request.method === "POST" && PAYMENT_RESULT_PATHS.has(normalizedPathname)) {
    const params = await readGatewayParams(request);
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = normalizedPathname;
    redirectUrl.search = params.toString();

    return NextResponse.redirect(redirectUrl, 303);
  }

  if (isPublicPath(normalizedPathname)) {
    return NextResponse.next();
  }

  const sessionCookie = getSessionCookie(request.headers);

  if (!sessionCookie) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = "";
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
