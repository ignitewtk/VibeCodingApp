import { Pressable, Text, View } from "react-native";

const mockCommits = [
  { id: "a1b2c3", message: "Add chat UI" },
  { id: "d4e5f6", message: "Refactor workspace" },
];

export default function CommitView({ branch, onSelect }: any) {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18 }}>
        Commits · {branch}
      </Text>

      {mockCommits.map((c) => (
        <Pressable
          key={c.id}
          onPress={() => onSelect(c)}
          style={{
            paddingVertical: 10,
            borderBottomWidth: 1,
          }}
        >
          <Text style={{ fontWeight: "500" }}>
            {c.message}
          </Text>
          <Text style={{ color: "#666" }}>
            {c.id}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
