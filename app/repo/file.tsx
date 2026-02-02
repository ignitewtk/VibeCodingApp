import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text } from "react-native";

export default function FileView() {
  const { path, content } = useLocalSearchParams();

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>
        {path}
      </Text>
      <Text
        selectable
        style={{
          fontFamily: "monospace",
          fontSize: 13,
          lineHeight: 18,
          backgroundColor: "#f9fafb",
          padding: 12,
          borderRadius: 6,
        }}
      >
        {content}
      </Text>
    </ScrollView>
  );
}
