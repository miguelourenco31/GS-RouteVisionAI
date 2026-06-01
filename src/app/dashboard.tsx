import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Dashboard() {
  const [history, setHistory] = useState<string[]>([]);

  async function loadHistory() {
    const data = await AsyncStorage.getItem("@routevisionai_history");
    if (data) setHistory(JSON.parse(data));
  }

  useEffect(() => {
    loadHistory();
  }, []);

  const lastRoute = history[0] || "Nenhuma rota analisada ainda";

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient colors={["#111827", "#050816"]} style={styles.hero}>
        <Image
          source={require("../../assets/images/routevisionai-logo.png")}
          style={styles.heroLogo}
          resizeMode="contain"
        />

        <Text style={styles.badge}>RouteVisionAI • Online</Text>
        <Text style={styles.title}>Central Inteligente de Rotas</Text>
        <Text style={styles.subtitle}>
          Monitoramento com clima, satélite, IA e risco urbano em tempo real.
        </Text>
      </LinearGradient>

      <View style={styles.metricsGrid}>
        <Metric icon="navigate" label="Rotas analisadas" value={`${history.length}`} />
        <Metric icon="warning" label="Alertas ativos" value="8" />
        <Metric icon="cash" label="Economia média" value="12%" />
        <Metric icon="leaf" label="CO₂ evitado" value={`${history.length * 5}kg`} />
      </View>

      <View style={styles.lastCard}>
        <Text style={styles.lastLabel}>Última análise</Text>
        <Text style={styles.lastText}>{lastRoute}</Text>
      </View>

      <Text style={styles.sectionTitle}>Ações rápidas</Text>

      <ActionCard icon="map" title="Planejar Rota" text="Analise origem, destino, risco, custo e CO₂." onPress={() => router.push("/route")} />
      <ActionCard icon="radio" title="Mapa de Risco" text="Veja áreas críticas por chuva, trânsito e segurança." onPress={() => router.push("/risk-map")} />
      <ActionCard icon="time" title="Histórico" text="Consulte rotas analisadas e salvas no dispositivo." onPress={() => router.push("/history")} />
      <ActionCard icon="person" title="Perfil" text="Usuário, empresa e informações do MVP." onPress={() => router.push("/profile")} />
    </ScrollView>
  );
}

function Metric({ icon, label, value }: any) {
  return (
    <View style={styles.metricCard}>
      <Ionicons name={icon} size={24} color="#00D4FF" />
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function ActionCard({ icon, title, text, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <LinearGradient colors={["#111827", "#0B1024"]} style={styles.actionCard}>
        <View style={styles.iconBox}>
          <Ionicons name={icon} size={24} color="#00D4FF" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.actionTitle}>{title}</Text>
          <Text style={styles.actionText}>{text}</Text>
        </View>

        <Ionicons name="chevron-forward" size={22} color="#7B8AA8" />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816" },
  content: { padding: 22, paddingBottom: 40 },
  hero: {
    borderRadius: 28,
    padding: 24,
    marginTop: 24,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#1F2A44",
    overflow: "hidden",
  },
  heroLogo: {
    width: 105,
    height: 105,
    position: "absolute",
    top: 8,
    right: 12,
    opacity: 0.85,
  },
  badge: { color: "#00D4FF", fontWeight: "bold", marginBottom: 12 },
  title: { color: "#FFFFFF", fontSize: 34, fontWeight: "bold", lineHeight: 40, maxWidth: 620 },
  subtitle: { color: "#A7B0C8", fontSize: 15, marginTop: 10, lineHeight: 22, maxWidth: 720 },
  metricsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  metricCard: {
    width: "47%",
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  metricValue: { color: "#FFFFFF", fontSize: 24, fontWeight: "bold", marginTop: 10 },
  metricLabel: { color: "#A7B0C8", marginTop: 4 },
  lastCard: {
    backgroundColor: "#071B33",
    borderRadius: 20,
    padding: 18,
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#00D4FF",
  },
  lastLabel: { color: "#00D4FF", fontWeight: "bold", marginBottom: 6 },
  lastText: { color: "#FFFFFF", lineHeight: 22 },
  sectionTitle: { color: "#FFFFFF", fontSize: 22, fontWeight: "bold", marginTop: 28, marginBottom: 14 },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#071B33",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  actionTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  actionText: { color: "#A7B0C8", fontSize: 13, marginTop: 4 },
});