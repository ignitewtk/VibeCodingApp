import { useRouter } from "expo-router";
import { FlatList, View } from "react-native";
import RepoCard from "../components/RepoCard";
import { mockRepos } from "../data/mockRepos";

export default function ReposScreen() {
  const router = useRouter();

  return (
    <View>
      <FlatList
        data={mockRepos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RepoCard
            repo={item}
            onPress={() => router.push(`../repo/${item.id}`)}
          />
        )}
      />
    </View>
  );
}
