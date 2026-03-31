import { Pressable, Text, View } from "react-native";

const mockBranches = ["main", "dev", "feature/ai"];

export default function BranchView({ repo, onSelect }: any) {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18 }}>
        Branches · {repo.name}
      </Text>

      {mockBranches.map((b) => (
        <Pressable
          key={b}
          onPress={() => onSelect(b)}
          style={{
            padding: 10,
            borderBottomWidth: 1,
          }}
        >
          <Text>{b}</Text>
        </Pressable>
      ))}
    </View>
  );
}
