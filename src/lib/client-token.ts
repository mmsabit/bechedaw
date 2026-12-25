import { authClient } from "./auth-client";

type AuthHeaders = Record<string, string>;

export const clientToken = async () => {
  const { data } = await authClient.token();
  return data?.token;
};

export const clientAuthHeaders = async (
  extraHeaders: AuthHeaders = {},
): Promise<AuthHeaders> => {
  const token = await clientToken();
  return token
    ? { ...extraHeaders, Authorization: `Bearer ${token}` }
    : extraHeaders;
};
