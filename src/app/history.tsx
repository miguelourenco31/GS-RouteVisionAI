import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HistoryScreen() {
  const [history, setHistory] = useState<string[]>([]);

  async function loadHistory() {
    const saved = await AsyncStorage.getItem("@routevisionai_history");
    setHistory(saved ? JSON.parse(saved) : []);
  }

  async function clearHistory() {
    await AsyncStorage.removeItem("@routevisionai_history");
    setHistory([]);
  }

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Histórico</Text>
      <Text style={styles.subtitle}>Rotas analisadas e salvas no dispositivo.</Text>

      {history.length === 0 && (
        <View style={styles.emptyCard}>
          <Ionicons name="folder-open" size={34} color="#00D4FF" />
          <Text style={styles.emptyTitle}>Nenhuma rota salva</Text>
          <Text style={styles.emptyText}>Analise uma rota para ela aparecer aqui.</Text>
        </View>
      )}

      {history.map((item, index) => (
        <LinearGradient key={index} colors={["#111827", "#0B1024"]} style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="navigate-circle" size={28} color="#00D4FF" />
            <Text style={styles.cardTitle}>Análise #{history.length - index}</Text>
          </View>
          <Text style={styles.cardText}>{item}</Text>
        </LinearGradient>
      ))}

      <TouchableOpacity style={styles.clearButton} onPress={clearHistory}>
        <Text style={styles.clearText}>Limpar Histórico</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/dashboard")}>
        <Text style={styles.backText}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816" },
  content: { padding: 24, paddingBottom: 40 },
  title: { color: "#FFFFFF", fontSize: 34, fontWeight: "bold", marginTop: 30 },
  subtitle: { color: "#A7B0C8", fontSize: 15, marginTop: 8, marginBottom: 22 },
  emptyCard: {
    backgroundColor: "#111827",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1F2A44",
    marginBottom: 18,
  },
  emptyTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold", marginTop: 12 },
  emptyText: { color: "#A7B0C8", marginTop: 6 },
  card: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  cardTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold", marginLeft: 10 },
  cardText: { color: "#A7B0C8", lineHeight: 22 },
  clearButton: {
    backgroundColor: "#FF4D6D",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
  },
  clearText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
  backButton: {
    borderWidth: 1,
    borderColor: "#00D4FF",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
  },
  backText: { color: "#00D4FF", fontWeight: "bold", fontSize: 16 },
});