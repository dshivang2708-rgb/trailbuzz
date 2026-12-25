import { pushSubscribe } from "./push.functions";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string,
  messagingSenderId: import.meta.env.VITE_FIREBASE_SENDER_ID as string,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string,
};
const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY as string;

export async function pushAvailable() {
  if (!vapidKey || !config.apiKey || typeof Notification === "undefined") return false;
  const { isSupported } = await import("firebase/messaging");
  return isSupported();
}

// Call from a click: browsers expect a user action before asking for permission.
export async function enablePush() {
  if ((await Notification.requestPermission()) !== "granted") return null;
  const { initializeApp, getApps } = await import("firebase/app");
  const { getMessaging, getToken } = await import("firebase/messaging");
  const app = getApps()[0] ?? initializeApp(config);
  await navigator.serviceWorker.register("/firebase-messaging-sw.js");
  const registration = await navigator.serviceWorker.ready;
  const token = await getToken(getMessaging(app), { vapidKey, serviceWorkerRegistration: registration });
  const device = /android|iphone|ipad|mobile/i.test(navigator.userAgent) ? "mobile" : "desktop";
  await pushSubscribe({ data: { token, device } });
  return token;
}
