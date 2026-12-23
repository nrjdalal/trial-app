import * as Notifications from "expo-notifications"

import { projectId } from "@/lib/config"

// Asks for permission and returns the line the screen shows.
export const turnOnPush = async (): Promise<string> => {
  const { granted } = await Notifications.requestPermissionsAsync()
  if (!granted) return "Notifications are off. Allow them in Settings."
  if (!projectId) return "Notifications are allowed, but this app has no Expo project yet, so it cannot get a push token."
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId })
  // The API has no route for tokens yet: it would take this one here.
  return `Ready to send ${token} to the API.`
}
