import { Redirect } from "expo-router";

export default function Index() {
  // Always redirect to splash screen on app load
  return <Redirect href="/splash" />;
}
