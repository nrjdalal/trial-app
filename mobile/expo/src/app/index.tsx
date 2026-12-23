import { Pressable, Text, View } from "react-native"

import { authClient } from "@/lib/auth"

const Home = () => {
  const { data: session } = authClient.useSession()

  return (
    <View className="flex-1 justify-center gap-3 bg-background p-6">
      <Text className="text-3xl font-bold text-foreground">Hello, {session?.user.name}</Text>
      <Pressable
        className="items-center rounded-lg border border-border px-4 py-3 active:opacity-80"
        onPress={() => authClient.signOut()}
      >
        <Text className="font-medium text-foreground">Sign out</Text>
      </Pressable>
    </View>
  )
}

export default Home
