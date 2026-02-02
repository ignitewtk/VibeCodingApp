export const mockRepos = [
  {
    id: "repo-1",
    name: "ai-app-frontend",
    branches: ["main", "dev"],
    files: [
      { path: "src", type: "folder" },
      { path: "src/App.tsx", type: "file", content: "// App entry" },
      { path: "src/chat.tsx", type: "file", content: "// Chat screen" },
      { path: "README.md", type: "file", content: "# AI App" },
    ],
  },
  {
    id: "repo-2",
    name: "ai-app-backend",
    branches: ["main", "dev", "uat", "feature1"],
    files: [
      { path: "src/index.ts", type: "file", content:`import { useState } from "react";
      import { Button, FlatList, Text, TextInput, View } from "react-native";
      
      export default function ChatScreen() {
        const [input, setInput] = useState("");
        const [messages, setMessages] = useState<string[]>([]);
      
        const send = () => {
          if (!input) return;
          setMessages([...messages, "You: " + input, "AI: (mock response)"]);
          setInput("");
        };
      
        return (
          <View style={{ flex: 1, padding: 16 }}>
            <FlatList
              data={messages}
              keyExtractor={(_, i) => i.toString()}
              renderItem={({ item }) => <Text>{item}</Text>}
            />
            <TextInput
              placeholder="Describe your app idea..."
              value={input}
              onChangeText={setInput}
              style={{ borderWidth: 1, padding: 8, marginVertical: 8 }}
            />
            <Button title="Send to AI" onPress={send} />
          </View>
        );
      }
      ` },
      { path: "Dockerfile", type: "file", content: "FROM node:18" },
    ],
  },
];
