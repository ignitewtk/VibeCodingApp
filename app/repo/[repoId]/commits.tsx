import { useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, Text } from "react-native";

const mockCommits = [
  {
    id: "a1b2c3d",
    message: "Add authentication",
    author: "Tony Wu",
    date: "2026-02-01",
  },
  {
    id: "e4f5g6h",
    message: "Refactor API",
    author: "Tony Wu",
    date: "2026-01-30",
  },
];

export default function CommitListScreen() {
  const router = useRouter();
  const { repoId } = useLocalSearchParams();

  return (
    <FlatList
      data={mockCommits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable
          onPress={() =>
            router.push(
              `./repos/${repoId}/commits/${item.id}`
            )
          }
          style={{
            padding: 16,
            borderBottomWidth: 1,
            borderColor: "#eee",
          }}
        >
          <Text style={{ fontWeight: "600" }}>
            {item.message}
          </Text>
          <Text style={{ color: "#666", marginTop: 4 }}>
            {item.author} · {item.date}
          </Text>
        </Pressable>
      )}
    />
  );
}
