import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const [user, setUser] = useState("fiap@teste.com");

  async function loadUser() {
    const savedUser = await AsyncStorage.getItem("@routevisionai_user");
    if (savedUser) setUser(savedUser);
  }

  async function logout() {
    await AsyncStorage.removeItem("@routevisionai_user");
    router.push("/");
  }

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/routevisionai-logo.png")} style={styles.logo} resizeMode="contain" />

      <Text style={styles.title}>Perfil</Text>

      <LinearGradient colors={["#111827", "#0B1024"]} style={styles.card}>
        <ProfileItem icon="mail" label="Usuário de teste" value={user} />
        <ProfileItem icon="business" label="Empresa" value="RouteVisionAI Logistics" />
        <ProfileItem icon="rocket" label="Projeto" value="Global Solution - FIAP" />
        <ProfileItem icon="shield-checkmark" label="Status" value="Ambiente seguro e online" />
      </LinearGradient>

      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/dashboard")}>
        <Text style={styles.backText}>Voltar ao Dashboard</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

function ProfileItem({ icon, label, value }: any) {
  return (
    <View style={styles.item}>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={22} color="#00D4FF" />
      </View>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 24, alignItems: "center" },
  logo: { width: 190, height: 130, marginTop: 30 },
  title: { color: "#FFFFFF", fontSize: 34, fontWeight: "bold", marginBottom: 22 },
  card: {
    width: "100%",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  item: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#071B33",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  label: { color: "#A7B0C8", fontSize: 13 },
  value: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold", marginTop: 3 },
  backButton: {
    width: "100%",
    backgroundColor: "#00D4FF",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 18,
  },
  backText: { color: "#050816", fontWeight: "bold", fontSize: 16 },
  logoutButton: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#FF4D6D",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
  },
  logoutText: { color: "#FF4D6D", fontWeight: "bold", fontSize: 16 },
});