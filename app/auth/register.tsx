// import { useState } from "react";
// import { Text, TextInput, TouchableOpacity, View } from "react-native";
// import { useAuth } from "../../context/AuthContext";

// export default function RegisterScreen() {
//   const { register } = useAuth();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const onRegister = async () => {
//     await register(email, password);
//   };

//   return (
//     <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
//       <Text style={{ fontSize: 28, fontWeight: "600", marginBottom: 24 }}>
//         Create account
//       </Text>

//       <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={input} />
//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={input}
//       />

//       <TouchableOpacity 
//     //   style={button} 
//         onPress={onRegister}>
//         <Text style={{ color: "#fff", fontWeight: "600" }}>Register</Text>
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
