import { headers } from "next/headers";
import { auth } from "./auth";
import { authClient } from "./auth-client";


export const serverToken = async () => {
    const jwttoken = await auth.api.getToken({
        headers: await headers(),
    })
    return jwttoken?.token
};

export const clientToken = async () => {
    const { data } = await authClient.token();
    const token = data?.token;
    return token;
}
