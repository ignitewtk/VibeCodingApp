import { useState } from "react";
import {
    FlatList,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { AIAction } from "../../types/AIAction";

export default function AIChat({
  onAIAction,
}: {
  onAIAction: (action: AIAction) => void;
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  function mockAIResponse(userInput: string): AIAction | null {
    // 模拟 LLM 返回 JSON
    if (userInput.includes("show commit diff")) {
      return {
        action: "open_view",
        view: "commitDiff",
        payload: {
          repo: "vibe-coding-app",
          branch: "main",
          commit: "a1b2c3",
        },
      };
    }

    if (userInput.includes("show repo")) {
      return {
        action: "open_view",
        view: "repo",
      };
    }

    return null;
  }

  const send = () => {
    if (!input) return;

    setMessages((m) => [...m, "You: " + input]);

    const aiAction = mockAIResponse(input);

    if (aiAction) {
      setMessages((m) => [
        ...m,
        "AI (action): " + JSON.stringify(aiAction),
      ]);
      onAIAction(aiAction);
    } else {
      setMessages((m) => [...m, "AI: I didn't understand"]);
    }

    setInput("");
  };

  return (
    <View
      style={{
        maxHeight: 260,
        borderBottomWidth: 1,
        borderColor: "#ddd",
        padding: 8,
      }}
    >
      <FlatList
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text style={{ marginVertical: 2 }}>{item}</Text>
        )}
      />

      <View style={{ flexDirection: "row", marginTop: 8 }}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="e.g. show commit diff"
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 6,
            padding: 8,
          }}
        />
        <Pressable onPress={send} style={{ padding: 8 }}>
          <Text>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}
