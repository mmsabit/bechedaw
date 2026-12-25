import { headers } from "next/headers";
import { auth } from "./auth";
import { authClient } from "./auth-client";

type AuthHeaders = Record<string, string>;

export const serverToken = async () => {
    try {
        const jwttoken = await auth.api.getToken({
            headers: await headers(),
        });
        return jwttoken?.token;
    } catch {
        // Anonymous visitors have no session to mint a JWT from.
        return undefined;
    }
};

export const clientToken = async () => {
    const { data } = await authClient.token();
    const token = data?.token;
    return token;
}

export const serverAuthHeaders = async (
    extraHeaders: AuthHeaders = {},
): Promise<AuthHeaders> => {
    const token = await serverToken();
    return token
        ? { ...extraHeaders, Authorization: `Bearer ${token}` }
        : extraHeaders;
};

export const clientAuthHeaders = async (
    extraHeaders: AuthHeaders = {},
): Promise<AuthHeaders> => {
    const token = await clientToken();
    return token
        ? { ...extraHeaders, Authorization: `Bearer ${token}` }
        : extraHeaders;
};

export const serverApiFetch = async (
    input: string | URL | Request,
    init: RequestInit = {},
): Promise<Response> => {
    const token = await serverToken();
    const headers = new Headers(init.headers);

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(input, { ...init, headers });
};
