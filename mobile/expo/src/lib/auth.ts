import { expoClient } from "@better-auth/expo/client"
import { createAuthClient } from "better-auth/react"
import * as SecureStore from "expo-secure-store"

import { apiUrl } from "@/lib/config"

export const authClient = createAuthClient({
  baseURL: `${apiUrl}/api/auth`,
  plugins: [expoClient({ storage: SecureStore })],
})
