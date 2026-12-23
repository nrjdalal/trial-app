import Constants from "expo-constants"

export const apiUrl: string = Constants.expoConfig?.extra?.apiUrl
export const projectId: string | undefined = Constants.expoConfig?.extra?.eas?.projectId
