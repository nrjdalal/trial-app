import "@/global.css"
import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"

import { authClient } from "@/lib/auth"

const Layout = () => {
  const { data: session, isPending } = authClient.useSession()
  if (isPending) return null

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="index" />
        </Stack.Protected>
        <Stack.Protected guard={!session}>
          <Stack.Screen name="sign-in" />
        </Stack.Protected>
      </Stack>
    </>
  )
}

export default Layout
