import { site } from "@packages/config/site"
import type { ExpoConfig } from "expo/config"

const slug = site.name.toLowerCase().replace(/[^a-z0-9]+/g, "")
const id = `com.example.${slug}`

export default {
  name: site.name,
  slug,
  scheme: slug,
  version: "0.0.0",
  userInterfaceStyle: "automatic",
  android: { package: id },
  ios: { bundleIdentifier: id },
  extra: { apiUrl: process.env.NEXT_PUBLIC_API_URL },
  plugins: ["expo-notifications", "expo-router", "expo-secure-store", "expo-status-bar", "expo-web-browser"],
} satisfies ExpoConfig
