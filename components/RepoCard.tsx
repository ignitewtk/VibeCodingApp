import { Pressable, Text, View } from "react-native";
import { colors, spacing, text } from "../constants/theme";

export default function RepoCard({ repo, onPress }: any) {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <View
          style={{
            backgroundColor: colors.bg,
            padding: spacing.md,
            borderBottomWidth: 1,
            borderColor: colors.border,
            opacity: pressed ? 0.6 : 1,
          }}
        >
          <Text >{repo.name}</Text>
          <Text style={text.muted}>
            {repo.branches.length} branches
          </Text>
        </View>
      )}
    </Pressable>
  );
}
