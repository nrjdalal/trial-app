import { site } from "@packages/config/site"
import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"

import { getProviders } from "@/lib/api"
import { authClient } from "@/lib/auth"
import { turnOnPush } from "@/lib/push"

const LABELS = { github: "Continue with GitHub", google: "Continue with Google" }

const SignIn = () => {
  const [providers, setProviders] = useState<("github" | "google")[]>([])
  const [message, setMessage] = useState("")

  useEffect(() => {
    getProviders()
      .then(({ data }) =>
        setProviders(data.providers.filter((p) => p === "github" || p === "google")),
      )
      .catch(() => setMessage("Cannot reach the server."))
  }, [])

  return (
    <View className="flex-1 justify-center gap-3 bg-background p-6">
      <Text className="text-3xl font-bold text-foreground">{site.name}</Text>
      <Text className="mb-4 text-base text-muted-foreground">{site.tagline}</Text>
      {providers.map((provider) => (
        <Pressable
          key={provider}
          className="items-center rounded-lg bg-primary px-4 py-3 active:opacity-80"
          onPress={async () => {
            const { error } = await authClient.signIn.social({ callbackURL: "/", provider })
            if (error) setMessage(error.message ?? "Sign-in failed.")
          }}
        >
          <Text className="font-medium text-primary-foreground">{LABELS[provider]}</Text>
        </Pressable>
      ))}
      <Pressable
        className="items-center rounded-lg border border-border px-4 py-3 active:opacity-80"
        onPress={() => turnOnPush().then(setMessage, (error) => setMessage(String(error)))}
      >
        <Text className="font-medium text-foreground">Turn on notifications</Text>
      </Pressable>
      <Text className="text-sm text-muted-foreground">{message}</Text>
    </View>
  )
}

export default SignIn
