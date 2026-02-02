import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import DiffViewer from "../../../commit/DiffViewer";

const mockDiff = `
- const count = 1;
+ const count = 2;
  console.log(count);
`;

export default function CommitDetailScreen() {
  const { commitId } = useLocalSearchParams();

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>
        Commit {String(commitId).slice(0, 7)}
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
          src/index.ts
        </Text>

        <DiffViewer diff={mockDiff} />
      </View>
    </ScrollView>
  );
}
