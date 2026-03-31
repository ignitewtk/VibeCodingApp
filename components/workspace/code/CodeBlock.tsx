import { ScrollView } from "react-native";
import SyntaxHighlighter from "react-native-syntax-highlighter";
// import { atomOneDark } from "react-syntax-highlighter/styles/hljs";

export default function CodeBlock({
  CodeBlock,
  language = "javascript",
}: {
  CodeBlock: string;
  language?: string;
}) {
  return (
    <ScrollView horizontal>
      <SyntaxHighlighter
        language={language}
        // style={atomOneDark}
        highlighter="hljs"
      >
        {CodeBlock}
      </SyntaxHighlighter>
    </ScrollView>
  );
}
