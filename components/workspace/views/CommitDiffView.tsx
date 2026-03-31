import { ScrollView, Text } from "react-native";
import SyntaxHighlighter from "react-native-syntax-highlighter";
// import { atomOneDark } from "react-syntax-highlighter/styles/hljs";
import CodeDiffLine from "../code/CodeDiffLine";

// Mock diff 数据，格式可以从 GitHub API 获取真正 diff
const mockDiff = [
  { type: "ctx", content: "function add(a, b) {" },
  { type: "del", content: "  return a - b;" },
  { type: "add", content: "  return a + b;" },
  { type: "ctx", content: "}" },
];

export default function CommitDiffView({ commit }: any) {
  return (
    <ScrollView horizontal style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 18, marginBottom: 12 }}>
          🟢🔴 Commit Diff: {commit?.id || "mock-commit"}
        </Text>

        {mockDiff.map((line, idx) => (
          <CodeDiffLine key={idx} type={line.type} content={line.content} />
        ))}

        {/* 高亮代码示例（原文件或合并后的代码） */}
        <Text style={{ fontSize: 16, marginTop: 16 }}>Full File Preview:</Text>
        <SyntaxHighlighter
          language="javascript"
        //   style={atomOneDark}
          highlighter="hljs"
        >
{`function add(a, b) {
  return a + b;
}`}
        </SyntaxHighlighter>
      </ScrollView>
    </ScrollView>
  );
}
