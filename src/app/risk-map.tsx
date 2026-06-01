import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RiskMapScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Mapa de Risco</Text>
      <Text style={styles.subtitle}>
        Simulação de leitura com dados satelitais, clima, tráfego e segurança urbana.
      </Text>

      <View style={styles.mapMock}>
        <View style={[styles.dot, styles.dotHigh, { top: 35, left: "22%" }]} />
        <View style={[styles.dot, styles.dotMedium, { top: 90, left: "55%" }]} />
        <View style={[styles.dot, styles.dotLow, { top: 145, left: "75%" }]} />
        <View style={[styles.routeLine, { top: 80, left: "25%" }]} />
        <Text style={styles.mapText}>Mapa operacional RouteVisionAI</Text>
      </View>

      <RiskCard level="Alto Risco" icon="rainy" color="#FF4D6D" title="Zona Sul - Enchentes" text="Chuva intensa detectada por sensores e análise satelital." />
      <RiskCard level="Risco Médio" icon="car-sport" color="#FFD166" title="Centro - Trânsito" text="Fluxo elevado e maior chance de atraso na entrega." />
      <RiskCard level="Alto Risco" icon="alert-circle" color="#FF4D6D" title="BR-116 - Acidentes" text="Histórico recente de ocorrências e lentidão na região." />
      <RiskCard level="Baixo Risco" icon="checkmark-circle" color="#06D6A0" title="Rota Oeste - Estável" text="Clima favorável e baixo índice de congestionamento." />

      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/dashboard")}>
        <Text style={styles.backText}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function RiskCard({ level, icon, color, title, text }: any) {
  return (
    <LinearGradient colors={["#111827", "#0B1024"]} style={styles.card}>
      <View style={[styles.iconBox, { borderColor: color }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.level, { color }]}>{level}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardText}>{text}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816" },
  content: { padding: 24, paddingBottom: 40 },
  title: { color: "#FFFFFF", fontSize: 34, fontWeight: "bold", marginTop: 30 },
  subtitle: { color: "#A7B0C8", fontSize: 15, marginTop: 8, marginBottom: 22, lineHeight: 22 },
  mapMock: {
    height: 210,
    backgroundColor: "#071B33",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#1F2A44",
    marginBottom: 22,
    overflow: "hidden",
  },
  mapText: {
    position: "absolute",
    bottom: 18,
    left: 18,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    position: "absolute",
    borderWidth: 4,
    borderColor: "#050816",
  },
  dotHigh: { backgroundColor: "#FF4D6D" },
  dotMedium: { backgroundColor: "#FFD166" },
  dotLow: { backgroundColor: "#06D6A0" },
  routeLine: {
    width: "55%",
    height: 5,
    backgroundColor: "#00D4FF",
    position: "absolute",
    borderRadius: 20,
    transform: [{ rotate: "18deg" }],
    opacity: 0.8,
  },
  card: {
    flexDirection: "row",
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    backgroundColor: "#050816",
  },
  level: { fontWeight: "bold", marginBottom: 4 },
  cardTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  cardText: { color: "#A7B0C8", marginTop: 6, lineHeight: 20 },
  backButton: {
    backgroundColor: "#00D4FF",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  backText: { color: "#050816", fontWeight: "bold", fontSize: 16 },
});