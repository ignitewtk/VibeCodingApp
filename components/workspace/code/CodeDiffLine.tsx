import { Text } from "react-native";

export default function CodeDiffLine({
  type,
  content,
}: {
  type: string;
  content: string;
}) {
  const bgColor =
    type === "add"
      ? "#e6fffa" // 浅绿色
      : type === "del"
      ? "#ffecec" // 浅红色
      : "transparent";
  const color =
    type === "add"
      ? "#065f46"
      : type === "del"
      ? "#991b1b"
      : "#111";

  return (
    <Text
      style={{
        backgroundColor: bgColor,
        color: color,
        fontFamily: "monospace",
        paddingHorizontal: 4,
      }}
    >
      {type === "add" ? "+ " : type === "del" ? "- " : "  "}
      {content}
    </Text>
  );
}
