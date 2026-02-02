// app/commits/CommitDetailScreen.tsx
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import DiffViewer from "./DiffViewer";

const mockDiff = `
- const a = 1;
- const b = 2;
+ const a = 10;
+ const b = 20;
  console.log(a + b);
`;

export default function CommitDetailScreen() {
  const { commitId } = useLocalSearchParams();

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>
        Commit {String(commitId).slice(0, 7)}
      </Text>

      <Text style={{ marginTop: 8, color: "#666" }}>
        Tony Wu · 2026-02-01
      </Text>

      <Text style={{ marginTop: 16, fontWeight: "600" }}>
        Modified files
      </Text>

      <View
        style={{
          marginTop: 12,
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <Text
          style={{
            padding: 8,
            backgroundColor: "#f6f8fa",
            fontWeight: "600",
          }}
        >
          src/utils/math.ts
        </Text>

        <DiffViewer diff={mockDiff} />
      </View>
    </ScrollView>
  );
}
