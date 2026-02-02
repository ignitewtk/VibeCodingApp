import { Pressable, Text, View } from "react-native";
import { colors, spacing } from "../constants/theme";

export default function FileItem({ item, onPress }: any) {
  const isFolder = item.type === "folder";

  return (
    <Pressable onPress={onPress} disabled={isFolder}>
      {({ pressed }) => (
        <View
          style={{
            paddingVertical: spacing.sm,
            flexDirection: "row",
            alignItems: "center",
            opacity: pressed ? 0.5 : 1,
          }}
        >
          <Text style={{ width: 24 }}>
            {isFolder ? "📁" : "📄"}
          </Text>
          <Text
            style={{
              color: isFolder ? colors.text : colors.primary,
            }}
          >
            {item.path}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
