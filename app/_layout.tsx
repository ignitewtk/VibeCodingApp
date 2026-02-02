import { Tabs } from "expo-router";


export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "AI Chat" }} />
      <Tabs.Screen name="repos" options={{ title: "Repos" }} />
      <Tabs.Screen name="files" options={{ title: "Files" }} />
      <Tabs.Screen name="preview" options={{ title: "Preview" }} />
    </Tabs>
  );
}
