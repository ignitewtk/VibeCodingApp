import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import BranchSelector from "../../components/BranchSelector";
import FileItem from "../../components/FileItem";
import { mockRepos } from "../../data/mockRepos";

export default function RepoDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const repo = mockRepos.find((r) => r.id === id);
  const [branch, setBranch] = useState(repo?.branches[0]);

  if (!repo) return <Text>Repo not found</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18 }}>{repo.name}</Text>

      <BranchSelector
        branches={repo.branches}
        current={branch}
        onChange={setBranch}
      />

      {repo.files.map((f) => (
        <FileItem
          key={f.path}
          item={f}
          onPress={() =>
            f.type === "file" &&
            router.push({
              pathname: "../repo/file",
              params: { content: f.content, path: f.path },
            })
          }
        />
      ))}
    </View>
  );
}
