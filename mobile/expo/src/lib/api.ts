import { authClient } from "@/lib/auth"
import { apiUrl } from "@/lib/config"

type Providers = { data: { providers: string[] } }

export const getProviders = async (): Promise<Providers> => {
  const res = await fetch(`${apiUrl}/api/auth/providers`, {
    credentials: "omit",
    headers: { Cookie: await authClient.getCookie() },
  })
  return res.json()
}
