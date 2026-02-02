import { Pressable, Text, View } from "react-native";
import { colors, spacing } from "../constants/theme";

export default function BranchSelector({ branches, current, onChange }: any) {
  return (
    <View
      style={{
        flexDirection: "row",
        marginVertical: spacing.sm,
      }}
    >
      {branches.map((b: string) => {
        const active = b === current;
        return (
          <Pressable key={b} onPress={() => onChange(b)}>
            <View
              style={{
                paddingVertical: 6,
                paddingHorizontal: 12,
                marginRight: 8,
                borderRadius: 6,
                backgroundColor: active ? colors.primary : colors.card,
              }}
            >
              <Text
                style={{
                  color: active ? "#fff" : colors.text,
                  fontSize: 13,
                }}
              >
                {b}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
