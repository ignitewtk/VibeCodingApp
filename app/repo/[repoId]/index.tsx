import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function RepoDetailScreen() {
  const router = useRouter();
  const { repoId } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>
        Repository: {repoId}
      </Text>

      {/* Code / Files */}
      <Pressable style={itemStyle}>
        <Text 
        // style={titleStyle}
        >📁 Code</Text>
      </Pressable>

      {/* Commits */}
      <Pressable
        style={itemStyle}
        onPress={() =>
          router.push(`./${repoId}/commits`)
        }
      >
        <Text 
        // style={titleStyle}
        >🕒 Commits</Text>
        <Text style={descStyle}>View commit history</Text>
      </Pressable>
    </View>
  );
}

const itemStyle = {
  padding: 16,
  borderWidth: 1,
  borderColor: "#ddd",
  borderRadius: 8,
  marginTop: 12,
};

const titleStyle = {
  fontSize: 16,
  fontWeight: "600",
};

const descStyle = {
  color: "#666",
  marginTop: 4,
};
