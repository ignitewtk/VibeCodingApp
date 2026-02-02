// import { useRouter } from "expo-router";
// import { useState } from "react";
// import { Text, TextInput, TouchableOpacity, View } from "react-native";
// import { useAuth } from "../../context/AuthContext";

// export default function LoginScreen() {
//   const { login } = useAuth();
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const onLogin = async () => {
//     await login(email, password);
//   };

//   return (
//     <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
//       <Text style={{ fontSize: 28, fontWeight: "600", marginBottom: 24 }}>
//         Sign in
//       </Text>

//       <TextInput
//         placeholder="Email"
//         value={email}
//         onChangeText={setEmail}
//         autoCapitalize="none"
//         style={input}
//       />
//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={input}
//       />

//       <TouchableOpacity 
//     //   style={button} 
//       onPress={onLogin}>
//         <Text style={{ color: "#fff", fontWeight: "600" }}>Login</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => router.push("/auth/register")}>
//         <Text style={{ marginTop: 16, color: "#666" }}>
//           No account? Register →
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const input = {
//   borderWidth: 1,
//   borderColor: "#ddd",
//   borderRadius: 10,
//   padding: 14,
//   marginBottom: 12,
// };

// const button = {
//   backgroundColor: "#111",
//   padding: 16,
//   borderRadius: 12,
//   alignItems: "center",
// };
