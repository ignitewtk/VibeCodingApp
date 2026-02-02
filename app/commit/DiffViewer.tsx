// app/commits/DiffViewer.tsx
import { Text, View } from "react-native";

type Props = {
  diff: string;
};

export default function DiffViewer({ diff }: Props) {
  const lines = diff.split("\n");

  return (
    <View style={{ backgroundColor: "#fff" }}>
      {lines.map((line, index) => {
        let backgroundColor = "transparent";
        let color = "#24292f";

        if (line.startsWith("+")) {
          backgroundColor = "#e6ffec"; // GitHub green
          color = "#1a7f37";
        } else if (line.startsWith("-")) {
          backgroundColor = "#ffebe9"; // GitHub red
          color = "#cf222e";
        }

        return (
          <View
            key={index}
            style={{
              paddingVertical: 4,
              paddingHorizontal: 8,
              backgroundColor,
            }}
          >
            <Text
              style={{
                fontFamily: "monospace",
                fontSize: 13,
                color,
              }}
            >
              {line}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
