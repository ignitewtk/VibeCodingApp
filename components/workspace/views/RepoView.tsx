import { Pressable, Text, View } from "react-native";

const mockRepos = [
  { id: "vibe-coding-app", name: "vibe-coding-app" },
  { id: "ai-playground", name: "ai-playground" },
];

export default function RepoView({ onSelect }: any) {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Repositories</Text>

      {mockRepos.map((repo) => (
        <Pressable
          key={repo.id}
          onPress={() => onSelect(repo)}
          style={{
            padding: 12,
            marginTop: 8,
            borderWidth: 1,
            borderRadius: 6,
          }}
        >
          <Text>{repo.name}</Text>
        </Pressable>
      ))}
    </View>
  );
}
