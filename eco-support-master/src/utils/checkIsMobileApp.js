import { Capacitor } from "@capacitor/core";

export const isMobileApp = () => {
  const currentPlatform = Capacitor.getPlatform();

  if (currentPlatform === "android" || currentPlatform === "ios") {
    return true;
  } else {
    return false
  }
}
