import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function entrar() {
    if (email === "fiap@teste.com" && senha === "123456") {
      await AsyncStorage.setItem("@routevisionai_user", email);
      router.push("/dashboard");
    } else {
      setErro("E-mail ou senha inválidos.");
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/routevisionai-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>RouteVisionAI</Text>
      <Text style={styles.subtitle}>Rotas inteligentes com clima, satélite e IA.</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#8A8FA3"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#8A8FA3"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      {erro !== "" && <Text style={styles.error}>{erro}</Text>}

      <TouchableOpacity style={styles.button} onPress={entrar}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <Text style={styles.testUser}>Teste: fiap@teste.com / 123456</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 220,
    height: 160,
    marginBottom: 20,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#A7B0C8",
    fontSize: 15,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  input: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#111827",
    color: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  error: {
    color: "#FF4D6D",
    marginBottom: 10,
    fontWeight: "bold",
  },
  button: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#00D4FF",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#050816",
    fontSize: 16,
    fontWeight: "bold",
  },
  testUser: {
    color: "#A7B0C8",
    marginTop: 18,
    fontSize: 13,
  },
});