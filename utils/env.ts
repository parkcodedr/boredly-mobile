import Constants from "expo-constants";

export function getEnv(key: string): string {
  const extra = Constants.expoConfig?.extra;

  if (!extra) {
    throw new Error("Constants.expoConfig.extra is not defined.");
  }


  const value = extra[key];

  if (typeof value !== "string" || value.length === 0) {
    //throw new Error(`Missing or invalid environment variable: ${key}`);
  }

  return value;
}
