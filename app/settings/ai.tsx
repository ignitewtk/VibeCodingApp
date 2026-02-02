import { useState } from "react";
import {
    Pressable,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";

export default function AISettingsScreen() {
  const [useOwnKey, setUseOwnKey] = useState(false);
  const [apiKey, setApiKey] = useState("");

  const save = () => {
    // 现在只是 mock，后续可换成 SecureStore / 后端
    console.log("Use own key:", useOwnKey);
    console.log("API Key:", apiKey);
    alert("Saved (mock)");
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* 标题 */}
      <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 16 }}>
        AI Service Settings
      </Text>

      {/* 服务信息 */}
      <View
        style={{
          backgroundColor: "#f9fafb",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <Text style={{ fontWeight: "500" }}>Current Service</Text>
        <Text style={{ color: "#6b7280", marginTop: 4 }}>
          OpenAI / ChatGPT
        </Text>
      </View>

      {/* 使用方式 */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Text style={{ fontSize: 16 }}>Use my own API Key</Text>
        <Switch value={useOwnKey} onValueChange={setUseOwnKey} />
      </View>

      {/* API Key 输入 */}
      {useOwnKey && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ marginBottom: 8, color: "#374151" }}>
            ChatGPT API Key
          </Text>
          <TextInput
            placeholder="sk-********************************"
            value={apiKey}
            onChangeText={setApiKey}
            secureTextEntry
            autoCapitalize="none"
            style={{
              borderWidth: 1,
              borderColor: "#d1d5db",
              borderRadius: 8,
              padding: 12,
            }}
          />
          <Text style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
            Your key will only be used on your device.
          </Text>
        </View>
      )}

      {/* 保存按钮 */}
      <Pressable
        onPress={save}
        style={{
          marginTop: "auto",
          backgroundColor: "#2563eb",
          paddingVertical: 12,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "600" }}>Save Settings</Text>
      </Pressable>
    </View>
  );
}
